# Dafyn

2,006 hand-drawn icons, each in five styles: **10,030 icons** in all.

Every icon is drawn to one set of rules ([STYLE.md](STYLE.md)): soft rounded shapes of one optical size in a
24px frame, soft squircle corners, a 1.5px round line, and five styles built from one drawing.

| Style | Use it for |
| --- | --- |
| `line` | the default: pages, buttons, lists |
| `solid` | the selected state: the tab or page you are on |
| `duo` | a softer two-tone: menus, tiles, empty states |
| `color` | full colour, each icon in its own hue: feature lists, tiles, onboarding |
| `tonal` | soft, in one colour: the shape at 35%, its details full: tiles, cards, empty states |

Icons take the text colour (`currentColor`), so they follow your theme, light or dark. The
`color` style has its own colours instead.

## Install

```sh
npm install dafyn    # or: pnpm add dafyn · yarn add dafyn · bun add dafyn · deno add npm:dafyn
```

One package works in every framework. Every icon takes the text colour (`currentColor`), and
takes `variant` (`line`, `solid`, `duo`, `color` or `tonal`), `size` (24 by default) and `title` (a name for screen
readers; without it the icon is hidden from them).

Icons can take a second colour for their details, cut-outs or two-tone fill: set
`--dafyn-secondary` in CSS (Flutter: `secondaryColor`). See
[Multicolor](https://dafyn.markiandelacruz.com/docs/multicolor).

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

## Android (Kotlin, Jetpack Compose and Views)

Every icon is a vector drawable. Add JitPack to `settings.gradle.kts`, then the library:

```kotlin
dependencyResolutionManagement {
    repositories { google(); mavenCentral(); maven("https://jitpack.io") }
}

dependencies {
    implementation("com.github.markerspoint:Dafyn:v0.4.0")
}
```

```kotlin
// Compose
Icon(painterResource(R.drawable.dafyn_hard_hat_solid), contentDescription = "Hard hat")
```

```xml
<!-- Views -->
<ImageView android:src="@drawable/dafyn_hard_hat_line" ... />
```

Drawables are named `dafyn_<name>_<line|solid|duo>`, with dashes as underscores. Import `R` from
`com.markiandelacruz.dafyn`.

## Flutter

```yaml
dependencies:
  dafyn:
    git:
      url: https://github.com/markerspoint/Dafyn.git
      path: flutter
```

```dart
import 'package:dafyn/dafyn.dart';

DafynIcon(DafynIcons.hardHat, variant: DafynVariant.solid, size: 32)
```

## Contributing

New icons, fixes and ideas are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for how to request an
icon, draw one to the [style rules](STYLE.md), check it, and open a pull request.

## Website

Browse, search and copy every icon at **[dafyn.markiandelacruz.com](https://dafyn.markiandelacruz.com)**.

## License

Open source under the [MIT License](LICENSE.md): use, change and share it, personal or commercial.
Keep the copyright notice. Forks must use their own name; "Dafyn" stays with the original project
([TRADEMARKS.md](TRADEMARKS.md)).

### Credit

Not required, but it helps the project. Put this in your app's credits, about page or README:

```
Icons by Dafyn (https://dafyn.markiandelacruz.com), MIT License
```

## The set

Actions (50) · Animals (50) · Arrows (50) · Buildings (50) · Business (50) · Celebration (50) · Commerce (50) · Communication (50) · Construction (50) · Data (56) · Development (50) · Devices (50) · Editor (50) · Education (50) · Energy (50) · Farming (50) · Fashion (50) · Files (50) · Food drink (50) · Gaming (50) · Health (50) · Home life (50) · Layout (50) · Logistics (50) · Maps (50) · Media (50) · Money (50) · Music (50) · Nature (50) · Navigation (50) · Office (50) · People (50) · Safety (50) · Science (50) · Security (50) · Sports (50) · Time (50) · Transport (50) · Travel (50) · Weather (50)

Browse them all at [dafyn.markiandelacruz.com/icons](https://dafyn.markiandelacruz.com/icons).
