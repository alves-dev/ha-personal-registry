"""Strict validation for registry documents."""
from datetime import datetime, timezone
import re
from urllib.parse import urlsplit
from uuid import UUID, uuid4
from .const import CATEGORIES

class InvalidData(ValueError):
    """Untrusted data failed validation."""

class UnsupportedVersion(InvalidData):
    """Unknown interchange format."""

def uuid(value=None):
    if value is None:
        return str(uuid4())
    try:
        if not isinstance(value, str) or str(UUID(value)) != value:
            raise ValueError
        return value
    except (ValueError, TypeError, AttributeError) as err:
        raise InvalidData("Invalid identifier") from err

def string(value, required=False):
    if not isinstance(value, str) or (required and not value.strip()):
        raise InvalidData("Invalid text")
    return value

def url(value, local=False):
    if value is None or value == "":
        return None
    string(value)
    if local and value.startswith("/local/") and not value.startswith("//"):
        return value
    try:
        parsed = urlsplit(value)
        if parsed.scheme not in ("http", "https") or not parsed.hostname or parsed.username is not None or parsed.password is not None or any(c.isspace() for c in value):
            raise ValueError
        _ = parsed.port
    except ValueError as err:
        raise InvalidData("Invalid URL") from err
    return value

def timestamp(value):
    try:
        dt = datetime.fromisoformat(string(value).replace("Z", "+00:00"))
        if dt.utcoffset() is None or dt.utcoffset().total_seconds() != 0:
            raise ValueError
    except ValueError as err:
        raise InvalidData("Invalid timestamp") from err
    return value

def now():
    return datetime.now(timezone.utc).isoformat()

def record(data, *, imported=False, existing=None):
    if not isinstance(data, dict):
        raise InvalidData("Invalid record")
    category = data.get("category")
    if category not in CATEGORIES:
        raise InvalidData("Invalid category")
    person = data.get("person_entity_id")
    if person == "":
        person = None
    if person is not None and (category != "person" or not isinstance(person, str) or re.fullmatch(r"person\.[a-z0-9_]+", person) is None):
        raise InvalidData("Invalid person entity")
    fields = data.get("fields", [])
    if not isinstance(fields, list):
        raise InvalidData("Invalid fields")
    old_fields = {f["id"]: f for f in existing["fields"]} if existing else {}
    result_fields = []
    ids = set()
    for i, field in enumerate(fields):
        if not isinstance(field, dict) or not isinstance(field.get("sensitive", False), bool) or not isinstance(field.get("links", []), list):
            raise InvalidData("Invalid field")
        fid = uuid(field.get("id") if imported or existing else None)
        if fid in ids or (existing and field.get("id") and fid not in old_fields):
            raise InvalidData("Invalid field identifier")
        ids.add(fid)
        old_links = {x["id"] for x in old_fields.get(fid, {}).get("links", [])}
        links = []
        for link in field.get("links", []):
            if not isinstance(link, dict):
                raise InvalidData("Invalid link")
            lid = uuid(link.get("id") if imported or existing else None)
            if lid in ids or (existing and link.get("id") and lid not in old_links):
                raise InvalidData("Invalid link identifier")
            ids.add(lid)
            link_url = url(link.get("url"))
            if not link_url:
                raise InvalidData("Invalid link")
            links.append({"id": lid, "name": string(link.get("name"), True), "url": link_url})
        result_fields.append({"id": fid, "key": string(field.get("key"), True), "value": string(field.get("value", "")), "sensitive": field.get("sensitive", False), "links": links, "order": i})
    stamp = now()
    if imported:
        rid = uuid(data.get("id")) if data.get("id") is not None else (_ for _ in ()).throw(InvalidData("Missing id"))
        created = timestamp(data.get("created_at"))
        updated = timestamp(data.get("updated_at"))
        order = data.get("order")
        if type(order) is not int or order < 0:
            raise InvalidData("Invalid order")
        for field in fields:
            if not field.get("id") or type(field.get("order")) is not int or field["order"] < 0 or any(not link.get("id") for link in field.get("links", [])):
                raise InvalidData("Invalid imported element")
        result_fields.sort(key=lambda f: next(x["order"] for x in fields if x["id"] == f["id"]))
        for i, field in enumerate(result_fields): field["order"] = i
    else:
        rid = existing["id"] if existing else uuid()
        created = existing["created_at"] if existing else stamp
        updated = stamp
        order = existing["order"] if existing else 0
    if rid in ids:
        raise InvalidData("Duplicate identifier")
    return {"id":rid,"name":string(data.get("name"),True),"category":category,"description":string(data.get("description", "")),"icon":string(data["icon"]) if data.get("icon") is not None and data.get("icon") != "" else None,"image_url":url(data.get("image_url"), True),"person_entity_id":person,"fields":result_fields,"order":order,"created_at":created,"updated_at":updated}

def document(data):
    if not isinstance(data, dict) or type(data.get("schema_version")) is not int:
        raise InvalidData("Invalid document")
    if data["schema_version"] != 1:
        raise UnsupportedVersion("Unsupported version")
    if not isinstance(data.get("records"), list):
        raise InvalidData("Invalid records")
    records = [record(r, imported=True) for r in data["records"]]
    ids = []
    for r in records:
        ids.append(r["id"])
        for f in r["fields"]:
            ids.append(f["id"])
            ids.extend(link["id"] for link in f["links"])
    if len(ids) != len(set(ids)):
        raise InvalidData("Duplicate identifier")
    return records
