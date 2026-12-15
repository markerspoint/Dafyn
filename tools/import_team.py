"""Takes the design team's drawings as they are, from redesign/solid/<name>.svg and
redesign/line/<name>.svg.

A solid file's paths become the icon's `solid` layer, used for the solid and colour styles instead
of drawing them from `body` and `cuts`; `solidBack` is the same shape with its holes filled, for the
second colour behind the cut-outs. A line file's paths become `teamLine`, drawn 1.5 wide for the
line and two-tone styles instead of `lines`; `teamLineBack` is its closed shapes filled, the
two-tone's soft fill. Files may be named like the icon (feather.svg) or with the team's prefix and
suffix (jigg-feather-solid.svg, jigg-bug-outline.svg). A tonal file (redesign/tonal/) becomes `tonal`,
used as it is, its opacities included.

    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/import_team.py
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
LINE_FOLDER = ROOT / "redesign" / "line"
TONAL_FOLDER = ROOT / "redesign" / "tonal"
NS = "{http://www.w3.org/2000/svg}"


def icon_name(path: Path) -> str:
    return re.sub(r"(-solid|-fill(ed)?|-outline|-line|-tonal)$", "", re.sub(r"^jigg-", "", path.stem.lower()))


def elements(path: Path) -> list[str]:
    """The drawing's shapes, without colours: the icon's own group colours them."""
    out = []
    for node in ET.parse(path).getroot().iter():
        tag = node.tag.replace(NS, "")
        if tag not in ("path", "rect", "circle", "ellipse", "polygon"):
            continue
        keep = {k: v for k, v in node.attrib.items() if k in ("d", "x", "y", "width", "height", "rx", "ry", "cx", "cy", "r", "points", "fill-rule", "transform", "stroke-width", "fill-opacity")}
        out.append(f"<{tag} " + " ".join(f"{k}='{v}'" for k, v in keep.items()) + "/>")
    return out


def closed(element: str) -> bool:
    node = ET.fromstring(element)
    return node.tag != "path" or node.get("d", "").rstrip()[-1:] in "Zz"


def back(shapes: list[str]) -> list[str]:
    """The drawing with its holes filled: only the outer contours of its closed shapes."""
    shape = mobile.union([mobile.outline(e, True, False) for e in shapes if closed(e)])
    contours = list(shape.contours)
    outer = max(contours, key=lambda c: abs(c.area)).clockwise
    filled = mobile.union([c for c in contours if c.clockwise == outer])
    return [f"<path d='{mobile.svg_d(filled)}'/>"]


def team_names(folder: Path) -> set[str]:
    return {icon_name(p) for p in folder.glob("*.svg")}


def main() -> int:
    missing = 0
    for folder, layer in ((FOLDER, "solid"), (LINE_FOLDER, "teamLine"), (TONAL_FOLDER, "tonal")):
        files = {icon_name(p): p for p in sorted(folder.glob("*.svg"))}
        found = set()
        for source in sorted(SOURCES.glob("*.json")):
            data = json.loads(source.read_text())
            changed = False
            for icon in data["icons"]:
                path = files.get(icon["name"])
                if not path:
                    continue
                shapes = elements(path)
                icon[layer] = shapes
                if layer != "tonal":  # a tonal drawing has its own light shape
                    icon[layer + "Back"] = back(shapes)
                found.add(icon["name"])
                changed = True
            if changed:
                source.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
        for name in sorted(set(files) - found):
            print(f"no icon named {name!r} ({files[name].name}); rename the file to an icon's name")
        missing += len(set(files) - found)
        print(f"{len(found)} {layer} drawings imported from {folder.relative_to(ROOT)}/")
    return 1 if missing else 0


if __name__ == "__main__":
    raise SystemExit(main())
