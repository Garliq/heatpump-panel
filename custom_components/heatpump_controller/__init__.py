# SPDX-License-Identifier: GPL-3.0-only
"""Server-side controller for the HeatPump cards."""
try:
    import probatio as vol
except ImportError:  # Older supported Home Assistant versions.
    import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.exceptions import HomeAssistantError
from homeassistant.const import Platform
from .controller import Controller

DOMAIN = "heatpump_controller"

async def async_setup(hass, config):
    for command in (get, save, control):
        websocket_api.async_register_command(hass, command)
    return True

async def async_setup_entry(hass, entry):
    controller = entry.runtime_data = Controller(hass, entry)
    await controller.load()
    await hass.config_entries.async_forward_entry_setups(entry, [Platform.SENSOR])
    await controller.start()
    return True

async def async_unload_entry(hass, entry):
    if await hass.config_entries.async_unload_platforms(entry, [Platform.SENSOR]):
        entry.runtime_data.stop()
        return True
    return False

async def invoke(hass, connection, msg, operation):
    entry = hass.config_entries.async_get_entry(msg["controller_id"])
    if entry is None or entry.domain != DOMAIN or not getattr(entry, "runtime_data", None):
        connection.send_error(msg["id"], "controller_unavailable", "Controller unavailable")
        return
    try:
        result = await operation(entry.runtime_data)
    except (HomeAssistantError, ValueError, TypeError, KeyError) as err:
        connection.send_error(msg["id"], "invalid_request", str(err))
    else:
        connection.send_result(msg["id"], result)

@websocket_api.websocket_command({vol.Required("type"): DOMAIN + "/get", vol.Required("controller_id"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def get(hass, connection, msg):
    async def read(controller):
        return controller.snapshot()
    await invoke(hass, connection, msg, read)

@websocket_api.websocket_command({vol.Required("type"): DOMAIN + "/save", vol.Required("controller_id"): str, vol.Required("revision"): int, vol.Required("settings"): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def save(hass, connection, msg):
    await invoke(hass, connection, msg, lambda c: c.save(msg["settings"], msg["revision"], connection.context(msg)))

@websocket_api.websocket_command({vol.Required("type"): DOMAIN + "/control", vol.Required("controller_id"): str, vol.Required("action"): str, vol.Required("value"): vol.Any(str, bool, int, float)})
@websocket_api.require_admin
@websocket_api.async_response
async def control(hass, connection, msg):
    await invoke(hass, connection, msg, lambda c: c.control(msg["action"], msg["value"], connection.context(msg)))
