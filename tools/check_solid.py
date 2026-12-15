"""Checks the solid style's shapes, as vectors. A second opinion on solidify.py and the team's
drawings, not built on solidify's code: it compares each solid with the one the old rules build
from the same source.

  - line:    the line style inside the frame, at most 20 across, centred;
  - frame:   inside the frame, at most 20 across, centred (the team's own drawings may sit off centre);
  - details: as many pieces and holes as the old solid, so no detail was lost or merged by the
             1px gaps (a cut that no longer reaches the edge, a gap that closed);
  - slivers: no crumb left over by the boolean maths;
  - shape:   the filled outline is the old one grown by solidify's factor, so nothing is missing.

The raster side (does a gap still show at 24px?) is check_render.py.

    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/check_solid.py [--baseline]
"""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import import_team  # noqa: E402
import mobile  # noqa: E402
import solidify  # noqa: E402
from dafyn import load  # noqa: E402

AREA = mobile.SCALE ** 2
KNOWN = Path(__file__).resolve().parent / "known" / "check_solid.txt"
SLIVER = 0.25  # px²: smaller than a quarter pixel is never drawn on purpose


def parts(path) -> tuple[int, int, list[float]]:
    """(pieces, holes, contour areas). After simplify, holes wind the other way from pieces."""
    contours = list(path.contours)
    if not contours:
        return 0, 0, []
    outer = max(contours, key=lambda c: abs(c.area)).clockwise
    pieces = sum(c.clockwise == outer for c in contours)
    return pieces, len(contours) - pieces, [abs(c.area) / AREA for c in contours]


def problems(icon: dict, team: set[str]) -> list[str]:
    out = []
    solid = mobile.flatten(icon)["solid"][0]
    x0, y0, x1, y1 = (v / mobile.SCALE for v in solid.bounds)
    if x0 < 1.4 or y0 < 1.4 or x1 > 22.6 or y1 > 22.6:
        out.append(f"outside the frame ({x0:.2f},{y0:.2f})-({x1:.2f},{y1:.2f})")
    if max(x1 - x0, y1 - y0) > 20.25:
        out.append(f"{max(x1 - x0, y1 - y0):.2f} across, over 20")
    lx0, ly0, lx1, ly1 = (v / mobile.SCALE for v in mobile.flatten(icon)["line"][0].bounds)
    # 19.75 plus a little rounding at diagonal round ends.
    if max(lx1 - lx0, ly1 - ly0) > 20.35 or min(lx0, ly0) < 1.4 or max(lx1, ly1) > 22.6:
        out.append(f"line is {max(lx1 - lx0, ly1 - ly0):.2f} across ({lx0:.2f},{ly0:.2f})-({lx1:.2f},{ly1:.2f}), over 20 or outside the frame")
    if not icon.get("teamLine") and max(abs((lx0 + lx1) / 2 - 12), abs((ly0 + ly1) / 2 - 12)) > 0.4:
        out.append("line is off centre")
    if icon["name"] in team:
        return out
    off = max(abs((x0 + x1) / 2 - 12), abs((y0 + y1) / 2 - 12))
    if off > 0.4:  # as tools/fit.py allows the line style
        out.append(f"{off:.2f} off centre")
    old = mobile.flatten({k: v for k, v in icon.items() if k != "solidFit"})["solid"][0]
    (p, h, areas), (op, oh, _) = parts(solid), parts(old)
    if (p, h) != (op, oh):
        out.append(f"{p} pieces and {h} holes, the old solid had {op} and {oh}")
    crumbs = [a for a in areas if a < SLIVER]
    if crumbs:
        out.append(f"{len(crumbs)} sliver(s) under {SLIVER} px²")
    s = solidify.growth(icon)
    filled = lambda path: mobile.union([mobile.outline(e, True, False) for e in import_team.back([f"<path d='{mobile.svg_d(path)}'/>"])])
    back, old_back = filled(solid), filled(old)
    ratio = abs(back.area) / max(abs(old_back.area) * s * s, 1)
    # Thinner details (1.5) and the 2px edge that does not grow move the area a little.
    if not 0.85 <= ratio <= 1.15:
        out.append(f"filled outline is {ratio:.2f}x the old one grown {s:.2f}x")
    return out


def known(path: Path, found: set[str]) -> set[str]:
    """Icons in `found` that are not in the known list. `--baseline` rewrites the list: for problems
    that were there already, or that were looked at and are fine, so CI fails only on new ones."""
    if "--baseline" in sys.argv:
        path.write_text("".join(f"{name}\n" for name in sorted(found)))
        return set()
    return found - set(path.read_text().split()) if path.exists() else found


def main() -> int:
    team = solidify.team_drawn()
    found = {}
    for _, icons in load():
        for icon in icons:
            for problem in problems(icon, team):
                found.setdefault(icon["name"], []).append(problem)
    new = known(KNOWN, set(found))
    for name in sorted(new):
        for problem in found[name]:
            print(f"{name}: {problem}")
    print(f"{len(new)} icons with new solid problems ({len(found) - len(new)} known, in {KNOWN.name})")
    return 1 if new else 0


if __name__ == "__main__":
    raise SystemExit(main())
