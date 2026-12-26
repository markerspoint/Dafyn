# Redesign drop folder

The design team's drawings go here, one SVG per icon, exported at 24×24.

- `line/<name>.svg`: the line style (the `-outline` suffix is fine too).
- `solid/<name>.svg`: the solid style. Name the file like the icon (`feather.svg`); the team's
  `jigg-` prefix and `-solid` suffix are fine too.
- `tonal/<name>.svg`: the tonal style, light shapes with `fill-opacity="0.35"`.
- `color/<name>.svg`: only the pieces in the main shade; the rest of the solid shows in the light one.

Take a file out to go back to the version worked out from `src/icons/`.

Then run `npm run import:team`, `npm run solidify` and `npm run build && npm run build:mobile`. The drawing is used
exactly as exported, in every package (a line drawing in the two-tone style too, a solid one in the
colour style).
