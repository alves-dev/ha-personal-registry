"""Atomic persistence and registry operations."""
import asyncio
from copy import deepcopy
from .const import CATEGORIES
from .models import InvalidData, document, record

class NotFound(Exception): pass
class Conflict(Exception): pass
class StorageError(Exception): pass

def normalize(records):
    for category in CATEGORIES:
        items = sorted((r for r in records if r["category"] == category), key=lambda r: r["order"])
        for i, item in enumerate(items): item["order"] = i

class Manager:
    def __init__(self, store):
        self.store = store
        self.records = []
        self.lock = asyncio.Lock()
        self.listeners = set()

    async def load(self):
        data = await self.store.async_load()
        if data is not None:
            if not isinstance(data, dict) or not isinstance(data.get("records"), list): raise InvalidData("Invalid storage")
            self.records = document({"schema_version": 1, "records": data["records"]})
            normalize(self.records)

    def listen(self, callback):
        self.listeners.add(callback)
        return lambda: self.listeners.discard(callback)

    def get(self, rid, records=None):
        for item in self.records if records is None else records:
            if item["id"] == rid: return item
        raise NotFound

    async def change(self, operation):
        async with self.lock:
            candidate = deepcopy(self.records)
            result = operation(candidate)
            normalize(candidate)
            # Verify collection-wide ID uniqueness before committing.
            document({"schema_version": 1, "records": candidate})
            try:
                await self.store.async_save({"records": candidate})
            except Exception as err:
                raise StorageError from err
            self.records = candidate
            for listener in tuple(self.listeners): listener()
            return deepcopy(result)

    async def create(self, data):
        def op(items):
            item = record(data)
            item["order"] = sum(r["category"] == item["category"] for r in items)
            items.append(item)
            return item
        return await self.change(op)

    async def update(self, rid, data, expected):
        def op(items):
            old = self.get(rid, items)
            if old["updated_at"] != expected: raise Conflict
            item = record(data, existing=old)
            if old["category"] != item["category"]:
                item["order"] = sum(r["category"] == item["category"] for r in items)
            items[items.index(old)] = item
            return item
        return await self.change(op)

    async def delete(self, rid, expected):
        def op(items):
            old = self.get(rid, items)
            if old["updated_at"] != expected: raise Conflict
            items.remove(old)
        await self.change(op)

    async def reorder(self, category, ids):
        def op(items):
            current = [r for r in items if r["category"] == category]
            if category not in CATEGORIES or len(ids) != len(current) or set(ids) != {r["id"] for r in current}: raise InvalidData("Invalid order")
            for index, rid in enumerate(ids): self.get(rid, items)["order"] = index
        await self.change(op)

    async def import_data(self, mode, data):
        incoming = document(data)
        if mode not in ("merge", "replace"): raise InvalidData("Invalid mode")
        def op(items):
            before = {r["id"]: r for r in items}
            incoming_ids = {r["id"] for r in incoming}
            counts = {"added": len(incoming_ids - before.keys()), "updated": len(incoming_ids & before.keys()), "removed": len(before.keys() - incoming_ids) if mode == "replace" else 0}
            if mode == "replace":
                items[:] = sorted(incoming, key=lambda r: r["order"])
            else:
                for item in sorted(incoming, key=lambda r: r["order"]):
                    old = before.get(item["id"])
                    if old:
                        items.remove(old)
                    if old and old["category"] == item["category"]:
                        item["order"] = old["order"]
                    else:
                        item["order"] = max((r["order"] for r in items if r["category"] == item["category"]), default=-1) + 1
                    items.append(item)
            return counts
        return await self.change(op)
