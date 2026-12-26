"""Checks every icon, then builds the set:

    svg/line/<name>.svg, svg/solid/<name>.svg, svg/duo/<name>.svg
    react/<Name>Icon.js (+ .d.ts), react/index.js, react/index.d.ts
    icons.json (names, categories and tags), previews/<category>.png

    python3 tools/build.py
"""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from dafyn import ROOT, STYLES, inner, load, pascal, problems, svg  # noqa: E402
import frameworks  # noqa: E402

CREATE = """import { createElement, useId } from 'react';

const escape = (text) =>
    String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Makes a Dafyn icon component from its three drawings. `variant` picks the style:
 * 'line' (default), 'solid', 'duo', 'color' or 'tonal'. All but 'color' take the text colour (currentColor).
 */
export default function createIcon(displayName, drawings) {
    function Icon({ variant = 'line', size = 24, title, ...props }) {
        // Each icon on the page gets its own mask name, so solid icons never share cut-outs.
        const id = 'dafyn' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
        const markup = (title ? '<title>' + escape(title) + '</title>' : '') +
            (drawings[variant] ?? drawings.line).split('MASK').join(id);

        return createElement('svg', {
            xmlns: 'http://www.w3.org/2000/svg',
            width: size,
            height: size,
            viewBox: '0 0 24 24',
            role: title ? 'img' : undefined,
            'aria-hidden': title ? undefined : true,
            focusable: 'false',
            ...props,
            dangerouslySetInnerHTML: { __html: markup },
        });
    }
    Icon.displayName = displayName;

    return Icon;
}
"""

TYPES = """import type { SVGProps } from 'react';

export type DafynVariant = 'line' | 'solid' | 'duo' | 'color' | 'tonal';

export type DafynIconProps = Omit<SVGProps<SVGSVGElement>, 'dangerouslySetInnerHTML'> & {
    /** 'line' (default), 'solid', 'duo' (two-tone), 'color' (full colour) or 'tonal' (soft, one colour). */
    variant?: DafynVariant;
    /** Width and height in pixels; 24 by default. */
    size?: number | string;
    /** A name read by screen readers; without it the icon is hidden from them. */
    title?: string;
};

export type DafynIcon = ((props: DafynIconProps) => JSX.Element) & { displayName: string };
"""


def main() -> int:
    categories = load()
    issues: list[str] = []
    seen: dict[str, str] = {}
    for category, icons in categories:
        for icon in icons:
            issues += problems(icon)
            name = icon.get("name", "")
            if name in seen:
                issues.append(f"{name!r} is in both {seen[name]} and {category}")
            seen[name] = category
    if issues:
        for issue in issues:
            print("PROBLEM:", issue)
        print(f"{len(issues)} problems; nothing built.")
        return 1

    for folder in ("svg", "react"):
        shutil.rmtree(ROOT / folder, ignore_errors=True)
    for style in STYLES:
        (ROOT / "svg" / style).mkdir(parents=True)
    react = ROOT / "react"
    react.mkdir()
    (react / "create-icon.js").write_text(CREATE)
    (react / "types.d.ts").write_text(TYPES)

    index_js, index_dts, manifest = [], ["export type { DafynIcon, DafynIconProps, DafynVariant } from './types';"], []
    framework_icons: list[tuple[str, str, dict[str, str]]] = []
    total = 0
    for category, icons in categories:
        for icon in icons:
            name = icon["name"]
            for style in STYLES:
                (ROOT / "svg" / style / f"{name}.svg").write_text(svg(icon, style) + "\n")
                total += 1
            component = pascal(name)
            drawings = {style: inner(icon, style, "MASK", themable=True) for style in STYLES}
            framework_icons.append((name, component, drawings))
            (react / f"{component}.js").write_text(
                "import createIcon from './create-icon.js';\n\n"
                f"export default createIcon('{component}', {json.dumps(drawings)});\n"
            )
            (react / f"{component}.d.ts").write_text(
                "import type { DafynIcon } from './types';\n\n"
                f"declare const {component}: DafynIcon;\nexport default {component};\n"
            )
            index_js.append(f"export {{ default as {component} }} from './{component}.js';")
            index_dts.append(f"export {{ default as {component} }} from './{component}';")
            manifest.append({"name": name, "component": component, "category": category, "tags": icon.get("tags", [])})
    (react / "index.js").write_text("\n".join(index_js) + "\n")
    (react / "index.d.ts").write_text("\n".join(index_dts) + "\n")
    (ROOT / "icons.json").write_text(json.dumps(manifest, indent=2) + "\n")
    frameworks.build(ROOT, framework_icons)

    # Every sheet renders, which also proves every SVG parses.
    for category, _ in categories:
        result = subprocess.run(
            [sys.executable, str(ROOT / "tools" / "sheet.py"), str(ROOT / "src" / "icons" / f"{category}.json")],
            capture_output=True,
            text=True,
        )
        if result.returncode != 0:
            print(result.stdout, result.stderr)
            return 1

    write_readme(categories, len(manifest), total)
    subprocess.run([sys.executable, str(ROOT / "tools" / "build_site.py")], check=True)
    print(f"{len(manifest)} icons in {len(categories)} categories, {total} SVG files.")
    return 0


def write_readme(categories: list[tuple[str, list[dict]]], icons: int, files: int) -> None:
    # A plain list, no preview images: the website is where people browse the icons.
    sections = " · ".join(f"{category.replace('-', ' ').capitalize()} ({len(items)})" for category, items in categories)
    (ROOT / "README.md").write_text(f"""# Dafyn

{icons:,} hand-drawn icons, each in five styles: **{files:,} icons** in all.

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
[Multicolor](https://dafynicons.cv/docs/multicolor).

### React (and Preact through `preact/compat`)

```tsx
import {{ HardHatIcon }} from 'dafyn';

<HardHatIcon />
<HardHatIcon variant="solid" size={{32}} className="text-emerald-700" />
```

### Vue 3

```vue
<script setup>
import {{ HardHatIcon }} from 'dafyn/vue';
</script>

<HardHatIcon variant="solid" />
```

### Svelte 4 and 5

```svelte
<script>
  import {{ HardHatIcon }} from 'dafyn/svelte';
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

Need the markup itself? `toSvg(drawings, {{ variant, size, title }})` from `dafyn/web`.

### Plain SVG

Every icon is also a file: `svg/line/<name>.svg`, `svg/solid/<name>.svg`, `svg/duo/<name>.svg`.
`icons.json` lists every name with its category and search tags.

Each icon is its own module in every framework, so a page only downloads the icons it uses.

## Android (Kotlin, Jetpack Compose and Views)

Every icon is a vector drawable. Add JitPack to `settings.gradle.kts`, then the library:

```kotlin
dependencyResolutionManagement {{
    repositories {{ google(); mavenCentral(); maven("https://jitpack.io") }}
}}

dependencies {{
    implementation("com.github.markerspoint:Dafyn:v0.4.0")
}}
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

Browse, search and copy every icon at **[dafynicons.cv](https://dafynicons.cv)**.

## License

Open source under the [MIT License](LICENSE.md): use, change and share it, personal or commercial.
Keep the copyright notice. Forks must use their own name; "Dafyn" stays with the original project
([TRADEMARKS.md](TRADEMARKS.md)).

### Credit

Not required, but it helps the project. Put this in your app's credits, about page or README:

```
Icons by Dafyn (https://dafynicons.cv), MIT License
```

## The set

{sections}

Browse them all at [dafynicons.cv/icons](https://dafynicons.cv/icons).
""")


if __name__ == "__main__":
    raise SystemExit(main())
