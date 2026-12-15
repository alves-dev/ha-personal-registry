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

async def test_reorder_and_identifier_validation():
    manager = Manager(Store()); first = await manager.create(sample()); second = await manager.create(sample())
    await manager.reorder('person', [second['id'], first['id']])
    assert manager.get(second['id'])['order'] == 0
    with pytest.raises(InvalidData): await manager.reorder('person', [first['id'], first['id']])
    invalid = copy.deepcopy(first); invalid['fields'][0]['id'] = second['fields'][0]['id']
    with pytest.raises(InvalidData): await manager.update(first['id'], invalid, first['updated_at'])

def test_invalid_document_rejected():
    with pytest.raises(InvalidData): document({'schema_version': 1, 'records': [{'name':'x'}]})

@pytest.mark.parametrize('person_id', [False, 123, 'person.Invalid', 'person.', 'person.bad id', 'sensor.valid'])
async def test_invalid_person_entity_rejected(person_id):
    manager = Manager(Store())
    data = sample()
    data['person_entity_id'] = person_id
    with pytest.raises(InvalidData):
        await manager.create(data)
    assert manager.records == []

async def test_person_entity_and_fields_survive_reload():
    store = Store()
    manager = Manager(store)
    data = sample()
    data['person_entity_id'] = 'person.example_2'
    created = await manager.create(data)
    restored = Manager(store)
    await restored.load()
    assert restored.records == [created]

@pytest.mark.parametrize('icon', [False, 123, []])
async def test_invalid_icon_type_rejected(icon):
    manager = Manager(Store())
    data = sample()
    data['icon'] = icon
    with pytest.raises(InvalidData):
        await manager.create(data)
