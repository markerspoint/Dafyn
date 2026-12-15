"""Checks the built solid SVGs as pixels: does every detail still show at 24px? A second opinion on
check_solid.py, which measures vectors and cannot see a 1px gap blur shut on screen. It reads the
files in svg/solid/ (what users get) and draws them with librsvg, not with the Skia code that built them.

For each icon it counts the pieces of ink and the holes in them at 96px (the true drawing) and at
24px. Fewer at 24px means a gap or a hole closed up. 16px is reported as a count only: some
loss there is expected.

    uv run --with numpy --with pillow python tools/check_render.py [folder] [--baseline]   # needs rsvg-convert (librsvg); default svg/solid
"""

from __future__ import annotations

import io
import subprocess
import sys
from collections import deque
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
# A gap pixel is under 75% ink: two half-covered pixels from a 1px gap on a half-pixel
# still read as a lighter line, a pixel nearly full of ink does not.
GAP_BELOW = 192
KNOWN = Path(__file__).resolve().parent / "known" / "check_render.txt"


def render(path: Path, size: int) -> np.ndarray:
    png = subprocess.run(["rsvg-convert", "-w", str(size), "-h", str(size), str(path)],
                         check=True, capture_output=True).stdout
    return read_alpha(png)


def read_alpha(png: bytes) -> np.ndarray:
    return np.asarray(Image.open(io.BytesIO(png)).convert("RGBA"))[:, :, 3].astype(np.int32)


def regions(mask: np.ndarray) -> list[set]:
    """4-connected regions of True pixels."""
    seen, out = np.zeros_like(mask, bool), []
    h, w = mask.shape
    for y, x in zip(*np.nonzero(mask)):
        if seen[y, x]:
            continue
        region, queue = set(), deque([(y, x)])
        seen[y, x] = True
        while queue:
            cy, cx = queue.popleft()
            region.add((cy, cx))
            for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                    seen[ny, nx] = True
                    queue.append((ny, nx))
        out.append(region)
    return out


def counts(alpha: np.ndarray) -> tuple[int, int]:
    """(pieces of ink, holes): holes are gap regions that do not touch the border."""
    ink = alpha >= GAP_BELOW
    h, w = alpha.shape
    holes = [r for r in regions(~ink) if not any(y in (0, h - 1) or x in (0, w - 1) for y, x in r)]
    return len(regions(ink)), len(holes)


def check(path: Path) -> tuple[str, str | None, bool]:
    big, small, tiny = (counts(render(path, n)) for n in (96, 24, 16))
    problem = None
    # A closed gap merges two pieces or fills a hole: fewer details in all. (A hole that opens to
    # the outside turns into a split, one hole fewer and one piece more: nothing lost.)
    if sum(small) < sum(big):
        problem = f"at 24px {small[0]} pieces and {small[1]} holes, the drawing has {big[0]} and {big[1]}"
    return path.stem, problem, sum(tiny) < sum(big)


def self_test() -> None:
    """A square with a 1px gap down the middle must count as two pieces, and with no gap as one."""
    split = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M4 4h7.5v16H4zM12.5 4H20v16h-7.5z'/></svg>"
    whole = split.replace("M12.5 4", "M11.5 4")
    for svg, expect in ((split, (2, 0)), (whole, (1, 0))):
        png = subprocess.run(["rsvg-convert", "-w", "24", "-h", "24"], input=svg.encode(), check=True, capture_output=True).stdout
        assert counts(read_alpha(png)) == expect, (svg, counts(read_alpha(png)))


def known(path: Path, found: set[str]) -> set[str]:
    """Icons in `found` that are not in the known list. `--baseline` rewrites the list: for problems
    that were there already, or that were looked at and are fine, so CI fails only on new ones."""
    if "--baseline" in sys.argv:
        path.write_text("".join(f"{name}\n" for name in sorted(found)))
        return set()
    return found - set(path.read_text().split()) if path.exists() else found


def main() -> int:
    self_test()
    folder = next((a for a in sys.argv[1:] if not a.startswith("--")), ROOT / "svg" / "solid")
    files = sorted(Path(folder).glob("*.svg"))
    with ThreadPoolExecutor() as pool:
        results = list(pool.map(check, files))
    bad = {name: problem for name, problem, _ in results if problem}
    new = known(KNOWN, set(bad))
    for name in sorted(new):
        print(f"{name}: {bad[name]}")
    print(f"{len(bad)} of {len(files)} solids lose a detail at 24px, {len(new)} of them new "
          f"({KNOWN.name} lists the rest); {sum(t for *_, t in results)} lose some at 16px")
    return 1 if new else 0


if __name__ == "__main__":
    raise SystemExit(main())
