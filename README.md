# HeatPump Panel

Multilingual Home Assistant dashboard cards with a persistent controller for space heating, cooling and domestic hot water.

**[Polski](docs/README.pl.md) · [Deutsch](docs/README.de.md)**

## Version 0.4.0

Search for **HeatPump** in the dashboard card picker:

| Card | Type | Purpose |
| --- | --- | --- |
| HeatPump · Overview | `custom:heatpump-panel` | Animated heat pump diagram, legend, enlargement and native HA history |
| HeatPump · Parameters | `custom:heatpump-parameters` | Power, COP, temperatures, pressures and operating states |
| HeatPump · Controls | `custom:heatpump-control` | CO/DHW, operating mode, regulation, ECO, quiet mode and one-hour boost |
| HeatPump · Heating Settings | `custom:heatpump-heating-settings` | Custom multipoint profiles, room/wind corrections and conditional time windows |
| HeatPump · Hot Water Settings | `custom:heatpump-hot-water-settings` | Weekly hot water schedule |

Card names and UI follow the Home Assistant language, with a manual EN/PL/DE override and English fallback. Titles are configurable. Existing overview/parameter card types and saved entity assignments remain compatible.

**The three new cards require the companion HeatPump Controller integration.** HACS installs the dashboard module; it does not install Python integrations from a dashboard repository. The companion is a separate `heatpump-controller.zip` asset in the same release. Install it once as described below. Existing read-only cards work without it.

## Installation and update

1. Add [Garliq/heatpump-panel](https://github.com/Garliq/heatpump-panel) as a custom **Dashboard** repository in Marketplace/HACS and install **0.4.0**.
2. Keep the existing JavaScript resource managed by HACS. Do not register a second copy. Refresh the browser after the update.
3. For the new controls/settings, download **heatpump-controller.zip** from [Releases](https://github.com/Garliq/heatpump-panel/releases/tag/v0.4.0). Extract its `custom_components/heatpump_controller` directory into your HA configuration directory, preserving that structure, then restart HA.
4. Open **Settings → Devices & services → Add integration → HeatPump Controller**. Give the controller a name. It creates a status sensor; no devices or actuator entities are discovered or assigned.
5. Add the new HeatPump cards. In each graphical card editor, manually select the **same controller status sensor** for the same pump.
6. In Heating Settings and Hot Water Settings, assign your existing device entities and exact mode labels, then save. Configure profiles and all seven weekdays before enabling a custom curve or the schedule. [Full setup and execution contract](docs/CONTROLLER.md).
7. Disable previous automation writing to the same actuators before enabling this controller. This package does not modify or install an older `sterowanie_pc` integration.

For several pumps, create a separate controller entry and status sensor per pump. Assign each card explicitly. The controller rejects overlapping actuators in other loaded controller entries.

The companion integration is **not automatically updated by the dashboard HACS update**. On later releases, install the matching companion archive and restart HA when the release notes require it. This release has syntax/build checks only; automated and device tests were not run.

## What the controller does

- Runs on the HA server, independently of dashboard/browser availability.
- Stores manual bindings, profiles, schedule and original boost deadlines in HA storage. Updates never auto-fill or replace bindings.
- Distinguishes heat pump curves (including device curve 9), custom multipoint curves and a fixed device setpoint. Factory curves are not fabricated or approximated on the dashboard.
- Uses shape-preserving PCHIP for custom curves and optional room, average-wind and highest-priority time-window corrections. Corrections apply only to custom regulation.
- Uses the actual device mode for Auto; defrosting is not space cooling. Writes pause during DHW, defrosting, unknown mode, stale target or missing permissions/limits. Cooling requires confirmed protection and a condensation-safe lower limit.
- Supports weekly DHW intervals: off, maintain using the device's internal regulation, or heat from a configured minimum to target.
- Runs one-off boost **independently of the schedule**, with a fixed maximum of **one hour** and a separate target. Completion, timeout or stop restores the previous manual settings or resumes the current schedule. Restart does not extend the saved deadline; changing the target does not restart the timer.

The frontend shows actual HA values. Missing data remains missing. House lighting and tank graphics are decorative representations, not measurements of heat output or water level. Floor temperatures are separate from the water setpoint and room-correction input.

## Manual entity assignments and access

Overview and Parameters continue to use their existing `entities` configuration. New controller bindings are selected manually in the Settings cards and saved server-side. No entity-registry search, discovery, device matching or default private IDs are included. Empty fields stay empty after updates.

The new controller API requires a Home Assistant administrator. All writes are explicit commands or execution of the enabled saved plans. Overview and Parameters remain read-only. Clicking a measurement opens native HA history; no alternative history database/chart is included.

Temperature inputs/targets use **°C**, average wind **m/s**, battery **%**, and boolean flags **on/off**. Exact device select options and actual-state strings must be mapped manually; see [roles and prerequisites](docs/CONTROLLER.md). Other units are not silently reinterpreted.

## Existing cards

```yaml
type: custom:heatpump-panel
language: auto
entities: {}
grid_options:
  columns: 12
  rows: auto
```

Keep your existing `entities` and `title`. A blank title hides the heading. The overview expands naturally when the legend is opened. Parameters use `custom:heatpump-parameters`, with power/heat output/COP assigned there. [Overview entities](docs/PUMP-ENTITIES.md) · [Parameters](docs/PUMP-PARAMETERS.md).

Historical overview screenshot (not the new control UI):

![Heat pump overview](docs/preview.png)

## Source and releases

Only production source, build tools, graphics, documentation and public configuration skeletons belong in this repository. Local previews, simulations, tests, exports and installation-specific IDs remain outside it.

```text
node build.cjs
node build.cjs --check --tag v0.4.0
python build-controller.py
```

These build and parse the release artifacts; they do not execute tests. The dashboard bundle embeds its graphics so HACS needs only `heatpump-panel.js`. The companion archive contains only its Python/JSON integration files. [Release notes](docs/releases/v0.4.0.md) · [Changelog](CHANGELOG.md) · [Release process](docs/RELEASING.md) · [Graphics](docs/ASSETS.md).

## License and support

**GPL-3.0-only**, including the corresponding source. See [LICENSE](LICENSE). Voluntary donations may support development; a donation channel has not yet been configured. No payment is required to use the project.
