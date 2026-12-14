"""Writes website/public/data.json, the icon data the website reads: every icon's name, category, tags and
its three drawings (masks named MASK, renamed per icon on the page).

    python3 tools/build_site.py
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from dafyn import ROOT, STYLES, inner, load, pascal  # noqa: E402


def main() -> None:
    icons = []
    categories = []
    for category, items in load():
        categories.append({"id": category, "count": len(items)})
        for icon in items:
            icons.append(
                {
                    "n": icon["name"],
                    "k": pascal(icon["name"]),
                    "c": category,
                    "t": icon.get("tags", []),
                    "s": [inner(icon, style, "MASK") for style in STYLES],
                }
            )
    payload = json.dumps({"categories": categories, "icons": icons}, separators=(",", ":"))
    (ROOT / "website" / "public" / "data.json").write_text(payload)
    print(f"website/public/data.json: {len(icons)} icons, {len(payload) // 1024} KB")


if __name__ == "__main__":
    main()
