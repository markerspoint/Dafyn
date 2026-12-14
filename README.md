# Dafyn

2,000 hand-drawn icons, each in three styles: **6,000 icons** in all.

Every icon is drawn to one set of rules ([STYLE.md](STYLE.md)): chunky rounded shapes that fill a
24px frame, soft squircle corners, a 2px round line, and three styles built from one drawing.

| Style | Use it for |
| --- | --- |
| `line` | the default: pages, buttons, lists |
| `solid` | the selected state: the tab or page you are on |
| `duo` | a softer two-tone: menus, tiles, empty states |

Icons take the text colour (`currentColor`), so they follow your theme, light or dark.

## Install

```sh
npm install dafyn    # or: pnpm add dafyn · yarn add dafyn · bun add dafyn · deno add npm:dafyn
```

One package works in every framework. Every icon takes the text colour (`currentColor`), and
takes `variant` (`line`, `solid` or `duo`), `size` (24 by default) and `title` (a name for screen
readers; without it the icon is hidden from them).

### React (and Preact through `preact/compat`)

```tsx
import { HardHatIcon } from 'dafyn';

<HardHatIcon />
<HardHatIcon variant="solid" size={32} className="text-emerald-700" />
```

### Vue 3

```vue
<script setup>
import { HardHatIcon } from 'dafyn/vue';
</script>

<HardHatIcon variant="solid" />
```

### Svelte 4 and 5

```svelte
<script>
  import { HardHatIcon } from 'dafyn/svelte';
</script>

<HardHatIcon variant="duo" />
```

### Angular, Solid, Lit, Astro and plain HTML

A `<dafyn-icon>` web component. Import the icons you use (or `dafyn/web/all` for every one):

```ts
import 'dafyn/web/hard-hat';
```

```html
<dafyn-icon name="hard-hat" variant="solid" size="32" label="Hard hat"></dafyn-icon>
```

In Angular, add `CUSTOM_ELEMENTS_SCHEMA` to the component's `schemas`. Without a build step:

```html
<script type="module" src="https://esm.sh/dafyn/web/hard-hat"></script>
```

Need the markup itself? `toSvg(drawings, { variant, size, title })` from `dafyn/web`.

### Plain SVG

Every icon is also a file: `svg/line/<name>.svg`, `svg/solid/<name>.svg`, `svg/duo/<name>.svg`.
`icons.json` lists every name with its category and search tags.

Each icon is its own module in every framework, so a page only downloads the icons it uses.

## Adding or changing an icon

Icons are written in `src/icons/<category>.json` (see [STYLE.md](STYLE.md)), then:

```sh
python3 tools/sheet.py src/icons/<category>.json   # preview one category
python3 tools/build.py                             # check everything, rebuild svg/, react/ and this README
```

## Website

Browse, search and copy every icon at **[dafyn.markiandelacruz.com](https://dafyn.markiandelacruz.com)**.

## License

Free to use in your own websites, apps and documents, personal or commercial. Dafyn is **not open
source**: you may not resell it, redistribute it as an icon pack, publish it as your own, or use it
to make another icon set. See [LICENSE.md](LICENSE.md).

## The set

### Actions (50)

![actions](previews/actions.png)

### Animals (50)

![animals](previews/animals.png)

### Arrows (50)

![arrows](previews/arrows.png)

### Buildings (50)

![buildings](previews/buildings.png)

### Business (50)

![business](previews/business.png)

### Celebration (50)

![celebration](previews/celebration.png)

### Commerce (50)

![commerce](previews/commerce.png)

### Communication (50)

![communication](previews/communication.png)

### Construction (50)

![construction](previews/construction.png)

### Data (50)

![data](previews/data.png)

### Development (50)

![development](previews/development.png)

### Devices (50)

![devices](previews/devices.png)

### Editor (50)

![editor](previews/editor.png)

### Education (50)

![education](previews/education.png)

### Energy (50)

![energy](previews/energy.png)

### Farming (50)

![farming](previews/farming.png)

### Fashion (50)

![fashion](previews/fashion.png)

### Files (50)

![files](previews/files.png)

### Food drink (50)

![food-drink](previews/food-drink.png)

### Gaming (50)

![gaming](previews/gaming.png)

### Health (50)

![health](previews/health.png)

### Home life (50)

![home-life](previews/home-life.png)

### Layout (50)

![layout](previews/layout.png)

### Logistics (50)

![logistics](previews/logistics.png)

### Maps (50)

![maps](previews/maps.png)

### Media (50)

![media](previews/media.png)

### Money (50)

![money](previews/money.png)

### Music (50)

![music](previews/music.png)

### Nature (50)

![nature](previews/nature.png)

### Navigation (50)

![navigation](previews/navigation.png)

### Office (50)

![office](previews/office.png)

### People (50)

![people](previews/people.png)

### Safety (50)

![safety](previews/safety.png)

### Science (50)

![science](previews/science.png)

### Security (50)

![security](previews/security.png)

### Sports (50)

![sports](previews/sports.png)

### Time (50)

![time](previews/time.png)

### Transport (50)

![transport](previews/transport.png)

### Travel (50)

![travel](previews/travel.png)

### Weather (50)

![weather](previews/weather.png)
