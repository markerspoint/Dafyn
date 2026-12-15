# Contributing to Dafyn

Thanks for helping. There are three ways in, from quickest to most hands-on.

## 1. Request an icon or report a problem

[Open an issue](https://github.com/markerspoint/Dafyn/issues/new). Say what the icon is for and,
if you can, which existing icon is closest. For a broken icon, name it and the style (`line`,
`solid` or `duo`), and add a screenshot.

Search the [icon browser](https://dafyn.markiandelacruz.com/icons) and the open issues first: it
may already exist under another name.

## 2. Draw an icon

Every icon is a few lines of JSON in `src/icons/<category>.json`, drawn on a 24×24 grid. Read
[STYLE.md](STYLE.md) first: it has the grid, the 2px line, the corner sizes, and how the three
styles are built from one drawing.

1. Fork the repository and make a branch.
2. Add your icon to the right category file. Give it a unique kebab-case `name` and 2–5 `tags`.
3. Preview it:

   ```sh
   python3 tools/sheet.py src/icons/<category>.json   # writes previews/<category>.png
   ```

   Look at it at both sizes. The line, solid and two-tone rows must show the same subject, and
   details must not blur together at 24px.

4. Build everything. This checks every icon and regenerates the packages:

   ```sh
   npm run fit                                                         # same optical size as the rest
   python3 tools/build.py                                              # web packages and SVGs
   uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/mobile.py  # Android and Flutter
   ```

5. Commit the source and the generated files together, and open a pull request with the preview
   image of your icon.

## 3. Improve the code or the docs

- `tools/`: the build scripts (Python, standard library only, except `mobile.py`).
- `react/`, `vue/`, `svelte/`, `web/`, `svg/`, `android/`, `flutter/`: **generated**. Change the
  templates in `tools/` instead, then rebuild.
- `website/`: the site and docs (React and Vite). Run it with `bun install && bun run dev` in that
  folder.

Keep changes small and focused; one icon or one fix per pull request is easiest to review.

## Ground rules

- By contributing you agree that your work is released under the project's
  [MIT License](LICENSE.md).
- Draw your own icons. Do not trace or copy icons from other sets.
- Be kind in issues and reviews.
