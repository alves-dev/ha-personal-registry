"""Admin-only websocket commands."""
import json
import voluptuous as vol
from homeassistant.components import websocket_api
from .const import DOMAIN, CATEGORIES
from .manager import Conflict, NotFound, StorageError
from .models import InvalidData, UnsupportedVersion

async def execute(hass, connection, msg):
    manager = hass.data[DOMAIN].get('manager')
    if manager is None:
        connection.send_error(msg['id'], 'not_found', 'Integration is unavailable')
        return
    command = msg['type'].split('/')[1]
    try:
        if command == 'list': result = {'records': [r for r in manager.records if not msg.get('category') or r['category'] == msg['category']]}
        elif command == 'get': result = {'record': manager.get(msg['record_id'])}
        elif command == 'create': result = {'record': await manager.create(msg['record'])}
        elif command == 'update': result = {'record': await manager.update(msg['record_id'], msg['record'], msg['expected_updated_at'])}
        elif command == 'delete': await manager.delete(msg['record_id'], msg['expected_updated_at']); result = {}
        elif command == 'reorder': await manager.reorder(msg['category'], msg['record_ids']); result = {}
        elif command == 'export': result = {'schema_version': 1, 'records': manager.records}
        else:
            if len(json.dumps(msg['data'], ensure_ascii=False).encode('utf-8')) > 5 * 1024 * 1024: raise InvalidData('File too large')
            result = await manager.import_data(msg['mode'], msg['data'])
        connection.send_result(msg['id'], result)
    except UnsupportedVersion: connection.send_error(msg['id'], 'unsupported_version', 'Unsupported schema version')
    except InvalidData: connection.send_error(msg['id'], 'invalid_data', 'Invalid data')
    except NotFound: connection.send_error(msg['id'], 'not_found', 'Record not found')
    except Conflict: connection.send_error(msg['id'], 'conflict', 'Record changed; reload and try again')
    except StorageError: connection.send_error(msg['id'], 'storage_error', 'Could not save data')

def register(hass):
    schemas = {
      'list': {vol.Optional('category'): vol.In(CATEGORIES)},
      'get': {vol.Required('record_id'): str},
      'create': {vol.Required('record'): dict},
      'update': {vol.Required('record_id'): str, vol.Required('record'): dict, vol.Required('expected_updated_at'): str},
      'delete': {vol.Required('record_id'): str, vol.Required('expected_updated_at'): str},
      'reorder': {vol.Required('category'): vol.In(CATEGORIES), vol.Required('record_ids'): [str]},
      'import': {vol.Required('mode'): vol.In(('merge', 'replace')), vol.Required('data'): dict},
      'export': {},
    }
    for name, schema in schemas.items():
        # Each wrapper has an independent schema attached by the decorator.
        def make_handler(command, fields):
            @websocket_api.websocket_command({vol.Required('type'): f'{DOMAIN}/{command}', **fields})
            @websocket_api.require_admin
            @websocket_api.async_response
            async def handler(hass, connection, msg):
                await execute(hass, connection, msg)
            return handler
        websocket_api.async_register_command(hass, make_handler(name, schema))
