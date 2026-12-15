"""Personal Registry integration."""
from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.helpers.storage import Store
from .const import DOMAIN, INTEGRATION_VERSION
from .manager import Manager
from .websocket import register

async def async_setup(hass, config):
    hass.data.setdefault(DOMAIN, {})
    register(hass)
    await hass.http.async_register_static_paths([StaticPathConfig('/personal_registry/panel.js', str(__import__('pathlib').Path(__file__).parent / 'frontend' / 'personal-registry.js'), True)])
    return True

async def async_setup_entry(hass, entry):
    manager = Manager(Store(hass, 1, DOMAIN))
    await manager.load()
    hass.data[DOMAIN]['manager'] = manager
    try:
        await panel_custom.async_register_panel(hass, webcomponent_name='personal-registry-panel', frontend_url_path='personal-registry', module_url=f'/personal_registry/panel.js?v={INTEGRATION_VERSION}-1', sidebar_title='Personal Registry', sidebar_icon='mdi:card-account-details-outline', require_admin=True)
        await hass.config_entries.async_forward_entry_setups(entry, ['sensor'])
    except Exception:
        hass.data[DOMAIN].pop('manager', None)
        frontend.async_remove_panel(hass, 'personal-registry')
        raise
    return True

async def async_unload_entry(hass, entry):
    if not await hass.config_entries.async_unload_platforms(entry, ['sensor']): return False
    frontend.async_remove_panel(hass, 'personal-registry')
    hass.data[DOMAIN].pop('manager', None)
    return True

async def async_remove_entry(hass, entry):
    await Store(hass, 1, DOMAIN).async_remove()
