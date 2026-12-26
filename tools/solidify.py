"""Redraws every solid icon by the design team's rules (STYLE.md, "The solid style"), except the
ones the team drew themselves (redesign/solid/), which import_team.py brings in as they are.

From each icon's `body`, `cuts`, `over` and `overFill`:
  - a cut-out detail becomes a 1px gap between pieces, or 1.5 or its drawn width where 1px would
    lose it (a filled cut, like a window, and a wide clearance cut keep their size);
  - a detail drawn outside the shape (`over`, a handle) is 1.5 thick, unless it is the icon (an arrow);
  - a squarish shape fills the frame to 20 across, like the team's briefcase; other shapes keep the
    line style's size, like the team's feather and cube (19).
The line style: drawn 1.5 wide and grown to the team's size (19.75 on the long side), as
`lineGrow`; the team's own line drawings (redesign/line/) are used as they are.

The colour style: an icon's big pieces above its base are its front, `colorFeature`, in the main
shade over the rest in the light one, for the depth of the team's colour icons.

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
import import_team  # noqa: E402
import mobile  # noqa: E402
import pathops  # noqa: E402
from dafyn import LINE_WIDTH, SOURCES, solid_rules  # noqa: E402

GAP, DETAIL, SQUARE_SIZE = 1.0, 1.5, 20.0
# Tonal details stay this far (px) from a front piece, and pieces of them under CRUMB px² are dropped.
CLEAR, CRUMB = 1.25, 0.6
# The team's line drawings reach 19-20 on their long side with the 1.5 line (bug 19, receipt 19.8, earth 20).
LINE_SIZE = 19.75


GENERATED = ("solidFit", "lineGrow", "colorFeature", "tonalDetail")


def team_drawn() -> set[str]:
    return {import_team.icon_name(p) for p in import_team.FOLDER.glob("*.svg")}


def growth(icon: dict) -> float:
    box = fit.ink(icon)
    # The body's 2px stroke does not grow, so grow the drawing inside it (as fit.py does).
    return (SQUARE_SIZE - 2) / (fit.SQUARE - 2) if fit.limit(icon, box) == fit.SQUARE else 1.0


def line_grow(icon: dict) -> float:
    """How much the line drawing grows so that, drawn 1.5 wide, it is as big as the team's. Icons
    smaller than the size rule, like an arrow, grow by the same amount and stay lighter."""
    limit = fit.limit(icon, fit.ink(icon))
    return round((LINE_SIZE - LINE_WIDTH) / (limit - 2), 4)


def parts(path: pathops.Path) -> tuple[int, int]:
    """(pieces, holes). After simplify, holes wind the other way from pieces."""
    contours = list(path.contours)
    if not contours:
        return 0, 0
    outer = max(contours, key=lambda c: abs(c.area)).clockwise
    pieces = sum(c.clockwise == outer for c in contours)
    return pieces, len(contours) - pieces


def pieces(solid: pathops.Path, icon: dict) -> list[pathops.Path]:
    """The solid's pieces: its parts split by gaps; or, for a solid in one piece drawn from several
    shapes (a globe on a stand), those shapes, a smaller one in front of a bigger one."""
    contours = list(solid.contours)
    outer = max(contours, key=lambda c: abs(c.area)).clockwise
    split = []
    for c in contours:
        if c.clockwise == outer:
            c = pathops.Path(c)
            c.simplify(fix_winding=True)
            split.append(mobile.op(c, solid, pathops.PathOp.INTERSECTION))
    if len(big(split)) > 1 or icon.get("solid") or len(icon["body"]) < 2:
        return split
    src, whole = solid_rules(icon)
    shapes = [mobile.outline(e, True, True) for e in src["body"]]
    shapes = [mobile.grow(r, whole) for r in shapes] if whole != 1 else shapes
    out, taken = [], pathops.Path()
    for shape in sorted(shapes, key=lambda r: abs(r.area)):
        out.append(mobile.op(mobile.op(shape, solid, pathops.PathOp.INTERSECTION), taken, pathops.PathOp.DIFFERENCE))
        taken = mobile.union([taken, shape])
    return out


def big(parts_: list[pathops.Path]) -> list[pathops.Path]:
    total = sum(abs(p.area) for p in parts_)
    return [p for p in parts_ if abs(p.area) >= 0.15 * total]


def color_feature(icon: dict) -> list[str]:
    """The colour style's front: every big piece but the base, in the main shade over the rest in
    the light one, as in the team's colour icons (the sails over the hull, the lid over the case, a
    bear's ears over its face). The base is the lowest big piece, with any level with it (a row of
    wheels), so pairs stay paired. Empty for an icon in one piece, or all of whose pieces are level.
    Stored before any whole-shape growth, which the build adds."""
    solid = mobile.flatten(icon)["solid"][0]
    middle = lambda p: (p.bounds[1] + p.bounds[3]) / 2 / mobile.SCALE
    found = big(pieces(solid, icon))
    if len(found) < 2:
        return []
    low = max(middle(p) for p in found)
    front = [p for p in found if low - middle(p) > 1.0]
    if not front:
        return []
    top = mobile.union(front)
    _, whole = solid_rules(icon)
    if whole != 1:
        top = mobile.grow(top, 1 / whole)
    # 1 decimal is plenty: the piece is drawn over the same solid, and its edges sit in 1px gaps.
    return [f"<path d='{mobile.svg_d(top, 1)}'/>"]


def filled(path: pathops.Path) -> pathops.Path:
    """The path with its holes filled."""
    contours = list(path.contours)
    outer = max(contours, key=lambda c: abs(c.area)).clockwise
    return mobile.union([c for c in contours if c.clockwise == outer])


def tonal_detail(icon: dict) -> list[str]:
    """The tonal style's cut-out details, painted full on the light shape. A detail inside a front
    piece is left out, so it shows light on the dark piece instead of melting into it, and so is
    the gap around a front piece. Stored before any whole-shape growth, like `colorFeature`."""
    if icon.get("solid"):
        body = mobile.union([mobile.outline(e, True, False) for e in icon["solidBack"]])
        cuts = mobile.op(body, mobile.union([mobile.outline(e, True, False) for e in icon["solid"]]), pathops.PathOp.DIFFERENCE)
    elif icon.get("cuts"):
        src, _, _ = mobile.tonal_base(icon)
        body = mobile.union([mobile.outline(e, True, True) for e in src["body"]])
        cuts = mobile.op(mobile.union([mobile.outline(e, False, True) for e in src["cuts"]]), body, pathops.PathOp.INTERSECTION)
    else:
        return []
    if icon.get("colorFeature"):
        front = filled(mobile.union([mobile.outline(e, True, False) for e in icon["colorFeature"]]))
        edge = pathops.Path(front)
        edge.stroke(2 * CLEAR * mobile.SCALE, **mobile.ROUND)
        edge.convertConicsToQuads(1)
        edge.simplify(fix_winding=True)
        cuts = mobile.op(cuts, mobile.union([front, edge]), pathops.PathOp.DIFFERENCE)
    kept = mobile.union([c for c in split_parts(cuts) if abs(c.area) >= CRUMB * mobile.SCALE ** 2])
    return [f"<path d='{mobile.svg_d(kept)}'/>"] if list(kept.contours) else []


def split_parts(path: pathops.Path) -> list[pathops.Path]:
    """The path's separate pieces, each with its holes."""
    contours = list(path.contours)
    if not contours:
        return []
    outer = max(contours, key=lambda c: abs(c.area)).clockwise
    out = []
    for c in contours:
        if c.clockwise == outer:
            c = pathops.Path(c)
            c.simplify(fix_winding=True)
            out.append(mobile.op(c, path, pathops.PathOp.INTERSECTION))
    return out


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
    team_line = import_team.team_names(import_team.LINE_FOLDER)
    stale = 0
    for path in sorted(SOURCES.glob("*.json")):
        data = json.loads(path.read_text())
        for icon in data["icons"]:
            want = {} if icon["name"] in team else {"solidFit": choose(icon)}
            if icon["name"] not in team_line:
                want["lineGrow"] = line_grow(icon)
            front = color_feature({**icon, **want})
            if front:
                want["colorFeature"] = front
            plain = {k: v for k, v in icon.items() if k not in ("solidFit", "colorFeature", "tonalDetail")}
            detail = tonal_detail({**plain, **want})
            if detail:
                want["tonalDetail"] = detail
            have = {k: icon[k] for k in GENERATED if k in icon}
            if have == want and ("solid" in icon) == (icon["name"] in team):
                continue
            stale += 1
            if check:
                print(f"{icon['name']}: {", ".join(GENERATED)} out of date; run tools/solidify.py")
                continue
            for k in GENERATED:
                icon.pop(k, None)
            if icon["name"] not in team:
                icon.pop("solid", None)
                icon.pop("solidBack", None)
            icon.update(want)
        if not check:
            path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    print(f"{stale} icons {'out of date' if check else 'redrawn'} ({len(team)} solids and {len(team_line)} lines drawn by the team)")
    return 1 if check and stale else 0


if __name__ == "__main__":
    raise SystemExit(main())
