# HeatPump Panel execution — 0.5.0

HeatPump Panel is one HACS/Marketplace **Integration** containing Python execution, dashboard cards and their graphics. HACS installs/updates all files under `custom_components/heatpump_controller`. No separate companion ZIP is required. The existing technical domain is retained for compatibility.

## Setup

1. Install **HeatPump Panel 0.5.0** as an Integration through HACS/Marketplace; restart HA when requested.
2. Add **HeatPump Panel** through Devices & services and give the entry a name. The integration registers a versioned frontend module automatically; refresh the browser to load it.
3. Select its status sensor manually in each corresponding card editor. No controller ID needs to be typed and no dashboard resource needs to be added.
4. Use **Heating Settings** for common/CO entity roles and mode mappings; use **Hot Water Settings** for the three device DHW roles. Save assignments. Both cards operate on the same controller storage and preserve each other's fields.
5. Set exact mappings for the device's requested mode (heat/cool/auto) and actual operating states (heat/cool/idle/DHW/defrost). There are no assumed English or Polish state values. Do not map defrost to cooling.
6. Create valid own profiles, choose a profile in Controls, and enable its regulation. Configure the full weekly DHW schedule before enabling it. An off interval is still required on days without hot water scheduling.

Binding changes require CO off, the DHW master off, schedule disabled and no boost/restoration in progress. Turn off older schedules/custom-curve writers targeting the same entities first. Existing integrations and their historic entities/counters are not replaced or reset. If you have older code, follow [Migration](MIGRATION.md) before enabling the new executor.

## Entity roles

All role fields start empty. The graphical selectors restrict domains; full IDs live only in your HA storage.

| Role | Meaning / expected data |
| --- | --- |
| `co_enable` | Existing CO circuit switch; on/off, never a global power switch shared with DHW |
| `mode` | Existing select/input_select with exact heat/cool/auto mappings |
| `actual_mode` | Sensor with manually mapped actual heat/cool/idle/DHW/defrost states |
| `co_target` | Writable number/input_number for the active zone water setpoint, °C, with valid min/max/step |
| `compensation` | Existing factory weather-compensation switch, on/off |
| `factory_curve` | Existing device curve select or number; actual device options/range are shown |
| `outdoor` | Real outdoor temperature, °C |
| `upstairs`, `downstairs` | Independent upper/ground floor temperatures, °C; display/history only |
| `room` | Temperature used by the optional room correction, °C; not implicitly either floor |
| `wind` | Already averaged wind, m/s |
| `battery` | Battery percentage, % |
| `present`, `cheap`, `holiday` | Existing binary_sensor/input_boolean flags; only needed for enabled conditions |
| `heat_allowed`, `cool_allowed` | Explicit confirmed mode-permission flags, binary_sensor/input_boolean |
| `heat_min`, `heat_max` | Actual PC heating limits, °C |
| `cool_min`, `cool_max` | Actual PC cooling limits, °C |
| `cool_protection` | Confirmed condensation-protection flag, on/off |
| `dew_limit` | Confirmed condensation-safe lower temperature including margin, °C |
| `cwu_enable` | Existing device hot water circuit switch, on/off |
| `cwu_target` | Writable device hot water setpoint, °C, with min/max/step |
| `tank` | Real tank temperature, °C |
| `eco`, `quiet` | Existing optional device switches, on/off |

No two loaded controllers may share a main actuator. Version 0.5.0 controls **one CO zone per controller**, not an invented second zone. A second controller must use distinct actual zone actuators; common shared registers must not be assigned to independent writers.

## Regulation and execution

**Factory:** enables device compensation and leaves temperature calculation to the PC. The card displays the actual setpoint and actual curve selection. Without manufacturer profile data it does not draw an illustrative curve as if measured.

**Fixed:** disables factory compensation. The touch dial/± send a number.set_value/input_number.set_value command through the server using the device's step and permitted intersection of limits. No custom-curve corrections apply.

**Own:** disables factory compensation, interpolates the saved multipoint profile with PCHIP, adds enabled corrections, clamps/rounds to the permitted device steps and requests a changed target only. The profile contains independently editable interior and endpoint values. Outside the point range the endpoint is held. This is unrelated to device curve number 9.

All CO writes require a confirmed active circuit and appropriate heating/cooling permission. They pause during actual DHW/defrost/unknown modes and until a fresh target report after a mode transition. Auto uses the actual mapped operating mode, never a made-up outdoor threshold. Cooling writes additionally require the protection flag and safe lower limit. Missing or incompatible units/limits block the operation; no default operating limit is guessed.

Room correction is `(room_goal - room_temperature) * reaction`, capped symmetrically. Wind correction is heating-only, above its configured average-wind threshold and capped. Of the matching time windows only the highest priority applies; ties retain saved order. Windows support selected weekdays, crossing midnight, weekday/free-day restrictions, presence, cheap tariff/battery AND/OR and outdoor threshold. Holiday observations are retained for eight days; a missing previous-day holiday observation blocks that conditional evaluation rather than inventing history. Detailed corrections are edited on the settings page; the Controls card only toggles corrections for active own regulation.

## DHW and boost

The DHW button is the controller's master permission; the actual device switch can be off during a scheduled off/minimum interval. Turning the master off stops boost and prevents this controller's schedule from turning DHW on. For manual mode, the PC setpoint and PC's own hysteresis apply, with no separate manual minimum.

Each weekday needs an interval if scheduling is enabled. Rows take effect at local HA time and continue to the next row across midnight/the week boundary. Modes are `off`, `maintain` (PC regulates internally), or `minimum` (request heating at/below minimum until at/above target). Scheduling is executed in HA every 15 seconds and on relevant state updates. Daylight saving follows HA's local timezone.

Boost requires the DHW master enabled and available target/tank entities. It works whether the schedule is enabled or disabled. Set its target using its own ±; the limit is a fixed one hour, with no duration field. The initial UTC deadline, previous device target and switch state are saved before requesting heating. Repeated start does not extend a running cycle, target edits do not reset the deadline, and restart restores the original deadline. At target, timeout or stop, the previous manual state is restored or the currently applicable schedule resumes. If data is unavailable, no guessed target is sent; restoration stays pending and is retried when the device returns.

## Storage, access and limitations

- Bindings/plans/deadlines are saved under HA `.storage`, per config entry. No localStorage, browser execution of control plans or private IDs in public source.
- Settings saves carry a revision; a concurrent edit must be reloaded before it can overwrite newer settings. A save is explicit; quick controls apply immediately and close their choice dialog.
- The API requires HA administrator access. The status sensor exposes status, target/correction results, revision and boost deadline, not the full private bindings. API errors include the blocked prerequisite.
- Overview/Parameters stay read-only and use their existing Lovelace assignments. Removing a card does not disable a saved server plan; turn off the corresponding master/schedule or remove the controller integration explicitly.
- Removing/unloading the integration stops its automation and does not issue extra power commands to the physical device. Device-level safety, frost protection and hardware limits remain necessary.
- Existing external schedules can conflict; this package cannot prove or stop another automation's writes. Disable the previous writer before commissioning.
- There is no import of the simulation or migration of an older custom integration. No historical costs/energy are recalculated.
- HACS integration updates include the backend and frontend together. A restart reloads the Python component and its versioned frontend URL. Existing 0.4.0 controller IDs, sensor unique IDs and stored plans are retained.
- Build/syntax checks only; runtime/device/automated tests were not executed for this release, as requested.
