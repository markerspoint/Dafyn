"""Redraws every solid icon by the design team's rules (STYLE.md, "The solid style"), except the
ones the team drew themselves (redesign/solid/), which import_solid.py brings in as they are.

From each icon's `body`, `cuts`, `over` and `overFill`:
  - a cut-out detail becomes a 1px gap between pieces, or 1.5 or its drawn width where 1px would
    lose it (a filled cut, like a window, and a wide clearance cut keep their size);
  - a detail drawn outside the shape (`over`, a handle) is 1.5 thick, unless it is the icon (an arrow);
  - a squarish shape fills the frame to 20 across, like the team's briefcase; other shapes keep the
    line style's size, like the team's feather and cube (19).
The result is the icon's `solidFit`: how much it grows and how wide its gaps and details are. The
build draws the solid from that (tools/dafyn.py, solid_rules), so the sources stay short.

    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/solidify.py           # write
    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/solidify.py --check   # CI
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fit  # noqa: E402
import import_solid  # noqa: E402
import mobile  # noqa: E402
import pathops  # noqa: E402
from dafyn import SOURCES  # noqa: E402

GAP, DETAIL, SQUARE_SIZE = 1.0, 1.5, 20.0


def team_drawn() -> set[str]:
    return {import_solid.icon_name(p) for p in import_solid.FOLDER.glob("*.svg")}


def growth(icon: dict) -> float:
    box = fit.ink(icon)
    # The body's 2px stroke does not grow, so grow the drawing inside it (as fit.py does).
    return (SQUARE_SIZE - 2) / (fit.SQUARE - 2) if fit.limit(icon, box) == fit.SQUARE else 1.0


def parts(path: pathops.Path) -> tuple[int, int]:
    """(pieces, holes). After simplify, holes wind the other way from pieces."""
    contours = list(path.contours)
    if not contours:
        return 0, 0
    outer = max(contours, key=lambda c: abs(c.area)).clockwise
    pieces = sum(c.clockwise == outer for c in contours)
    return pieces, len(contours) - pieces


def solid(icon: dict, fit_: dict | None) -> pathops.Path:
    plain = {k: v for k, v in icon.items() if k not in ("solidFit", "solid", "solidBack")}
    return mobile.flatten({**plain, "solidFit": fit_} if fit_ else plain)["solid"][0]


def choose(icon: dict) -> dict:
    s = growth(icon)
    old = solid(icon, None)
    want = parts(old)
    body = mobile.union([mobile.outline(e, True, True) for e in icon["body"]])
    over = mobile.union([mobile.outline(e, False, True) for e in icon.get("over", [])])
    # A detail beside the shape (a handle) is 1.5; when the lines are the icon (an arrow), they stay 2.
    thin = DETAIL if icon.get("over") and abs(over.area) < abs(body.area) else None
    # 1px gaps, unless that loses a detail (a cut that no longer reaches the edge, a gap a
    # detail covers): then 1.5, then the old solid grown as one, which keeps every detail.
    for gap in (GAP, DETAIL):
        candidate = {"grow": round(s, 4), "gap": gap, **({"over": thin} if thin else {})}
        if parts(solid(icon, candidate)) == want:
            return candidate
    x0, y0, x1, y1 = old.bounds
    size = max(x1 - x0, y1 - y0) / mobile.SCALE
    # Grown as one, the 2px edge grows too: grow a little less, to the size the drawing would reach.
    return {"grow": round(((size - 2) * s + 2) / size, 4), "whole": True}


def main() -> int:
    check = "--check" in sys.argv
    team = team_drawn()
    stale = 0
    for path in sorted(SOURCES.glob("*.json")):
        data = json.loads(path.read_text())
        for icon in data["icons"]:
            if icon["name"] in team:
                continue
            fit_ = choose(icon)
            if icon.get("solidFit") == fit_ and "solid" not in icon:
                continue
            stale += 1
            if check:
                print(f"{icon['name']}: solidFit is out of date; run tools/solidify.py")
                continue
            icon.pop("solid", None)
            icon.pop("solidBack", None)
            icon["solidFit"] = fit_
        if not check:
            path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    print(f"{stale} solids {'out of date' if check else 'redrawn'} ({len(team)} drawn by the team)")
    return 1 if check and stale else 0


if __name__ == "__main__":
    raise SystemExit(main())
