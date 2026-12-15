"""Draws the share card (website/public/og.png, 1200 x 630): what X, Slack, Discord, iMessage and
others show when someone shares a link to the site. Uses the built colour icons, so run it after
tools/build.py when the icons or their count change.

    python3 -I tools/og.py      # needs chromium (or google-chrome) on PATH
"""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "website" / "public" / "og.png"
ICONS = [
    "rocket", "heart", "bell", "camera", "sailboat", "briefcase", "calendar", "gift",
    "leaf", "coffee", "star", "home", "palette", "trophy", "music", "lock",
]


def page(count: int) -> str:
    tiles = "".join(
        f'<div class="t">{(ROOT / "svg" / "color" / f"{name}.svg").read_text()}</div>' for name in ICONS
    )
    return f"""<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&display=swap">
<style>
* {{ box-sizing: border-box; margin: 0; }}
body {{ width: 1200px; height: 630px; background: #ffffff; font-family: Inter, system-ui, sans-serif; color: #0b0b0b; display: grid; grid-template-columns: 1fr 520px; gap: 40px; padding: 64px 64px 64px 72px; }}
.left {{ display: flex; flex-direction: column; }}
.brand {{ display: flex; align-items: center; gap: 14px; font-size: 30px; font-weight: 600; }}
.mark {{ width: 44px; height: 44px; border-radius: 13px; background: #0b0b0b; position: relative; }}
.mark::after {{ content: ""; position: absolute; inset: 12px 12px 12px 17px; border-radius: 3px 13px 13px 3px; background: #ff6a3d; }}
h1 {{ margin-top: 54px; font-size: 68px; line-height: 1.02; letter-spacing: -0.045em; font-weight: 700; }}
h1 span {{ color: #8a8a86; }}
p {{ margin-top: 26px; font-size: 25px; line-height: 1.4; color: #6f6f6c; font-weight: 500; }}
.url {{ margin-top: auto; font-size: 22px; color: #0b0b0b; font-weight: 500; }}
.panel {{ background: #f4f4f2; border-radius: 40px; padding: 28px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; align-content: center; }}
.t {{ aspect-ratio: 1; background: #ffffff; border-radius: 24px; display: grid; place-items: center; }}
.t svg {{ width: 56px; height: 56px; }}
</style></head><body>
<div class="left">
  <div class="brand"><span class="mark"></span>Dafyn</div>
  <h1>Icons that feel <span>drawn by hand.</span></h1>
  <p>{count:,} rounded SVG icons in five styles. Free and open source, for the web, Android and Flutter.</p>
  <div class="url">dafyn.markiandelacruz.com</div>
</div>
<div class="panel">{tiles}</div>
</body></html>"""


def main() -> int:
    browser = shutil.which("chromium") or shutil.which("google-chrome") or shutil.which("chromium-browser")
    if not browser:
        print("needs chromium or google-chrome on PATH", file=sys.stderr)
        return 1
    count = len(json.loads((ROOT / "icons.json").read_text()))
    with tempfile.TemporaryDirectory() as tmp:
        html = Path(tmp) / "og.html"
        html.write_text(page(count))
        subprocess.run(
            [browser, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1200,630",
             "--virtual-time-budget=4000", f"--screenshot={OUT}", html.as_uri()],
            check=True, capture_output=True,
        )
    print(f"{OUT.relative_to(ROOT)}: {count:,} icons")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
