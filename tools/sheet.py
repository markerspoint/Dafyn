"""Draws a category's preview sheet: every icon in its three styles, large and at 24px.

    python3 tools/sheet.py src/icons/<category>.json   ->  previews/<category>.png
"""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from dafyn import ROOT, problems, svg  # noqa: E402

COLUMNS = 5
CELL_W, CELL_H = 290, 140
INK, MUTED = "#161a18", "#6b726e"


def sheet(category: str, icons: list[dict]) -> str:
    rows = (len(icons) + COLUMNS - 1) // COLUMNS
    width, height = COLUMNS * CELL_W + 24, rows * CELL_H + 64
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}">',
        f'<rect width="100%" height="100%" fill="#faf8f7"/>',
        f'<text x="16" y="34" font-family="sans-serif" font-size="20" font-weight="700" fill="{INK}">'
        f"{category} · {len(icons)} icons</text>",
    ]
    for index, icon in enumerate(icons):
        x = 16 + (index % COLUMNS) * CELL_W
        y = 56 + (index // COLUMNS) * CELL_H
        parts.append(f'<rect x="{x}" y="{y}" width="{CELL_W - 10}" height="{CELL_H - 10}" rx="12" fill="#ffffff"/>')
        parts.append(f'<text x="{x + 10}" y="{y + 18}" font-family="sans-serif" font-size="12" fill="{MUTED}">{icon["name"]}</text>')
        for column, style in enumerate(("line", "solid", "duo", "color", "tonal")):
            mask = f"m{index}{style}"
            big = svg(icon, style, 44, mask + "b", f' x="{x + 12 + column * 52}" y="{y + 28}" color="{INK}"')
            small = svg(icon, style, 24, mask + "s", f' x="{x + 226}" y="{y + 26 + column * 26}" color="{INK}"')
            parts.append(big.replace('xmlns="http://www.w3.org/2000/svg" ', ""))
            parts.append(small.replace('xmlns="http://www.w3.org/2000/svg" ', ""))
    parts.append("</svg>")
    return "".join(parts)


def main() -> int:
    source = Path(sys.argv[1])
    data = json.loads(source.read_text())
    icons = data["icons"]
    issues = [issue for icon in icons for issue in problems(icon)]
    names = [icon.get("name") for icon in icons]
    issues += [f"duplicate name {name!r}" for name in set(names) if names.count(name) > 1]
    for issue in issues:
        print("PROBLEM:", issue)
    out = ROOT / "previews"
    out.mkdir(exist_ok=True)
    svg_path = out / f"{source.stem}.svg"
    svg_path.write_text(sheet(source.stem, icons))
    png_path = out / f"{source.stem}.png"
    result = subprocess.run(["rsvg-convert", str(svg_path), "-o", str(png_path)], capture_output=True, text=True)
    svg_path.unlink()
    if result.returncode != 0:
        print("PROBLEM: the sheet did not render:", result.stderr.strip())
        return 1
    print(f"{len(icons)} icons, {len(issues)} problems -> {png_path}")
    return 1 if issues else 0


if __name__ == "__main__":
    raise SystemExit(main())
