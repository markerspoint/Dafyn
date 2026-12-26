"""Builds the mobile packages from the icon sources:

    android/  an Android library of vector drawables (Views and Jetpack Compose)
    flutter/  a Flutter package: three icon fonts and a DafynIcon widget

Android vector drawables and Flutter have no SVG masks, so every style is first flattened to plain
filled outlines: strokes become shapes and the solid style's cut-outs are subtracted for real.

    uv run --with skia-pathops==0.9.2 --with fonttools==4.69.1 python tools/mobile.py
"""

from __future__ import annotations

import re
import shutil
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import pathops
from fontTools.fontBuilder import FontBuilder
from fontTools.misc.transform import Transform
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import scale  # noqa: E402
from dafyn import color_front, DETAIL, DUO_OPACITY, LINE_WIDTH, TONAL_OPACITY, with_width, PALETTE, ROOT, line_rules, load, pascal, solid_rules  # noqa: E402

SCALE = 100  # stroke at 100x: Skia's curve accuracy is relative to the coordinate size
ROUND = dict(cap=pathops.LineCap.ROUND_CAP, join=pathops.LineJoin.ROUND_JOIN, miter_limit=4)


# ---------- SVG element -> outline ----------

def shape_d(node: ET.Element) -> str:
    """Any allowed element as path data."""
    a = {k: float(v) for k, v in node.attrib.items() if re.fullmatch(r"-?[\d.]+", v)}
    tag = node.tag
    if tag == "path":
        return node.attrib["d"]
    if tag in ("circle", "ellipse"):
        cx, cy = a.get("cx", 0), a.get("cy", 0)
        rx = a.get("r", a.get("rx", 0))
        ry = a.get("r", a.get("ry", rx))
        return f"M{cx - rx} {cy}a{rx} {ry} 0 1 0 {2 * rx} 0a{rx} {ry} 0 1 0 {-2 * rx} 0z"
    if tag == "rect":
        x, y, w, h = a.get("x", 0), a.get("y", 0), a["width"], a["height"]
        rx = a.get("rx", a.get("ry", 0))
        ry = a.get("ry", rx)
        rx, ry = min(rx, w / 2), min(ry, h / 2)
        if not rx or not ry:
            return f"M{x} {y}h{w}v{h}h{-w}z"
        return (f"M{x + rx} {y}h{w - 2 * rx}a{rx} {ry} 0 0 1 {rx} {ry}v{h - 2 * ry}a{rx} {ry} 0 0 1 {-rx} {ry}"
                f"h{-(w - 2 * rx)}a{rx} {ry} 0 0 1 {-rx} {-ry}v{-(h - 2 * ry)}a{rx} {ry} 0 0 1 {rx} {-ry}z")
    if tag == "line":
        return f"M{a.get('x1', 0)} {a.get('y1', 0)}L{a.get('x2', 0)} {a.get('y2', 0)}"
    points = node.attrib["points"].replace(",", " ").split()
    d = "M" + " L".join(f"{points[i]} {points[i + 1]}" for i in range(0, len(points), 2))
    return d + ("z" if tag == "polygon" else "")


def transform_of(value: str) -> Transform:
    t = Transform()
    for kind, args in re.findall(r"(rotate|translate)\(([^)]*)\)", value or ""):
        n = [float(v) for v in args.replace(",", " ").split()]
        if kind == "translate":
            t = t.translate(n[0], n[1] if len(n) > 1 else 0)
        else:
            cx, cy = (n[1], n[2]) if len(n) == 3 else (0, 0)
            t = t.translate(cx, cy).rotate(n[0] * 3.141592653589793 / 180).translate(-cx, -cy)
    return t


def outline(element: str, fill: bool, stroke: bool, width: float = 2) -> pathops.Path:
    """One element as a filled outline. `fill` and `stroke` are the group's defaults;
    the element's own fill/stroke/stroke-width attributes win; `width` is the group's line width."""
    node = ET.fromstring(element)
    fill = node.get("fill", "on" if fill else "none") != "none"
    stroke = node.get("stroke", "on" if stroke else "none") != "none"
    width = float(node.get("stroke-width", width)) * SCALE
    raw = pathops.Path()
    parse_path(shape_d(node), TransformPen(raw.getPen(allow_open_paths=True), Transform().scale(SCALE).transform(transform_of(node.get("transform")))))
    if node.get("fill-rule") == "evenodd":
        raw.fillType = pathops.FillType.EVEN_ODD
    parts = []
    if fill:
        filled = pathops.Path(raw)
        filled.simplify()
        parts.append(filled)
    if stroke:
        stroked = pathops.Path(raw)
        stroked.stroke(width, **ROUND)
        stroked.convertConicsToQuads(1)
        # Fix each part's winding on its own: a union sums windings, so an outline running the
        # other way would cancel out where two parts overlap.
        stroked.simplify(fix_winding=True)
        parts.append(stroked)
    return union(parts)


def op(one: pathops.Path, two: pathops.Path, kind: pathops.PathOp) -> pathops.Path:
    """A boolean op. The binding drops the even-odd fill type Skia gives op results; restore it,
    then normalise to non-zero windings, which Android and fonts expect."""
    out = pathops.op(one, two, kind, fix_winding=False)
    out.fillType = pathops.FillType.EVEN_ODD
    out.simplify(fix_winding=True)
    return out


def union(paths: list[pathops.Path]) -> pathops.Path:
    # Two at a time: Skia's one-shot simplify of many overlapping outlines can lose holes.
    out = pathops.Path()
    for path in paths:
        out = op(out, path, pathops.PathOp.UNION)
    return out


def grow(path: pathops.Path, s: float) -> pathops.Path:
    """The whole shape grown s times around the middle of the frame, strokes and gaps included."""
    c = 12 * SCALE * (1 - s)
    out = path.transform(s, 0, 0, s, c, c)
    out.simplify(fix_winding=True)
    return out


def front(icon: dict) -> pathops.Path:
    """The colour style's front piece, grown with the solid when it is grown as one."""
    path = union([outline(e, True, False) for e in color_front(icon)])
    _, whole = solid_rules(icon)
    return grow(path, whole) if whole != 1 and color_front(icon) else path


def tonal(icon: dict, solid: pathops.Path) -> tuple[pathops.Path, pathops.Path]:
    """The tonal style as (shape at 35%, details at full), drawn as tools/dafyn.py draws it."""
    if icon.get("tonal"):
        light = [e for e in icon["tonal"] if "fill-opacity" in e]
        return (union([outline(e, True, False) for e in light]),
                union([outline(e, True, False) for e in icon["tonal"] if e not in light]))
    detail = union([outline(e, True, False) for e in icon.get("tonalDetail", []) + icon.get("colorFeature", [])])
    if icon.get("solid"):
        if not detail.bounds or not list(detail.contours):
            return pathops.Path(), solid
        return union([outline(e, True, False) for e in icon["solidBack"]]), detail
    if not (icon.get("cuts") or icon.get("colorFeature")):
        return pathops.Path(), solid
    src, whole, base = tonal_base(icon)
    return (grow(base, whole), grow(detail, whole)) if whole != 1 else (base, detail)


def tonal_base(icon: dict) -> tuple[dict, float, pathops.Path]:
    """(the icon at its solid's size, its whole-shape scale, the tonal style's light shape)."""
    fit = icon.get("solidFit") or {}
    whole = fit["grow"] if fit.get("whole") else 1
    src = scale.scale_icon(icon, fit["grow"]) if fit and not fit.get("whole") and fit["grow"] != 1 else icon
    over = [with_width(e, fit["over"]) for e in src.get("over", [])] if fit.get("over") else src.get("over", [])
    base = union([outline(e, True, True) for e in src["body"] + src.get("overFill", [])] + [outline(e, False, True) for e in over])
    return src, whole, base


def flat_styles(styles: dict) -> list:
    """The styles that get a drawable of their own: not the colour style's front piece."""
    return [(k, v) for k, v in styles.items() if k not in ("color_feature", "tonal_detail")]


def flatten(icon: dict) -> dict[str, list[pathops.Path]]:
    """Each style as filled outlines: line and solid are one outline; duo is [soft fill, line]."""
    drawn = line_rules(icon)
    line = union([outline(e, False, True, LINE_WIDTH) for e in drawn["lines"]])
    src, whole = solid_rules(icon)
    solid = union([outline(e, True, True) for e in src["body"]])
    if src.get("cuts"):
        cut = union([outline(e, False, True) for e in src["cuts"]])
        solid = op(solid, cut, pathops.PathOp.DIFFERENCE)
    solid = union([solid] + [outline(e, True, True) for e in src.get("overFill", [])]
                  + [outline(e, False, True) for e in src.get("over", [])])
    if icon.get("solid"):
        # The design team's own drawing replaces the one built from body and cuts.
        solid = union([outline(e, True, False) for e in icon["solid"]])
    soft = union([outline(e, True, False) for e in drawn["body"]])
    # Two-colour layers: the line's details, and the solid's cut-outs (inside the shape, not in it).
    line_accent = union([outline(drawn["lines"][i], False, True, LINE_WIDTH) for i in drawn.get("accent", [])])
    if icon.get("solid"):
        back = union([outline(e, True, False) for e in icon["solidBack"]])
        solid_accent = op(back, solid, pathops.PathOp.DIFFERENCE)
    elif src.get("cuts"):
        solid_accent = op(union([outline(e, True, False) for e in src["body"]]), solid, pathops.PathOp.DIFFERENCE)
    else:
        solid_accent = pathops.Path()
    if whole != 1:
        solid, solid_accent = grow(solid, whole), grow(solid_accent, whole)
    base, detail = tonal(icon, solid)
    return {"line": [line], "solid": [solid], "duo": [soft, line], "line_accent": [line_accent], "solid_accent": [solid_accent],
            "tonal": [base, detail], "tonal_detail": [detail]}


def svg_d(path: pathops.Path, digits: int = 2) -> str:
    pen = SVGPathPen(None, ntos=lambda v: (f"%.{digits}f" % v).rstrip("0").rstrip("."))
    path.draw(TransformPen(pen, Transform().scale(1 / SCALE)))
    return pen.getCommands()


# ---------- Android ----------

ANDROID_PATH = '    <path\n        android:fillColor="{fill}"{alpha}\n        android:pathData="{d}" />\n'


def drawable(paths: list[pathops.Path], duo: bool, colors: list[str] | None = None, opacity: str = DUO_OPACITY) -> str:
    """A vector drawable. Without `colors` it is white and tinted by the theme; with them (the
    colour style) each path keeps its own colour and nothing tints it."""
    body = ""
    for index, path in enumerate(paths):
        alpha = f'\n        android:fillAlpha="0{opacity}"' if duo and index == 0 else ""
        fill = colors[index] if colors else "@android:color/white"
        # An icon without that layer still gets the drawable, so every name exists; it draws nothing.
        body += ANDROID_PATH.format(fill=fill, alpha=alpha, d=svg_d(path) or "M0 0")
    tint = "" if colors else '\n    android:tint="?android:attr/colorControlNormal"'
    return (
        '<vector xmlns:android="http://schemas.android.com/apk/res/android"\n'
        '    android:width="24dp"\n    android:height="24dp"\n'
        f'    android:viewportWidth="24"\n    android:viewportHeight="24"{tint}>\n' + body + "</vector>\n"
    )


# ---------- Flutter ----------

UPM = 2400  # 100 font units per icon unit, so 2-decimal coordinates survive


def build_font(path: Path, family: str, glyphs: list[tuple[str, int, pathops.Path]]) -> None:
    fb = FontBuilder(UPM, isTTF=True)
    order = [".notdef"] + [g[0] for g in glyphs]
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap({code: name for name, code, _ in glyphs})
    flip = Transform(UPM / 24 / SCALE, 0, 0, -UPM / 24 / SCALE, 0, UPM)  # SVG is y-down, fonts are y-up
    built = {".notdef": TTGlyphPen(None).glyph()}
    for name, _, outline_path in glyphs:
        pen = TTGlyphPen(None)
        outline_path.draw(TransformPen(Cu2QuPen(pen, max_err=1, reverse_direction=True), flip))
        built[name] = pen.glyph()
    fb.setupGlyf(built)
    glyf = fb.font["glyf"]
    # The left side bearing must equal each glyph's left edge, or renderers shift the glyph.
    fb.setupHorizontalMetrics({name: (UPM, getattr(glyf[name], "xMin", 0)) for name in order})
    fb.setupHorizontalHeader(ascent=UPM, descent=0)
    fb.setupNameTable({"familyName": family, "styleName": "Regular"})
    fb.setupOS2(sTypoAscender=UPM, sTypoDescender=0, usWinAscent=UPM, usWinDescent=0)
    fb.setupPost()
    # A fixed date (2026-01-01), so rebuilding unchanged icons gives byte-identical fonts.
    fb.font.recalcTimestamp = False
    fb.updateHead(created=3849984000, modified=3849984000)
    fb.save(str(path))


def camel(name: str) -> str:
    first, *rest = name.split("-")
    out = first + "".join(part.capitalize() for part in rest)
    if out[0].isdigit() or out in DART_RESERVED:
        out = "i" + out[0].upper() + out[1:]
    return out


DART_RESERVED = {
    "abstract", "as", "assert", "async", "await", "break", "case", "catch", "class", "const", "continue",
    "default", "do", "else", "enum", "export", "extends", "external", "factory", "false", "final",
    "finally", "for", "get", "if", "implements", "import", "in", "is", "library", "new", "null",
    "operator", "part", "rethrow", "return", "set", "static", "super", "switch", "this", "throw",
    "true", "try", "typedef", "var", "void", "while", "with", "yield", "values", "hashCode",
}

DART_WIDGET = """
/// The four Dafyn styles. [DafynVariant.color] has each icon's own colours.
enum DafynVariant { line, solid, duo, color, tonal }

/// A Dafyn icon in any of its three styles. Takes its colour and size from [IconTheme]
/// unless you pass them, like Flutter's own [Icon].
///
/// ```dart
/// DafynIcon(DafynIcons.home, variant: DafynVariant.solid, size: 32)
/// ```
class DafynIcon extends StatelessWidget {
  const DafynIcon(this.icon, {super.key, this.variant = DafynVariant.line, this.size, this.color, this.secondaryColor, this.semanticLabel});

  final DafynIconData icon;
  final DafynVariant variant;
  final double? size;
  final Color? color;

  /// The second colour: the line's details, the solid's cut-outs and the two-tone fill, used as
  /// given. Without it, line and solid are one colour and the two-tone fill is [color] at 18%%.
  final Color? secondaryColor;

  /// Names the icon for screen readers. Without it the icon is hidden from them.
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final color = this.color ?? IconTheme.of(context).color ?? const Color(0xFF000000);
    Widget glyph(IconData data, Color tint) => Icon(data, size: size, color: tint);
    final Widget drawn = switch (variant) {
      DafynVariant.line => secondaryColor == null ? glyph(icon.line, color) : Stack(children: [glyph(icon.line, color), glyph(icon.lineAccent, secondaryColor!)]),
      DafynVariant.solid => secondaryColor == null ? glyph(icon.solid, color) : Stack(children: [glyph(icon.solidAccent, secondaryColor!), glyph(icon.solid, color)]),
      DafynVariant.color => Stack(children: [glyph(icon.solidAccent, const Color(0xFFFFFFFF)), glyph(icon.solid, icon.shade), glyph(icon.colorFeature, icon.main)]),
      DafynVariant.tonal => Stack(children: [glyph(icon.tonal, color.withValues(alpha: color.a * 0%s)), glyph(icon.tonalDetail, color)]),
      DafynVariant.duo => Stack(children: [glyph(icon.duo, secondaryColor ?? color.withValues(alpha: color.a * 0%s)), glyph(icon.line, color)]),
    };
    final hidden = ExcludeSemantics(child: drawn);
    return semanticLabel == null ? hidden : Semantics(label: semanticLabel, image: true, child: hidden);
  }
}

/// One icon's glyphs and colours. Use the constants on [DafynIcons].
class DafynIconData {
  const DafynIconData(this.line, this.solid, this.duo, this.lineAccent, this.solidAccent, this.colorFeature, this.tonal, this.tonalDetail, this.main, this.light, this.shade);

  final IconData line;
  final IconData solid;

  /// The two-tone style's soft fill; [DafynIcon] draws the line on top.
  final IconData duo;

  /// The line's details (a door, a lens) alone, for a second colour. Empty when it has none.
  final IconData lineAccent;

  /// The solid's cut-outs alone, for a second colour. Empty when it has none.
  final IconData solidAccent;

  /// The tonal style's shape, drawn at 35%%, and its details, at full strength on top.
  final IconData tonal;
  final IconData tonalDetail;

  /// The colour style's front piece, drawn in [main] on top. Empty for an icon in one piece.
  final IconData colorFeature;

  /// The colour style's main and light shades, and the shade of the solid under the front piece
  /// ([light] for an icon in pieces, [main] for one in one piece).
  final Color main;
  final Color light;
  final Color shade;
}
""" % (TONAL_OPACITY, DUO_OPACITY)


def main() -> int:
    icons = [icon for _, group in load() for icon in group]
    android = ROOT / "android" / "src" / "main" / "res" / "drawable"
    fonts = ROOT / "flutter" / "fonts"
    for folder in (android, fonts):
        shutil.rmtree(folder, ignore_errors=True)
        folder.mkdir(parents=True)

    families = {"line": "DafynLine", "solid": "DafynSolid", "duo": "DafynDuo", "line_accent": "DafynLineAccent", "solid_accent": "DafynSolidAccent", "color_feature": "DafynColorFeature", "tonal": "DafynTonal", "tonal_detail": "DafynTonalDetail"}
    glyphs = {style: [] for style in families}
    dart = []
    for index, icon in enumerate(icons):
        styles = flatten(icon)
        res = icon["name"].replace("-", "_")
        for style, paths in flat_styles(styles):
            (android / f"dafyn_{res}_{style}.xml").write_text(
                drawable(paths, style in ("duo", "tonal"), opacity=TONAL_OPACITY if style == "tonal" else DUO_OPACITY))
        main, light = PALETTE[icon["hue"]]
        # The colour style: white cut-outs, the solid, and its front piece in the main shade on top;
        # an icon in pieces has the rest in the light shade (see PALETTE in dafyn.py).
        styles["color_feature"] = [front(icon)]
        shade = light if color_front(icon) else main
        (android / f"dafyn_{res}_color.xml").write_text(
            drawable(styles["solid_accent"] + styles["solid"] + styles["color_feature"], False, [DETAIL, shade, main])
        )
        # The two-tone fill on its own, at full strength, so Compose can tint it a second colour.
        (android / f"dafyn_{res}_duo_fill.xml").write_text(drawable(styles["duo"][:1], False))
        code = 0xE000 + index  # Private Use Area, one code point per icon in every font
        for style in glyphs:
            glyphs[style].append((f"g{code:04X}", code, styles[style][0]))
        hex_code = f"0x{code:04X}"
        dart.append(
            f"  /// {icon['name']}\n"
            f"  static const {camel(icon['name'])} = DafynIconData("
            + ", ".join(f"IconData({hex_code}, fontFamily: '{family}', fontPackage: 'dafyn')" for family in families.values())
            + f", Color(0xFF{main[1:].upper()}), Color(0xFF{light[1:].upper()}), Color(0xFF{shade[1:].upper()}));"
        )

    for style, family in families.items():
        build_font(fonts / f"{family}.ttf", family, glyphs[style])

    (ROOT / "flutter" / "lib").mkdir(parents=True, exist_ok=True)
    (ROOT / "flutter" / "lib" / "dafyn.dart").write_text(
        "// Generated by tools/mobile.py. Do not edit.\n"
        "library;\n\nimport 'package:flutter/widgets.dart';\n"
        + DART_WIDGET
        + "\n/// Every Dafyn icon.\nabstract final class DafynIcons {\n"
        + "\n".join(dart)
        + "\n}\n"
    )
    names = [camel(icon["name"]) for icon in icons]
    assert len(set(names)) == len(names), "two icons share a Dart name"
    print(f"{len(icons)} icons -> android/ ({len(icons) * 7} drawables), flutter/ ({len(families)} fonts)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
