# Releasing HeatPump Panel

The repository is one HACS **Integration**, located under `custom_components/heatpump_controller`. That folder contains all Python, translations, license and built frontend needed at runtime. Top-level sources/build tools are for maintainers only. Local workshop, tests, simulations, private exports and IDs remain outside Git.

1. Set the same version in package.json, the integration manifest and const.py. Update CHANGELOG, the current README/guides and docs/releases/vVERSION.md. Never move a published tag.
2. Run `node build.cjs`. It generates both the source-tree compatibility bundle and the same bundle under the integration's www/ folder, embedding production graphics.
3. Run `node build.cjs --check --tag vVERSION` and `python build-integration.py`. These parse/build without executing tests or importing HA. The optional complete archive heatpump-panel.zip is ignored by Git.
4. Commit production sources, both generated frontend copies, graphics, documentation and workflow changes; push main when publication is authorized.
5. Verify Build and release and **HACS integration validation**. Do not invoke tests as part of publishing when the user has prohibited them.
6. Create and push a matching annotated tag. The release workflow checks both bundles/version, builds the full integration archive and creates GitHub Release from docs/releases/TAG.md.
7. Verify the release/tag, notes and asset digest. HACS installs the integration folder from the tagged repository. An archive is optional for maintainers; users do not manually install another component.

## Installation model and migration

Fresh installs and all subsequent updates use HACS/Marketplace type Integration. HA serves/loads the frontend through the integration lifecycle; it is not a separately managed Dashboard resource. The domain remains heatpump_controller for compatibility with the first controller release.

Users of the earlier Dashboard category need a one-time migration; do not claim a Dashboard update automatically changes its type. Follow docs/MIGRATION.md, retaining card YAML and sensor/accounting data. The old sterowanie_pc is not removed or imported automatically. There is no accounting migration without reviewing the actually installed code.

## Donation support

A funding channel has not yet been configured. Only add an actual user-approved donation URL. License GPL-3.0-only.
