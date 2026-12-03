"""Build tools/data.mjs from tools/render.mjs (our own file) by extraction.
Keeps every fact/number/quote identical; only the in-scene text font changes
Georgia -> Liberation Serif (renderer fix; art colours/composition untouched).
Also extracts the full OFL-1.1 and DejaVu licence texts from the system
Debian copyright files for tools/fonts/.

Usage: python3 tools/build-data.py   (run from the repo root or anywhere;
paths below are absolute to this workdir checkout)
"""
import re
from pathlib import Path

REPO = Path("/home/hatch/workspace/makefun/news-image-20261203/repo")
TOOLS = REPO / "tools"
src = (TOOLS / "render.mjs").read_text()

start = src.index("const TIER = ")
end = src.index("// ---------------------------------------------------------------- template")
block = src[start:end]

# In-scene text: Georgia does not exist for resvg here; Liberation Serif is
# the bundled serif. Only the font-family name changes.
assert block.count('font-family="Georgia,serif"') == 5, block.count('font-family="Georgia,serif"')
block = block.replace('font-family="Georgia,serif"', 'font-family="Liberation Serif"')

# scene() returns a full <svg> string; the SVG emitter needs the inner
# markup so it can place the scene in a positioned nested <svg>.
helper = '''
// Inner markup of a scene (outer <svg> tag stripped) so the emitter can
// place it in a positioned nested <svg> with its own x/y/width/height.
function sceneInner(key) {
  const s = scene(key, 320, 150);
  return s.replace(/^<svg[^>]*>/, "").replace(/<\\/svg>\\s*$/, "");
}
'''

header = """// news-image-20261203 — shared data (STORIES, KPI, DATE_CHECK, TIER, SCENES).
// Extracted verbatim from tools/render.mjs (the Chromium pipeline) by
// tools/build-data.py at branch creation; the ONLY change is the in-scene
// text font Georgia -> Liberation Serif (the bundled serif for resvg).
// DO NOT edit facts here by hand: change render.mjs and re-extract, or
// change both files together. The SVG pipeline (tools/render-svg.mjs)
// imports this module; render.mjs keeps its own copy so main stays d6e49ec.

"""

out = header + block + helper + """
export { STORIES, KPI, DATE_CHECK, TIER, TIER_WORD, tierOf, GATE, TIER_TALLY,
  REGIONS, RCOLOR, SCENES, scene, sceneInner };
"""
(TOOLS / "data.mjs").write_text(out)
print("data.mjs bytes:", len(out))

# --- licence texts -------------------------------------------------------
def debian_unwrap(text):
    # Debian copyright files prefix continuation lines with " ." / " "
    lines = []
    for ln in text.splitlines():
        if ln.startswith(" ."):
            lines.append("")
        elif ln.startswith(" "):
            lines.append(ln[1:])
        else:
            lines.append(ln)
    return "\n".join(lines)

lib = (Path("/usr/share/doc/fonts-liberation/copyright")).read_text()
i = lib.index("SIL OPEN FONT LICENSE")
ofl = debian_unwrap(lib[i:])
(TOOLS / "fonts" / "OFL-1.1.txt").write_text(ofl.strip() + "\n")
print("OFL-1.1.txt bytes:", len(ofl.strip()))

dej = (Path("/usr/share/doc/fonts-dejavu-core/copyright")).read_text()
j = dej.index("Permission is hereby granted")
tail = debian_unwrap(dej[j:])
lines = tail.strip().splitlines()
# The Bitstream Vera licence ends at "fonts at gnome dot org."; the rest of
# the copyright file is unrelated stanzas (debian/* packaging, GPL-2+).
cut = next(k for k, ln in enumerate(lines) if ln.strip() == "org.")
head = [
    "DejaVu Sans — licence (Bitstream Vera licence, as shipped in Debian fonts-dejavu-core)",
    "",
    'Copyright: Copyright (c) 2003 by Bitstream, Inc. All Rights Reserved.',
    "Bitstream Vera is a trademark of Bitstream, Inc.",
    "DejaVu changes are in the public domain.",
    "",
]
(TOOLS / "fonts" / "DejaVu-LICENSE.txt").write_text("\n".join(head + lines[: cut + 1]) + "\n")
print("DejaVu-LICENSE.txt bytes:", len((TOOLS / "fonts" / "DejaVu-LICENSE.txt").read_text()))
