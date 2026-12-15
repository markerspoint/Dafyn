"""Gives every icon the same optical size, and marks which line parts are details.

Size: icons line up in a row without hand tweaks.

The rule (measured on the line style, 2px line included, in a 24px frame):
  - a squarish, solid shape (a box, a phone, a calendar) is at most 17.5 across;
  - anything else is at most 19 on its long side;
  - and its middle sits in the middle of the frame.
Icons over the limit shrink (the line stays 2px); smaller icons, like close or an arrow, are
kept at their drawn size, since they are meant to be lighter.

Hue: the colour style's hue; a new icon gets a first guess from its name and tags.

Details: `accent` lists the line parts drawn inside the icon's shape (a door, a lens, receipt lines),
which take the second colour in two-colour icons. An icon with no clear outline has none.

    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/fit.py           # fix sources
    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/fit.py --check   # CI
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import mobile  # noqa: E402
import pathops  # noqa: E402
import scale  # noqa: E402
from dafyn import PALETTE, SOURCES, guess_hue  # noqa: E402

SQUARE, LONG = 17.5, 19.0
TOLERANCE = 0.15  # rounding to 2 decimals moves edges a little


def ink(icon: dict) -> tuple[float, float, float, float]:
    # The source drawing with the 2px line it is drawn with, not the line style's grown 1.5 one.
    line = mobile.union([mobile.outline(e, False, True) for e in icon["lines"]])
    return tuple(v / mobile.SCALE for v in line.bounds)


def limit(icon: dict, box: tuple[float, float, float, float]) -> float:
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    silhouette = mobile.union([mobile.outline(e, True, True) for e in icon["body"]])
    sx0, sy0, sx1, sy1 = silhouette.bounds
    solidness = abs(silhouette.area) / max((sx1 - sx0) * (sy1 - sy0), 1)
    squarish = max(w, h) / max(min(w, h), 0.01) < 1.15 and solidness > 0.86
    return SQUARE if squarish else LONG


def fitted(icon: dict) -> dict | None:
    """The icon resized and centred, or None when it already fits."""
    box = ink(icon)
    x0, y0, x1, y1 = box
    # The 2px line does not shrink, so scale the drawing inside it: (limit - 2) / (size - 2).
    s = min(1.0, (limit(icon, box) - 2) / (max(x1 - x0, y1 - y0) - 2))
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    dx, dy = 12 - (12 + s * (cx - 12)), 12 - (12 + s * (cy - 12))
    if s > 0.995 and abs(dx) < 0.25 and abs(dy) < 0.25:
        return None
    return scale.scale_icon(icon, s, round(dx, 2), round(dy, 2))


def accents(icon: dict) -> list[int]:
    """Indexes of the line parts that are details: inside the shape, not on its edge."""
    edge = mobile.union([mobile.outline(e, False, True) for e in icon["body"]])
    inside = mobile.union([mobile.outline(e, True, False) for e in icon["body"]])
    found = []
    for index, element in enumerate(icon["lines"]):
        ink = mobile.outline(element, False, True)
        area = abs(ink.area)
        if not area:
            continue
        on_edge = abs(mobile.op(ink, edge, pathops.PathOp.INTERSECTION).area) / area
        within = abs(mobile.op(ink, inside, pathops.PathOp.INTERSECTION).area) / area
        if on_edge < 0.15 and within > 0.8:
            found.append(index)
    # Every part a detail means there is no outline to set them against: keep one colour.
    return [] if len(found) == len(icon["lines"]) else found


def with_accents(icon: dict) -> dict:
    out = {k: v for k, v in icon.items() if k != "accent"}
    found = accents(icon)
    if found:
        out["accent"] = found
    # A hue chosen by hand stays; a new icon gets a first guess from its name and tags.
    if out.get("hue") not in PALETTE:
        out["hue"] = guess_hue(icon)
    return out


def main() -> int:
    check = "--check" in sys.argv
    changed = 0
    for path in sorted(SOURCES.glob("*.json")):
        data = json.loads(path.read_text())
        for index, icon in enumerate(data["icons"]):
            if check and with_accents(icon) != icon:
                print(f"{icon['name']}: 'accent' is out of date; run tools/fit.py")
                changed += 1
            new = fitted(icon)
            if new is None:
                if not check:
                    data["icons"][index] = with_accents(icon)
                continue
            if check:
                box = ink(icon)
                size = max(box[2] - box[0], box[3] - box[1])
                over = size - limit(icon, box)
                off = max(abs((box[0] + box[2]) / 2 - 12), abs((box[1] + box[3]) / 2 - 12))
                if over > TOLERANCE or off > 0.25 + TOLERANCE:
                    print(f"{icon['name']}: {size:.2f} across, {off:.2f} off centre; run tools/fit.py")
                    changed += 1
                continue
            data["icons"][index] = with_accents(new)
            changed += 1
        if not check:
            path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    print(f"{changed} icons {'out of size' if check else 'resized or centred'}")
    return 1 if check and changed else 0


if __name__ == "__main__":
    raise SystemExit(main())
