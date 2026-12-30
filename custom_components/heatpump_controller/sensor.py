# SPDX-License-Identifier: GPL-3.0-only
"""Controller status, without fabricated measurements."""
from homeassistant.components.sensor import SensorEntity
from homeassistant.helpers.dispatcher import async_dispatcher_connect

async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([ControllerStatus(entry)])

class ControllerStatus(SensorEntity):
    _attr_should_poll = False
    _attr_icon = "mdi:heat-pump"
    def __init__(self, entry):
        self.controller = entry.runtime_data
        self._attr_unique_id = entry.entry_id + "_status"
        self._attr_name = "HeatPump " + entry.title
    async def async_added_to_hass(self):
        self.async_on_remove(async_dispatcher_connect(self.hass, self.controller.signal, self.async_write_ha_state))
    @property
    def native_value(self):
        return self.controller.status.get("code", "unconfigured")
    @property
    def extra_state_attributes(self):
        return {"controller_id": self.controller.entry.entry_id, "revision": self.controller.revision, **self.controller.status}
