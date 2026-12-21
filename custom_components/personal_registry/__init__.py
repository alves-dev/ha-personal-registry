"""Personal Registry integration."""
from homeassistant.components import frontend, panel_custom
from homeassistant.components.frontend import add_extra_js_url, remove_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.lovelace.const import LOVELACE_DATA
from homeassistant.helpers.storage import Store
from .const import DOMAIN, INTEGRATION_VERSION
from .manager import Manager
from .websocket import register

CARD_URL = '/personal_registry/card.js'

async def async_setup(hass, config):
    hass.data.setdefault(DOMAIN, {})
    register(hass)
    frontend_dir = __import__('pathlib').Path(__file__).parent / 'frontend'
    await hass.http.async_register_static_paths([
        StaticPathConfig('/personal_registry/panel.js', str(frontend_dir / 'personal-registry.js'), False),
        StaticPathConfig('/personal_registry/card.js', str(frontend_dir / 'personal-registry-card.js'), False),
        StaticPathConfig('/personal_registry/state.js', str(frontend_dir / 'state.js'), False),
    ])
    return True

async def async_setup_entry(hass, entry):
    manager = Manager(Store(hass, 1, DOMAIN))
    await manager.load()
    hass.data[DOMAIN]['manager'] = manager
    try:
        await panel_custom.async_register_panel(hass, webcomponent_name='personal-registry-panel', frontend_url_path='personal-registry', module_url=f'/personal_registry/panel.js?v={INTEGRATION_VERSION}-3', sidebar_title='Personal Registry', sidebar_icon='mdi:card-account-details-outline', require_admin=True)
        resources = hass.data[LOVELACE_DATA].resources
        await resources.async_get_info()
        existing = next((item for item in resources.async_items() if item['url'].split('?', 1)[0] == CARD_URL), None)
        if existing:
            hass.data[DOMAIN]['card_resource_id'] = None
        elif hasattr(resources, 'async_create_item'):
            created = await resources.async_create_item({'res_type': 'module', 'url': CARD_URL})
            hass.data[DOMAIN]['card_resource_id'] = created['id']
        else:
            add_extra_js_url(hass, CARD_URL)
            hass.data[DOMAIN]['card_resource_id'] = 'extra_js'
        await hass.config_entries.async_forward_entry_setups(entry, ['sensor'])
    except Exception:
        hass.data[DOMAIN].pop('manager', None)
        frontend.async_remove_panel(hass, 'personal-registry')
        if hass.data[DOMAIN].get('card_resource_id') == 'extra_js':
            remove_extra_js_url(hass, CARD_URL)
        raise
    return True

async def async_unload_entry(hass, entry):
    if not await hass.config_entries.async_unload_platforms(entry, ['sensor']): return False
    frontend.async_remove_panel(hass, 'personal-registry')
    resource_id = hass.data[DOMAIN].get('card_resource_id')
    if resource_id and resource_id != 'extra_js':
        await hass.data[LOVELACE_DATA].resources.async_delete_item(resource_id)
    elif resource_id == 'extra_js':
        remove_extra_js_url(hass, CARD_URL)
    hass.data[DOMAIN].pop('manager', None)
    return True

async def async_remove_entry(hass, entry):
    await Store(hass, 1, DOMAIN).async_remove()
