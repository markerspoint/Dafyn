"""Scales and moves icon drawings around the frame, keeping the 2px line: every coordinate and
radius changes, stroke widths do not. Used to give every icon the same optical size."""

from __future__ import annotations

import re
import xml.etree.ElementTree as ET

NUMBER = re.compile(r"-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?")
TOKEN = re.compile(r"[MmLlHhVvCcSsQqTtAaZz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?")
ARGS = {"M": 2, "L": 2, "T": 2, "H": 1, "V": 1, "C": 6, "S": 4, "Q": 4, "A": 7, "Z": 0}


def fmt(value: float) -> str:
    text = f"{value:.2f}".rstrip("0").rstrip(".")
    return "0" if text in ("-0", "") else text


def tokens(d: str) -> list[str]:
    """Path tokens, splitting arc flags written together ("0 011.5" is 0, 0, 1, 1.5)."""
    out, pos, command, index = [], 0, None, 0
    while pos < len(d):
        if d[pos] in " ,\n\t":
            pos += 1
            continue
        if command in ("A", "a") and index % 7 in (3, 4) and d[pos] in "01":
            out.append(d[pos])
            pos += 1
            index += 1
            continue
        match = TOKEN.match(d, pos)
        if not match:
            raise ValueError(f"cannot read path at {d[pos:pos + 12]!r}")
        token = match.group()
        pos = match.end()
        if token.isalpha():
            command, index = token, 0
        else:
            index += 1
        out.append(token)
    return out


def scale_path(d: str, s: float, ox: float, oy: float, dx: float, dy: float) -> str:
    """Absolute points p become o + s*(p - o) + (dx, dy); relative steps scale by s."""
    X = lambda v: (ox + s * (v - ox) + dx)
    Y = lambda v: (oy + s * (v - oy) + dy)
    out, items, i, first = [], tokens(d), 0, True
    command = None
    while i < len(items):
        if items[i].isalpha():
            command = items[i]
            out.append(command)
            i += 1
            if command in "Zz":
                continue
        upper = command.upper()
        n = ARGS[upper]
        args = [float(v) for v in items[i:i + n]]
        i += n
        absolute = command.isupper() or (command == "m" and first)
        first = False
        if upper == "A":
            rx, ry, rot, large, sweep, x, y = args
            end = [fmt(X(x)), fmt(Y(y))] if absolute else [fmt(s * x), fmt(s * y)]
            out.append(" ".join([fmt(s * rx), fmt(s * ry), fmt(rot), str(int(large)), str(int(sweep))] + end))
        elif upper == "H":
            out.append(fmt(X(args[0]) if absolute else s * args[0]))
        elif upper == "V":
            out.append(fmt(Y(args[0]) if absolute else s * args[0]))
        else:
            pairs = [(args[k], args[k + 1]) for k in range(0, n, 2)]
            out.append(" ".join(f"{fmt(X(a))} {fmt(Y(b))}" if absolute else f"{fmt(s * a)} {fmt(s * b)}" for a, b in pairs))
        # Extra coordinates after M/m are implicit line-tos.
        if command == "M":
            command = "L"
        elif command == "m":
            command = "l"
    text = ""
    for part in out:
        if text and not part[0].isalpha() and not text[-1].isalpha() and not part.startswith("-"):
            text += " "
        text += part
    return text


def scale_element(element: str, s: float, dx: float = 0, dy: float = 0, o: float = 12) -> str:
    node = ET.fromstring(element)
    a = node.attrib
    X = lambda v: fmt(o + s * (float(v) - o) + dx)
    Y = lambda v: fmt(o + s * (float(v) - o) + dy)
    L = lambda v: fmt(s * float(v))
    for key in ("x", "cx", "x1", "x2"):
        if key in a:
            a[key] = X(a[key])
    for key in ("y", "cy", "y1", "y2"):
        if key in a:
            a[key] = Y(a[key])
    for key in ("width", "height", "r", "rx", "ry"):
        if key in a:
            a[key] = L(a[key])
    if "points" in a:
        n = [float(v) for v in NUMBER.findall(a["points"])]
        a["points"] = " ".join(f"{X(n[k])} {Y(n[k + 1])}" for k in range(0, len(n), 2))
    if "d" in a:
        a["d"] = scale_path(a["d"], s, o, o, dx, dy)
    if "transform" in a:
        def rotate(m):
            v = [float(t) for t in NUMBER.findall(m.group(1))]
            cx, cy = (v[1], v[2]) if len(v) == 3 else (0.0, 0.0)
            return f"rotate({fmt(v[0])} {X(cx)} {Y(cy)})"

        def translate(m):
            v = [float(t) for t in NUMBER.findall(m.group(1))]
            return f"translate({L(v[0])} {L(v[1] if len(v) > 1 else 0)})"

        t = re.sub(r"rotate\(([^)]*)\)", rotate, a["transform"])
        a["transform"] = re.sub(r"translate\(([^)]*)\)", translate, t)
    attrs = " ".join(f"{k}='{v}'" for k, v in a.items())
    return f"<{node.tag} {attrs}/>"


def scale_icon(icon: dict, s: float, dx: float = 0, dy: float = 0) -> dict:
    out = dict(icon)
    for layer in ("body", "lines", "cuts", "over", "overFill", "solid", "solidBack"):
        if layer in icon:
            out[layer] = [scale_element(e, s, dx, dy) for e in icon[layer]]
    return out


if __name__ == "__main__":
    # Self-check: scale 1 and no shift must keep every shape the same.
    same = "M3 7h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2z"
    assert tokens(scale_path(same, 1, 12, 12, 0, 0)) == tokens(same)
    assert tokens("a1 1 0 011.5 2") == ["a", "1", "1", "0", "0", "1", "1.5", "2"]
    assert scale_path("M2 12h20", 0.5, 12, 12, 0, 0) == "M7 12h10"
    assert scale_element("<circle cx='2' cy='12' r='4'/>", 0.5) == "<circle cx='7' cy='12' r='2'/>"
    print("scale.py self-check ok")
