"""Aggregate sensors without personal data."""
from homeassistant.components.sensor import SensorEntity
from homeassistant.helpers.entity import DeviceInfo
from .const import DOMAIN

async def async_setup_entry(hass, entry, async_add_entities):
    manager = hass.data[DOMAIN]['manager']
    async_add_entities([CountSensor(manager, key) for key in ('person', 'vehicle', 'property', 'total')])

class CountSensor(SensorEntity):
    _attr_should_poll = False
    _attr_has_entity_name = True
    _attr_icon = 'mdi:counter'
    def __init__(self, manager, key):
        self.manager, self.key = manager, key
        self._attr_unique_id = f'{DOMAIN}_{key}'
        self._attr_translation_key = key
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, DOMAIN)}, name='Personal Registry', manufacturer='Personal Registry')
    @property
    def native_value(self):
        return sum(self.key == 'total' or r['category'] == self.key for r in self.manager.records)
    async def async_added_to_hass(self):
        self.async_on_remove(self.manager.listen(self.async_write_ha_state))
