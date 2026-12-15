"""Shared pieces of the Dafyn tools: load the sources, check them, and draw the three styles."""

from __future__ import annotations

import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

import scale

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ROOT / "src" / "icons"
STYLES = ("line", "solid", "duo", "color", "tonal")
LAYERS = ("body", "lines", "cuts", "over", "overFill", "solid", "solidBack", "teamLine", "teamLineBack", "colorFeature", "tonal")
ALLOWED_TAGS = {"path", "rect", "circle", "ellipse", "line", "polyline", "polygon"}
ALLOWED_ATTRS = {
    "d", "x", "y", "width", "height", "rx", "ry", "cx", "cy", "r", "x1", "y1", "x2", "y2",
    "points", "fill", "stroke", "stroke-width", "transform", "fill-rule", "clip-rule", "fill-opacity",
}
NAME = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
# The line and two-tone styles draw 1.5 wide, the design team's line (STYLE.md). Sources are still
# drawn and measured with a 2px line; line_rules grows them to the team's size.
LINE_WIDTH = 1.5
LINE = f'fill="none" stroke="currentColor" stroke-width="{LINE_WIDTH:g}" stroke-linecap="round" stroke-linejoin="round"'
# Lines drawn on top of the solid (`over`) keep the 2px they were drawn for, or solidFit's width.
OVER = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
SOLID = 'fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
# The two-tone's soft fill: the icon's own colour at 18%, so it works on any colour and in dark mode.
DUO_OPACITY = ".18"
# The tonal style, like the design team's: the shape at 35% of the colour, its details (cut-outs,
# lines on top, the colour style's front pieces) at full strength. A shape with no details is full.
TONAL_OPACITY = ".35"
# The colour style, with depth like the design team's: each icon has a hue (its `hue` field) in a
# main and a light shade. An icon in pieces has its front piece (`colorFeature`, from
# tools/solidify.py) in the main shade and the rest in the light one; an icon in one piece is all
# main. Cut-out details show white.
DETAIL = "#ffffff"
PALETTE = {
    "red": ("#ef4444", "#fca5a5"),
    "orange": ("#f97316", "#fdba74"),
    "amber": ("#f59e0b", "#fcd34d"),
    "green": ("#22c55e", "#86efac"),
    "teal": ("#14b8a6", "#5eead4"),
    "sky": ("#0ea5e9", "#7dd3fc"),
    "blue": ("#3b82f6", "#93c5fd"),
    "violet": ("#8b5cf6", "#c4b5fd"),
    "pink": ("#ec4899", "#f9a8d4"),
}
# A first guess at a hue from what the icon shows; designers can change `hue` by hand.
MEANING = [
    ("red", "heart love fire flame danger error delete trash stop alarm lock record rose hospital emergency ban siren"),
    ("orange", "warning sun sunrise sunset food pizza burger box package shipping truck tool build construction puzzle"),
    ("amber", "star bulb idea lightbulb lightning bolt energy coin trophy award key bell notification crown medal"),
    ("green", "check success leaf plant tree nature eco money cash dollar wallet bank growth done recycle"),
    ("teal", "chat message megaphone speaker sound music headphones water wave pool sync refresh"),
    ("sky", "cloud weather rain wind sky plane flight air snow ice wifi bluetooth signal download upload"),
    ("blue", "user people team home house building office phone laptop computer file document folder settings gear info link"),
    ("violet", "magic wand game play video film camera photo image art palette brush smile emoji face"),
    ("pink", "gift party celebration cake baby flower beauty fashion shop bag cart"),
]


def guess_hue(icon: dict) -> str:
    words = set(re.split(r"[-\s]", icon["name"])) | {w for t in icon.get("tags", []) for w in re.split(r"[-\s]", t)}
    for hue, keys in MEANING:
        if words & set(keys.split()):
            return hue
    # No clue in the name: spread the rest evenly, always the same for the same name.
    return list(PALETTE)[sum(map(ord, icon["name"])) % len(PALETTE)]


# The second colour of two-colour icons; the icon's own colour when none is set.
SECONDARY = "var(--dafyn-secondary,currentColor)"


def load() -> list[tuple[str, list[dict]]]:
    """Every category file, in name order, as (category, icons)."""
    categories = []
    for path in sorted(SOURCES.glob("*.json")):
        data = json.loads(path.read_text())
        categories.append((path.stem, data["icons"]))
    return categories


def problems(icon: dict) -> list[str]:
    """What is wrong with one icon's source; empty when it is fine."""
    found = []
    name = icon.get("name", "")
    if not NAME.match(name):
        found.append(f"name {name!r} is not kebab-case")
    for layer in ("body", "lines"):
        if not icon.get(layer):
            found.append(f"{name}: '{layer}' is required")
    for layer in LAYERS:
        for element in icon.get(layer, []):
            try:
                node = ET.fromstring(element)
            except ET.ParseError as error:
                found.append(f"{name}.{layer}: not valid XML ({error}): {element[:60]}")
                continue
            if node.tag not in ALLOWED_TAGS:
                found.append(f"{name}.{layer}: <{node.tag}> is not allowed")
            for attribute, value in node.attrib.items():
                if attribute not in ALLOWED_ATTRS:
                    found.append(f"{name}.{layer}: attribute {attribute!r} is not allowed")
                if attribute == "transform" and not re.fullmatch(r"(\s*(rotate|translate)\([^)]*\)\s*)+", value):
                    found.append(f"{name}.{layer}: only rotate/translate transforms")
                if attribute in ("fill", "stroke") and value not in ("black", "currentColor", "none"):
                    found.append(f"{name}.{layer}: colour {value!r} is not allowed")
    if icon.get("hue") not in PALETTE:
        found.append(f"{name}: 'hue' must be one of {', '.join(PALETTE)}; run tools/fit.py")
    accent = icon.get("accent", [])
    if not isinstance(accent, list) or any(not isinstance(i, int) or not 0 <= i < len(icon.get("lines", [])) for i in accent):
        found.append(f"{name}: 'accent' must list indexes into 'lines'")
    if not isinstance(icon.get("tags", []), list):
        found.append(f"{name}: tags must be a list")
    return found


def with_width(element: str, width: float) -> str:
    element = re.sub(r"\s+stroke-width='[^']*'", "", element)
    return re.sub(r"\s*/>$", f" stroke-width='{width:g}'/>", element)


def solid_rules(icon: dict) -> tuple[dict, float]:
    """The icon as its solid is drawn by the design team's rules, from `solidFit` (written by
    tools/solidify.py): grown by `grow`, line cuts `gap` wide, details beside the shape `over`
    wide. With `whole`, the old solid is grown as one, gaps and all. Returns the icon and that
    whole-shape scale (1 when not used)."""
    fit = icon.get("solidFit")
    if not fit or icon.get("solid"):
        return icon, 1.0
    if fit.get("whole"):
        return icon, fit["grow"]
    out = scale.scale_icon(icon, fit["grow"]) if fit["grow"] != 1 else dict(icon)
    # Filled cuts are areas (a window) and wider cuts are clearance around a detail: those keep their size.
    thin = lambda e: ET.fromstring(e).get("fill") != "black" and float(ET.fromstring(e).get("stroke-width", 2)) <= 2
    out["cuts"] = [with_width(e, fit["gap"]) if thin(e) else e for e in out.get("cuts", [])]
    if fit.get("over"):
        out["over"] = [with_width(e, fit["over"]) for e in out.get("over", [])]
    return out, 1.0


def line_rules(icon: dict) -> dict:
    """The icon's `lines` and `body` (the two-tone's soft fill) as the line style draws them: the
    team's own drawing (`teamLine`) as it is, or the source grown by `lineGrow` (tools/solidify.py)."""
    if icon.get("teamLine"):
        return {**icon, "lines": icon["teamLine"], "body": icon["teamLineBack"], "accent": []}
    g = icon.get("lineGrow", 1)
    grow = (lambda e: scale.scale_element(e, g)) if g != 1 else (lambda e: e)
    # A part drawn at its own width keeps its weight next to the 2px line it was drawn with.
    thin = lambda e: with_width(e, float(ET.fromstring(e).get("stroke-width")) * LINE_WIDTH / 2) if "stroke-width=" in e else e
    return {**icon, "lines": [thin(grow(e)) for e in icon["lines"]], "body": [grow(e) for e in icon["body"]]}


def inner(icon: dict, style: str, mask_id: str, themable: bool = False) -> str:
    """The SVG markup inside <svg>, for one style. `mask_id` names the solid's cut mask.

    `themable` lets inline icons take a second colour from CSS: --dafyn-secondary (line details,
    solid cut-outs, the two-tone fill) and --dafyn-secondary-opacity (the two-tone fill only). Only for inline use; SVG files keep plain attributes, since an
    <img> cannot see CSS variables and some tools mis-draw them."""
    if style in ("solid", "color") and icon.get("solidFit") and not icon.get("solid"):
        drawn, whole = solid_rules(icon)
        out = inner({k: v for k, v in drawn.items() if k != "solidFit"}, style, mask_id, themable)
        if whole == 1:
            return out
        c = scale.fmt(12 * (1 - whole))
        return f'<g transform="matrix({scale.fmt(whole)} 0 0 {scale.fmt(whole)} {c} {c})">{out}</g>'
    if style in ("line", "duo"):
        icon = line_rules(icon)
    if style == "line":
        accent = icon.get("accent", []) if themable else []
        if not accent:
            return f"<g {LINE}>" + "".join(icon["lines"]) + "</g>"
        # Details take the second colour; with none set they draw exactly as before.
        outline = [e for i, e in enumerate(icon["lines"]) if i not in accent]
        details = [icon["lines"][i].replace("fill='currentColor'", f"style='fill:{SECONDARY}'") for i in accent]
        return (
            f"<g {LINE}>" + "".join(outline) + "</g>"
            + f'<g {LINE} style="stroke:{SECONDARY}">' + "".join(details) + "</g>"
        )
    if style == "duo":
        # The soft fill is painted without an outline: an outline would poke out past the line
        # drawing and read as a blurry halo, worst on thin glyphs like arrows and checks.
        theme = (
            f' style="fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,{DUO_OPACITY})"'
            if themable
            else ""
        )
        soft = (
            f'<g fill="currentColor" stroke="none" fill-opacity="{DUO_OPACITY}"{theme}>' + "".join(icon["body"]) + "</g>"
        )
        return soft + f"<g {LINE}>" + "".join(icon["lines"]) + "</g>"
    if style == "color":
        main, light = PALETTE[icon["hue"]]
        front = icon.get("colorFeature", [])
        solid = inner(icon, "solid", mask_id).replace("currentColor", light if front else main)
        if icon.get("solid"):
            under = icon["solidBack"]
        elif icon.get("cuts"):
            under = [e.replace(" fill='currentColor'", "") for e in icon["body"]]
        else:
            under = []
        out = (f'<g fill="{DETAIL}" stroke="none">' + "".join(under) + "</g>" if under else "") + solid
        return out + (f'<g fill="{main}" stroke="none">' + "".join(front) + "</g>" if front else "")
    if style == "tonal":
        return tonal(icon, mask_id)
    if style == "solid" and icon.get("solid"):
        # The design team's own drawing, used as it is: filled shapes, no extra line.
        out = '<g fill="currentColor" stroke="none">' + "".join(icon["solid"]) + "</g>"
        if themable:
            back = '<g stroke="none" style="fill:var(--dafyn-secondary,transparent)">' + "".join(icon["solidBack"]) + "</g>"
            out = back + out
        return out
    out = ""
    cuts = icon.get("cuts", [])
    if cuts:
        out += (
            f'<mask id="{mask_id}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">'
            '<rect width="24" height="24" fill="white"/>'
            '<g fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
            + "".join(cuts)
            + "</g></mask>"
            + f'<g mask="url(#{mask_id})">'
        )
    if cuts and themable:
        # Under the cut body: the cut-out details, painted the second colour, see-through by default.
        under = [e.replace(" fill='currentColor'", "") for e in icon["body"]]
        out = f'<g fill="none" stroke="none" style="fill:var(--dafyn-secondary,transparent)">' + "".join(under) + "</g>" + out
    out += f"<g {SOLID}>" + "".join(icon["body"]) + "</g>"
    if cuts:
        out += "</g>"
    if icon.get("overFill"):
        out += f"<g {SOLID}>" + "".join(icon["overFill"]) + "</g>"
    if icon.get("over"):
        out += f"<g {OVER}>" + "".join(icon["over"]) + "</g>"
    return out


def tonal(icon: dict, mask_id: str) -> str:
    front = icon.get("colorFeature", [])
    full = lambda elements: '<g fill="currentColor" stroke="none">' + "".join(elements) + "</g>"
    if icon.get("tonal"):
        return full(icon["tonal"])  # the team's drawing, its opacities as drawn
    if icon.get("solid"):
        if not front:
            return inner(icon, "solid", mask_id)
        return f'<g fill="currentColor" stroke="none" fill-opacity="{TONAL_OPACITY}">' + "".join(icon["solid"]) + "</g>" + full(front)
    # Details are cut-outs and front pieces. Lines and shapes outside the body (a bell's clapper,
    # a headphone band) belong to the shape: with no details, the icon is full, like the solid.
    if not (icon.get("cuts") or front):
        return inner(icon, "solid", mask_id)
    fit = icon.get("solidFit") or {}
    whole = fit["grow"] if fit.get("whole") else 1
    src = scale.scale_icon(icon, fit["grow"]) if fit and not fit.get("whole") and fit["grow"] != 1 else icon
    over = [with_width(e, fit["over"]) for e in src.get("over", [])] if fit.get("over") else src.get("over", [])
    # One group at 35%, so the fill, its 2px edge and the lines outside it do not darken where they overlap.
    out = (
        f'<g opacity="{TONAL_OPACITY}"><g {SOLID}>' + "".join(src["body"] + src.get("overFill", [])) + "</g>"
        + (f"<g {OVER}>" + "".join(over) + "</g>" if over else "") + "</g>"
    )
    cuts = [e.replace("'black'", "'currentColor'") for e in src.get("cuts", [])]
    if cuts:
        # Details drawn at the width they were cut, kept inside the shape.
        body = [e.replace(" fill='currentColor'", "") for e in src["body"]]
        out += (
            f'<mask id="{mask_id}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">'
            '<g fill="white" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
            + "".join(body) + "</g></mask>"
            + f'<g mask="url(#{mask_id})"><g {OVER}>' + "".join(cuts) + "</g></g>"
        )
    out += full(front) if front else ""
    if whole == 1:
        return out
    c = scale.fmt(12 * (1 - whole))
    return f'<g transform="matrix({scale.fmt(whole)} 0 0 {scale.fmt(whole)} {c} {c})">{out}</g>'


def svg(icon: dict, style: str, size: int = 24, mask_id: str | None = None, extra: str = "") -> str:
    mask = mask_id or f"dafyn-{icon['name']}-cut"
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 24 24"{extra}>'
        + inner(icon, style, mask)
        + "</svg>"
    )


def pascal(name: str) -> str:
    return "".join(part.capitalize() for part in name.split("-")) + "Icon"
