# Dafyn style rules

Every Dafyn icon is drawn by hand to these rules. They are what make 1,000 icons read as one set.

## The grid

- Canvas: `viewBox="0 0 24 24"`. Keep all drawing inside **2–22** on both axes (the 2px margin is the padding).
- Line: **1.5px** in the line and two-tone styles, the design team's line, with round ends and round joins (`stroke-linecap="round" stroke-linejoin="round"`). Sources are still drawn and measured with a **2px** line, as below: the build draws them 1.5 wide and grows them to the team's size (see "The line style").
- Shapes are **soft and friendly, never clunky**, and every icon has the same optical size. Measured on the line style with its 2px line, a squarish solid shape (a box, a phone, a calendar) is at most **17.5** across; anything else is at most **19** on its long side; and the drawing sits in the middle of the frame. Light glyphs like close or an arrow may be smaller. `tools/fit.py` resizes and centres icons to this rule, and CI checks it.
- Corners are **soft**: rectangles get `rx` 2.5–5.5 (the bigger the shape, the rounder), never sharp corners. Prefer squircles (a rounded square with `rx` ≈ 5) over circles where a container is needed.
- Coordinates on a 0.25 grid where possible (`3.5`, `12.25`), and at most 2 decimals.
- Details are few and bold: at most 3–4 inner details per icon. If it needs more to read, simplify the subject.

## The five styles

Every icon has five styles, built from one drawing:

| Style | What you see | Built from |
| --- | --- | --- |
| **line** | the outline drawing, 1.5px | `lines`, grown by `lineGrow`; or the team's drawing (`teamLine`) |
| **solid** | the silhouette filled, with inner details cut out of it | `body` filled, minus `cuts`, plus `over` and `overFill` ; or the design team's drawing from `redesign/solid/`, which wins |
| **tonal** | the shape at 35%, its details full, one colour | the solid's shapes: `body`, `cuts` and the colour style's front pieces; or the drawing in `redesign/tonal/` |
| **duo** (two-tone) | a soft fill (18% of the colour) under the line drawing | `body` at 18%, then `lines` |

### The line style: the design team's rules

The design team draws lines by hand too (`redesign/line/`, see its README); those drawings are used as they are. Every other icon follows their measurable rules:

- **1.5 line**, round ends and joins.
- **Full size:** the drawing with its 1.5 line reaches **19.75** on its long side (the team's bug is 19, receipt 19.8, earth 20) and sits in the middle. Icons drawn smaller on purpose, like an arrow or close, grow by the same amount and stay lighter.
- `npm run solidify` writes each icon's `lineGrow` and the build draws from it; never edit it by hand. The two-tone style uses the same line, and its soft fill grows with it.

### The tonal style

The design team's tonal icons (`redesign/tonal/`) are one colour in two strengths: the shape at **35%**, its details at **full** strength.

- Details are the solid's cut-outs (drawn at the width they were cut, inside the shape) and the colour style's front pieces. Lines and shapes outside the body (a bell's clapper, a headphone band) belong to the shape.
- A detail inside a front piece shows light on it, and nothing is painted over the gap around it, so details never melt into the dark part.
- Icons drawn by hand in `redesign/tonal/` win over the worked-out version. Their dark part is the one that carries the meaning, about 20-50% of the drawing: a badge full on a light subject, a slash full on a light glyph, cargo full over light wheels, a hat full on a light person. Rings and open holes stay open.
- An icon with no details is full, like the solid (a heart, a star).
- Like the line, solid and two-tone styles, it takes the text colour.

### The colour style: depth

As in the team's colour icons, the solid gets depth from two shades of its hue (`PALETTE` in `tools/dafyn.py`: Tailwind 500 and 300):

- An icon in pieces: the base (its lowest big piece, and any level with it) and small pieces in the **light** shade, every other big piece in the **main** shade on top: the sails over the hull, the lid over the case, a bear's ears over its face.
- An icon in one piece: all **main** shade.
- Cut-out details show **white**.
- `redesign/color/<name>.svg` sets an icon's **main** pieces by hand, and wins over the worked-out ones: the page over its light fold, the bag over its light handle, the front of a stack over the back.
- `hue` is the subject's natural or usual colour: water, sky and cold are sky; plants, money and success green; danger, medical and locks red; electricity, coins and warnings amber; tools, boxes and trucks orange; interface controls and arrows blue; metal, stone, roads, coal and grey animals gray.
- `npm run solidify` writes the front pieces as `colorFeature` and the tonal style's details as `tonalDetail`; never edit them by hand. An icon gets more depth when it is drawn in pieces (1px gaps), as the team draws.

### The solid style: the design team's rules

The design team draws the solid style by hand (`redesign/solid/`, see its README). Those drawings are used as they are, and every new or redrawn solid follows the same rules:

- **Built from pieces, not cut-outs.** A detail is a **1px gap** between separate filled pieces (the faces of a cube, the lid and body of a briefcase), not a line knocked out of one big shape.
- **Details are 1.5 thick** with round ends (radius 0.75): a handle, a latch, a strap.
- **Nested corners differ by 1.5.** A corner inside another is 1.5 tighter (handle: 2.75 outside, 1.25 inside). Big outer corners are around 3.5.
- **Full size.** A squarish solid fills the 2–22 safe area (a briefcase is 20 × 18); other shapes keep the line style's size (the feather and cube are 19). It sits in the middle of the frame.
- Numbers on the 0.25 grid, 2 decimals at most (the team's tool exports 3.49 for 3.5; that is fine).
- Every other icon's solid is redrawn by these rules: `npm run solidify` writes each icon's `solidFit` (how much it grows, how wide its gaps and details are) and the build draws from it. Where a 1px gap would lose a detail, it takes 1.5, or the old solid is grown as one. Never edit `solidFit` by hand.
- Two checkers watch the result from different sides: `tools/check_solid.py` measures the shapes (frame, centre, no lost piece or hole, no crumbs), `tools/check_render.py` draws the built SVGs with librsvg and checks every gap still shows at 24px. `npm run check:solid` runs both; issues already looked at are listed in `tools/known/`, and CI fails only on new ones.
- Files keep **Dafyn's names**: the team's `cube` is our `package`. The `jigg-` prefix and `-solid` suffix are dropped on import.

## How an icon is written

One JSON object per icon, in `src/icons/<category>.json`:

```json
{
  "name": "home",
  "tags": ["house", "dashboard", "start"],
  "body": ["<path d='M4.5 11.3c0-.8.35-1.55.95-2.05l5.1-4.2a2.3 2.3 0 0 1 2.9 0l5.1 4.2c.6.5.95 1.25.95 2.05V18a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4.5 18z'/>"],
  "lines": [
    "<path d='M4.5 11.3c0-.8.35-1.55.95-2.05l5.1-4.2a2.3 2.3 0 0 1 2.9 0l5.1 4.2c.6.5.95 1.25.95 2.05V18a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4.5 18z'/>",
    "<path d='M9.75 20.5v-3.25a2.25 2.25 0 0 1 4.5 0v3.25'/>"
  ],
  "cuts": ["<path d='M9.75 20.5v-3.25a2.25 2.25 0 0 1 4.5 0v3.25z' fill='black'/>"]
}
```

- `name`: kebab-case, unique across the whole set (`hard-hat`, `arrow-up-right`).
- `tags`: 2–5 search words.
- Attribute values use **single quotes** (`d='…'`), so the JSON needs no escaping.
- Elements: `path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`. No `fill`/`stroke` colours other than `black` inside `cuts` and `currentColor` where an element must be filled in `lines`/`over`. No `style`, `class`, `id`, `transform` other than `rotate(…)`/`translate(…)`.

### The four layers

- **`body`** (required): the closed silhouette(s): the shape you would paint to make the solid icon. Painted filled *and* with the 2px stroke, so its outer edge matches the line drawing exactly. Must be closed paths (`…z`) or closed shapes.
- **`lines`** (required): the complete line drawing, stroked 2px. Includes the outline and every detail.
- **`cuts`** (optional): details that sit *inside* the body, knocked out of the solid so the background shows through (a door, windows, a check mark, clock face). Drawn into a mask: stroked 2px black by default; add `fill='black'` to cut a whole area, or `stroke-width='1.5'` for a finer gap.
- **`over`** (optional): stroked lines drawn on top of the solid, for parts that lie *outside* the body (an arrow leaving a door, scan corners, a handle).
- **`overFill`** (optional): shapes painted filled on top of the solid after the cuts (a clip sitting inside a gap you cut around it).

**Rule of thumb:** every detail in `lines` must also appear in the solid, either as part of `body`, as a `cut`, or as `over`. Check the three rows of the preview sheet: they must show the same subject.

## Checking your work

```sh
python3 tools/sheet.py src/icons/<category>.json   # writes previews/<category>.png
python3 tools/build.py                             # checks every icon, builds svg/ and react/
```

Open the PNG and look at every icon at both sizes. Fix any icon where the solid or duo row does not match the line row, where details merge into a blob at 24px, or where the shape looks small in its frame.
