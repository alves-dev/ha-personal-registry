import copy
import pytest
from custom_components.personal_registry.manager import Conflict, Manager, StorageError
from custom_components.personal_registry.models import InvalidData, document

class Store:
    def __init__(self): self.data = None; self.fail = False
    async def async_load(self): return copy.deepcopy(self.data)
    async def async_save(self, data):
        if self.fail: raise OSError()
        self.data = copy.deepcopy(data)

def sample():
    return {'name': 'Example', 'category': 'person', 'fields': [{'key': 'Code', 'value': '001\n02', 'sensitive': True, 'links': [{'name': 'Example', 'url': 'https://example.com'}]}]}

async def test_crud_conflict_and_persistence():
    store = Store(); manager = Manager(store)
    item = await manager.create(sample())
    assert item['fields'][0]['value'] == '001\n02'
    changed = copy.deepcopy(item); changed['name'] = 'Updated'
    updated = await manager.update(item['id'], changed, item['updated_at'])
    with pytest.raises(Conflict): await manager.delete(item['id'], item['updated_at'])
    restored = Manager(store); await restored.load()
    assert restored.records == [updated]
    await restored.delete(updated['id'], updated['updated_at'])
    assert restored.records == []

async def test_failed_save_is_atomic():
    store = Store(); manager = Manager(store)
    await manager.create(sample()); before = copy.deepcopy(manager.records)
    store.fail = True
    with pytest.raises(StorageError): await manager.create(sample())
    assert manager.records == before == store.data['records']

async def test_import_atomic_and_merge():
    manager = Manager(Store()); old = await manager.create(sample())
    incoming = copy.deepcopy(old); incoming['name'] = 'Imported'
    result = await manager.import_data('merge', {'schema_version': 1, 'records': [incoming]})
    assert result == {'added': 0, 'updated': 1, 'removed': 0}
    before = copy.deepcopy(manager.records)
    incoming['fields'][0]['links'][0]['url'] = 'javascript:alert(1)'
    with pytest.raises(InvalidData): await manager.import_data('replace', {'schema_version': 1, 'records': [incoming]})
    assert manager.records == before

async def test_reorder_and_identifier_validation():
    manager = Manager(Store()); first = await manager.create(sample()); second = await manager.create(sample())
    await manager.reorder('person', [second['id'], first['id']])
    assert manager.get(second['id'])['order'] == 0
    with pytest.raises(InvalidData): await manager.reorder('person', [first['id'], first['id']])
    invalid = copy.deepcopy(first); invalid['fields'][0]['id'] = second['fields'][0]['id']
    with pytest.raises(InvalidData): await manager.update(first['id'], invalid, first['updated_at'])

def test_invalid_document_rejected():
    with pytest.raises(InvalidData): document({'schema_version': 1, 'records': [{'name':'x'}]})
