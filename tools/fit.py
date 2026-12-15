"""Gives every icon the same optical size, so icons line up in a row without hand tweaks.

The rule (measured on the line style, 2px line included, in a 24px frame):
  - a squarish, solid shape (a box, a phone, a calendar) is at most 17.5 across;
  - anything else is at most 19 on its long side;
  - and its middle sits in the middle of the frame.
Icons over the limit shrink (the line stays 2px); smaller icons, like close or an arrow, are
kept at their drawn size, since they are meant to be lighter.

    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/fit.py           # fix sources
    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/fit.py --check   # CI
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import mobile  # noqa: E402
import scale  # noqa: E402
from dafyn import SOURCES  # noqa: E402

SQUARE, LONG = 17.5, 19.0
TOLERANCE = 0.15  # rounding to 2 decimals moves edges a little


def ink(icon: dict) -> tuple[float, float, float, float]:
    return tuple(v / mobile.SCALE for v in mobile.flatten(icon)["line"][0].bounds)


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


def main() -> int:
    check = "--check" in sys.argv
    changed = 0
    for path in sorted(SOURCES.glob("*.json")):
        data = json.loads(path.read_text())
        for index, icon in enumerate(data["icons"]):
            new = fitted(icon)
            if new is None:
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
            data["icons"][index] = new
            changed += 1
        if not check:
            path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    print(f"{changed} icons {'out of size' if check else 'resized or centred'}")
    return 1 if check and changed else 0


if __name__ == "__main__":
    raise SystemExit(main())
