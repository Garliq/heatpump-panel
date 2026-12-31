# Migration to the single HACS integration

0.5.0 fixes the split installation in 0.4.0. **There is one HACS repository of type Integration.** The integration contains the cards and automatically loads their JavaScript. Future updates are one HACS integration update plus the restart/refresh requested by HA.

This guide does not delete anything automatically. The actual installation must be inventoried before removing older code; the project author's archived local copies do not prove which version runs in your HA.

## 1. Preserve existing configuration and data

Back up HA and keep the current dashboard/card YAML and dashboard-resource URLs. Keep all existing physical device entities, meter totals, Recorder statistics and energy/cost storage. Keep your existing Overview and Parameters cards; their types, titles and `entities` do not change.

Do **not** remove `sterowanie_pc` wholesale or erase its storage merely because this package adds control. Earlier versions combine DHW execution with energy/cost sensors. Removing the integration can make those sensors disappear. The accounting module, identities and totals need a separate, installation-specific migration or continued read-only operation.

## 2. Choose the applicable HACS path

### New installation

Add `https://github.com/Garliq/heatpump-panel` as an **Integration**, install 0.5.0, restart when requested and add **HeatPump Panel** in Devices & services. Do not download/install a second controller module.

### Previously installed as Dashboard (0.3.x / 0.4.0)

1. Preserve the existing cards and their YAML. Do not delete dashboard cards or change their entity assignments.
2. In HACS/Marketplace, remove only the old **HeatPump Panel Dashboard repository installation** and its old custom-repository registration if the UI requires it before changing type. This removes its managed frontend files; it is not permission to remove another Python integration, device, sensor or history. Use the store's UI, never manual edits of HACS/Marketplace storage.
3. Add the same repository URL again with type **Integration**, then install 0.5.0. If the UI can change/reclassify the type directly, use that instead. Check that the selected type is Integration before installing.
4. Restart HA when requested and add **HeatPump Panel** under Devices & services, unless the 0.4.0 controller entry already exists.
5. Remove only obsolete dashboard-resource registrations for this project's previous `/hacsfiles/heatpump-panel/heatpump-panel.js` or manual `/local/heatpump-panel.js` after the integration has installed. They are no longer required: the integration loads the frontend. Do not remove other PC/DHW resources yet. Refresh the browser fully.
6. The existing Overview and Parameters cards should use the same custom-element types and saved configuration. Add the new Controls/Settings cards and explicitly select the correct status sensor.

A temporarily missing card between removal of the old frontend and loading the new integration does not mean its dashboard YAML or sensor data should be deleted.

### Manually installed 0.4.0 controller

The new HACS integration installs into the **same** `custom_components/heatpump_controller` folder. Do not create another copy or remove its config entry/status sensor/storage. Install 0.5.0 through HACS Integration and restart. Its stable domain, entry IDs, status unique IDs and storage key are unchanged. Existing plans and bindings remain. Remove obsolete standalone frontend resources as above, and refresh. Do not install the old controller ZIP again.

## 3. Older control/automation code: replace writers, preserve accounting

Inventory what is actually active: integration folders, YAML-loaded integrations, CO/DHW automations/scripts, dashboard resources, and which dashboards still reference each custom card.

| Item | Disposition |
| --- | --- |
| ESPHome/device integration and original meter/temperature entities | Keep |
| Recorder statistics, accounting totals and storage | Keep; never reset as part of this migration |
| Current Overview/Parameters dashboard configuration | Keep unchanged |
| Earlier DHW schedule, boost or own-curve executor | Disable its writes before enabling this executor; do not delete the surrounding accounting integration blindly |
| Old manual JavaScript for PC/DHW cards | Remove its resource/file only after replacing all dashboard references and confirming nothing still uses it |
| Old `sterowanie_pc` accounting sensors | Preserve; determine a compatible migration from the actual installed source separately |
| New 0.5.0 integration | One HACS-managed folder, one automatic frontend module, one controller entry per pump |

Do not run two active schedules/custom-curve writers on the same actuators. Disabling an old execution plan is different from disabling its whole integration or deleting data.

**Accounting boundary:** 0.5.0 does not import the old ledger or alter historical sums. Earlier accounting may identify one-off boost by an older boost switch, so its last-cycle accounting must be connected to the chosen executor before relying on it. Do not claim that migration is complete until this installation-specific connection is verified. The UI/controller transition alone is not an accounting migration.

## 4. Enable and clean up in order

After the old writers are disabled, select real device entities manually and save the new profiles/schedule. Enable one function at a time and inspect it yourself in HA; this project release has not run device or automated tests. Only then identify unreferenced old frontend resources/files for removal. Keep backups and accounting data. No changes to the running HA are performed by publishing this repository.
