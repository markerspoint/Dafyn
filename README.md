# Dafyn

1,000 hand-drawn icons, each in three styles: **3,000 icons** in all.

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

### Arrows (50)

![arrows](previews/arrows.png)

### Buildings (50)

![buildings](previews/buildings.png)

### Commerce (50)

![commerce](previews/commerce.png)

### Communication (50)

![communication](previews/communication.png)

### Construction (50)

![construction](previews/construction.png)

### Data (50)

![data](previews/data.png)

### Devices (50)

![devices](previews/devices.png)

### Files (50)

![files](previews/files.png)

### Home life (50)

![home-life](previews/home-life.png)

### Maps (50)

![maps](previews/maps.png)

### Media (50)

![media](previews/media.png)

### Money (50)

![money](previews/money.png)

### Navigation (50)

![navigation](previews/navigation.png)

### People (50)

![people](previews/people.png)

### Safety (50)

![safety](previews/safety.png)

### Security (50)

![security](previews/security.png)

### Time (50)

![time](previews/time.png)

### Transport (50)

![transport](previews/transport.png)

### Weather (50)

![weather](previews/weather.png)
