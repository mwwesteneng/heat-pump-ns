"""Zet de gebiedsnamen uit src/content/branches.ts om naar vectorletters voor het RUS-logo.

Gebruik: pip install fonttools brotli
         python scripts/branch-logos.py <Archivo-Italic variabel font (.ttf of .woff2)>
Indeling volgens brandbook p. 10: naam rechts uitgelijnd onder RUS, de lijn vult de rest.
"""
import json, math, re, sys
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

LEFT, RIGHT, TOP, CAP, MIN_LINE, GAP = 240.7, 779, 225, 31, 45, 8
SKEW = math.tan(math.radians(14)) - math.tan(math.radians(10))  # Archivo Italic leunt 10 graden, het logo 14
fonts = {}


def font(width):
    if width not in fonts:
        fonts[width] = instantiateVariableFont(TTFont(sys.argv[1]), {"wght": 800, "wdth": width})
    return fonts[width]


def draw(text, width, cap, tracking, x0, pen, glyphs):
    f, s, x = font(width), cap / 686, x0
    cmap = f.getBestCmap()
    baseline = TOP + CAP - (CAP - cap) / 2
    for ch in text:
        g = glyphs[cmap[ord(ch)]]
        g.draw(TransformPen(pen, (s, 0, SKEW * s, -s, x, baseline)))
        x += g.width * s + tracking


def area(name):
    text = name.upper()
    # Lange namen: eerst smallere letters, daarna pas iets kleinere.
    for width, cap in [(106, 31), (100, 31), (94, 31), (88, 31), (88, 29), (84, 28), (80, 27)]:
        glyphs = font(width).getGlyphSet()
        b = BoundsPen(glyphs)
        draw(text, width, cap, 0.5, 0, b, glyphs)
        if b.bounds[2] - b.bounds[0] <= RIGHT - LEFT - MIN_LINE - GAP:
            break
    x0 = RIGHT - b.bounds[2]
    pen = SVGPathPen(glyphs, ntos=lambda v: f"{round(v, 1):g}")
    draw(text, width, cap, 0.5, x0, pen, glyphs)
    end = x0 + b.bounds[0] - GAP
    print(f"{name}: breedte {width}, hoogte {cap}, lijn {end - LEFT:.0f}")
    line = f"M243.3 235.3L{end:.1f} 235.3L{end - 2.6:.1f} 245.8L240.7 245.8Z"
    return {"line": line, "text": pen.getCommands()}


source = open("src/content/branches.ts").read()
names = [re.search(r'defaultArea = "(.+?)"', source)[1], *re.findall(r'name: "(.+?)"', source)]
with open("src/content/branchLogos.ts", "w") as out:
    out.write("// Gemaakt met scripts/branch-logos.py. Niet met de hand aanpassen.\n")
    out.write("export const branchLogos: Record<string, { line: string; text: string }> = ")
    out.write(json.dumps({n: area(n) for n in names}, indent=2) + ";\n")
