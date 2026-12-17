# Contributing to Dafyn

Thanks for helping. Pick the path that fits what you want to do:

| You want to… | Go to |
| --- | --- |
| Ask for a new icon, or report a broken one | [1. Open an issue](#1-request-an-icon-or-report-a-problem) (no code needed) |
| Draw a new icon or fix an existing drawing | [2. Draw an icon](#2-draw-an-icon) |
| Fix the build scripts, packages, website or docs | [3. Improve the code or the docs](#3-improve-the-code-or-the-docs) |

## 1. Request an icon or report a problem

First search the [icon browser](https://dafyn.markiandelacruz.com/icons) and the
[open issues](https://github.com/markerspoint/Dafyn/issues): the icon may already exist under
another name.

Then [open an issue](https://github.com/markerspoint/Dafyn/issues/new/choose) and pick a template:

- **Icon request**: say what the icon is for and, if you can, which existing icon is closest.
- **Bug**: name the icon and the style (`line`, `solid`, `duo`, `color` or `tonal`), say where you
  use it (React, Vue, Android…), and add a screenshot.

## 2. Draw an icon

### Before you start

You need:

- **Python 3.12** (the version CI uses)
- **[uv](https://docs.astral.sh/uv/)**: runs the scripts that need extra Python packages
- **Node.js** (for `npm run`) and **[Bun](https://bun.sh)** (for the website)
- **rsvg-convert**, for the preview images (`librsvg2-bin` on Debian/Ubuntu, `librsvg` on
  Homebrew)

Read [STYLE.md](STYLE.md). It has the 24×24 grid, the line width, the corner sizes, the size limits,
and how all five styles are built from one drawing. Pull requests that break these rules will be
sent back.

### Step 1: Fork and branch

```sh
git clone https://github.com/<you>/Dafyn.git
cd Dafyn
git checkout -b icon/<icon-name>
```

### Step 2: Add the icon

Icons live in `src/icons/<category>.json`, one file per category (`animals.json`, `money.json`…).
Add your icon to the end of the `icons` list in the right file. You only write these fields. Here
is the existing `bookmark` icon as an example:

```json
{
  "name": "bookmark",
  "tags": ["save", "saved", "favorite"],
  "lines": ["<path d='M5.72 6.89A3.38 3.38 0 0 1 9.1 3.5h5.8a3.38 3.38 0 0 1 3.38 3.38v12.66c0 0.82 -0.97 1.26 -1.59 0.72L12 17.27l-4.69 3c-0.63 0.53 -1.59 0.1 -1.59 -0.72z'/>"],
  "body": ["<path d='M5.72 6.89A3.38 3.38 0 0 1 9.1 3.5h5.8a3.38 3.38 0 0 1 3.38 3.38v12.66c0 0.82 -0.97 1.26 -1.59 0.72L12 17.27l-4.69 3c-0.63 0.53 -1.59 0.1 -1.59 -0.72z'/>"]
}
```

| Field | What it is |
| --- | --- |
| `name` | Unique, lowercase kebab-case (`paper-plane`, not `PaperPlane`). Becomes the file and component name. |
| `tags` | 2–5 search words people might type to find it. |
| `lines` | The outline drawing: SVG elements drawn with a 2px stroke. Gives the `line`, `duo` and `tonal` styles. |
| `body` | The same subject as filled shapes. Gives the `solid` style. For a simple shape it can be the same path as `lines`. |

Rules for the SVG elements: use only basic shapes and paths. Colours may only be `black`,
`currentColor` or `none`, and transforms only `rotate` or `translate`. The build tells you if
something isn't allowed.

Leave out `hue`, `accent`, `lineGrow` and `solidFit`. The scripts in step 3 fill them in.

### Step 3: Fit, build and check

Run these from the repository root, in this order:

```sh
npm run fit            # sizes and centres the icon; sets its colour (hue) and details (accent)
npm run solidify       # works out the solid and line sizes (solidFit, lineGrow)
npm run build          # checks every icon, writes svg/, react/, vue/, svelte/, web/
npm run build:mobile   # writes android/ and flutter/
npm run check:solid    # checks the solid style renders correctly
```

If a command prints an error, fix your icon and run the steps again from the top.

### Step 4: Look at it

```sh
python3 tools/sheet.py src/icons/<category>.json   # writes previews/<category>.png
```

Open the image and find your icon. Check that:

- the `line`, `solid` and two-tone versions all show the same subject;
- details don't blur together at the small 24px size;
- it looks the same size as the icons around it.

### Step 5: Open a pull request

Commit your source change **and** the generated files from step 3 together. CI rebuilds everything
and fails if the generated files don't match.

```sh
git add -A
git commit -m "Icon: <icon-name>"
git push -u origin icon/<icon-name>
```

Open a pull request, fill in the checklist, and attach your icon from the preview image.

## 3. Improve the code or the docs

Where things live:

| Folder | What it is | Edit it? |
| --- | --- | --- |
| `src/icons/` | Icon sources (JSON) | Yes |
| `tools/` | Build scripts and templates (Python) | Yes |
| `website/` | The site and docs (React and Vite) | Yes |
| `react/`, `vue/`, `svelte/`, `web/`, `svg/`, `android/`, `flutter/` | **Generated** packages | **No**: change the templates in `tools/`, then rebuild |

The build scripts use only the Python standard library, except the ones run through `uv`
(see `package.json`).

To run the website:

```sh
cd website
bun install
bun run dev
```

Before you open a pull request, run the same commands as in [step 3](#step-3-fit-build-and-check)
so the generated files are up to date.

## Ground rules

- **One icon or one fix per pull request.** Small pull requests get reviewed faster.
- **Draw your own icons.** Do not trace or copy icons from other sets, even free ones.
- By contributing you agree that your work is released under the project's
  [MIT License](LICENSE.md).
- Be kind in issues and reviews. See the [Code of Conduct](CODE_OF_CONDUCT.md).
