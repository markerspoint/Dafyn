"""Takes the design team's solid drawings as they are, from redesign/solid/<name>.svg.

Each file's paths become the icon's `solid` layer, used for the solid and colour styles instead of
drawing them from `body` and `cuts`. `solidBack` is the same shape with its holes filled, for the
second colour behind the cut-outs. Files may be named like the icon (feather.svg) or with the
team's prefix and suffix (jigg-feather-solid.svg).

    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/import_solid.py
"""

from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import mobile  # noqa: E402
from dafyn import ROOT, SOURCES  # noqa: E402

FOLDER = ROOT / "redesign" / "solid"
NS = "{http://www.w3.org/2000/svg}"


def icon_name(path: Path) -> str:
    return re.sub(r"(-solid|-fill(ed)?)$", "", re.sub(r"^jigg-", "", path.stem.lower()))


def elements(path: Path) -> list[str]:
    """The drawing's shapes, without colours: the icon's own group colours them."""
    out = []
    for node in ET.parse(path).getroot().iter():
        tag = node.tag.replace(NS, "")
        if tag not in ("path", "rect", "circle", "ellipse", "polygon"):
            continue
        keep = {k: v for k, v in node.attrib.items() if k in ("d", "x", "y", "width", "height", "rx", "ry", "cx", "cy", "r", "points", "fill-rule", "transform")}
        out.append(f"<{tag} " + " ".join(f"{k}='{v}'" for k, v in keep.items()) + "/>")
    return out


def back(shapes: list[str]) -> list[str]:
    """The drawing with its holes filled: only the outer contours."""
    shape = mobile.union([mobile.outline(e, True, False) for e in shapes])
    contours = list(shape.contours)
    outer = max(contours, key=lambda c: abs(c.area)).clockwise
    filled = mobile.union([c for c in contours if c.clockwise == outer])
    return [f"<path d='{mobile.svg_d(filled)}'/>"]


def main() -> int:
    files = {icon_name(p): p for p in sorted(FOLDER.glob("*.svg"))}
    found = set()
    for source in sorted(SOURCES.glob("*.json")):
        data = json.loads(source.read_text())
        changed = False
        for icon in data["icons"]:
            path = files.get(icon["name"])
            if not path:
                continue
            shapes = elements(path)
            icon["solid"] = shapes
            icon["solidBack"] = back(shapes)
            found.add(icon["name"])
            changed = True
        if changed:
            source.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    for name in sorted(set(files) - found):
        print(f"no icon named {name!r} ({files[name].name}); rename the file to an icon's name")
    print(f"{len(found)} solid drawings imported from {FOLDER.relative_to(ROOT)}/")
    return 1 if set(files) - found else 0


if __name__ == "__main__":
    raise SystemExit(main())
