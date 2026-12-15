# Redesign drop folder

The design team's drawings go here, one SVG per icon, exported at 24×24.

- `solid/<name>.svg`: the solid style. Name the file like the icon (`feather.svg`); the team's
  `jigg-` prefix and `-solid` suffix are fine too.

Then run `npm run import:solid` and `npm run build && npm run build:mobile`. The drawing is used
exactly as exported, in every package and in the colour style.
