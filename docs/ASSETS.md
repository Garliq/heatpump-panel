# Production graphics

The house, tank and metallic control icons in `assets/` were generated for this project from the user's approved interface designs. They contain no measurements, private entity IDs or simulation controls. They are distributed with the project under GPL-3.0-only; the build embeds them as PNG data URLs in the dashboard module, so HACS needs no separate image path.

The house is a two-storey flat-roof illustration. Its lighting is decorative. Tank coloration represents only the assigned tank-temperature reading; it does not measure stratification or water level. Numeric readings and history links are rendered from Home Assistant states, not baked into the graphics.

The integration brand/icon.png reuses the already approved metallic circuit/power graphic, unchanged. It is included in the complete integration package and used by HACS/Marketplace as the project icon.
