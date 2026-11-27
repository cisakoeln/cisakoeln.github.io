"""Nastaliq word art: one Persian word on pure white, with one group of dots replaced by a
small drawing that fits the topic (pomegranate seeds for Yalda, notes for music...).

How the dots are found: render the word normally and with the chosen letter swapped for its
dotless twin; the pixels that disappear are exactly that letter's dots. The drawing goes there.

Run: ../../telegram-bot/.venv/bin/python calligraphy.py
"""
from __future__ import annotations

import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageChops

HERE = Path(__file__).resolve().parent
FONT = HERE / "node_modules/@fontsource/noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-700-normal.woff2"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT = HERE.parents[1] / "content" / "uploads" / "art"
SIZE = 1200
W, H = 2600, 1400  # wide canvas so long words never get cut off

# One Persian-rug palette for every picture: madder red ink, indigo details, a touch of saffron, ivory highlights.
MADDER, INDIGO, SAFFRON, IVORY = "#8e1b2c", "#25345a", "#b98b2e", "#f3ead8"
GREEN, RED, TURQ, GOLD = INDIGO, INDIGO, INDIGO, SAFFRON  # old names, now all on the rug palette

# Small drawings, designed in a 100×100 box centred on (50, 50).
ELEMENTS = {
    "seeds": '''<defs><radialGradient id="g" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#e0485f"/>
      <stop offset=".55" stop-color="#b0162f"/><stop offset="1" stop-color="#7a0d20"/></radialGradient></defs>
      <g transform="translate(30 52) rotate(-28)"><path d="M0,-26 C14,-22 19,-4 16,9 C13,22 -13,22 -16,9 C-19,-4 -14,-22 0,-26Z" fill="url(#g)"/></g>
      <g transform="translate(70 48) rotate(22)"><path d="M0,-26 C14,-22 19,-4 16,9 C13,22 -13,22 -16,9 C-19,-4 -14,-22 0,-26Z" fill="url(#g)"/></g>''',
    "peaks": f'<path d="M4,78 L26,40 L38,58 L52,22 L70,54 L80,42 L96,78 Z" fill="{TURQ}"/><path d="M47,31 L52,22 L57,31 L52,35 Z" fill="{IVORY}"/>',
    "peak": f'<path d="M10,80 L50,16 L90,80 Z" fill="{TURQ}"/><path d="M41,31 L50,16 L59,31 L50,37 Z" fill="{IVORY}"/>',
    "castle": f'<path d="M18,88 V40 H28 V30 H38 V40 H46 V30 H54 V40 H62 V30 H72 V40 H82 V88 Z" fill="{TURQ}"/><path d="M42,88 V68 a8,8 0 0 1 16,0 V88 Z" fill="{IVORY}"/>',
    "yarn": f'<circle cx="50" cy="50" r="34" fill="{RED}"/><path d="M24,36 C40,44 60,44 76,36 M18,54 C38,64 62,64 82,54 M32,78 C44,70 58,70 70,78" stroke="{IVORY}" stroke-width="4" fill="none" stroke-linecap="round"/>',
    "dome": f'<path d="M14,84 V60 C14,34 32,18 50,12 C68,18 86,34 86,60 V84 Z" fill="{TURQ}"/><path d="M40,84 V64 a10,10 0 0 1 20,0 V84 Z" fill="{IVORY}"/>',
    "heart": f'<path d="M50,86 C20,64 8,48 8,32 A20,20 0 0 1 50,24 A20,20 0 0 1 92,32 C92,48 80,64 50,86 Z" fill="{RED}"/>',
    "hearts": f'<g transform="translate(-14 4) scale(.62)"><path d="M50,86 C20,64 8,48 8,32 A20,20 0 0 1 50,24 A20,20 0 0 1 92,32 C92,48 80,64 50,86 Z" fill="{RED}"/></g><g transform="translate(52 4) scale(.62)"><path d="M50,86 C20,64 8,48 8,32 A20,20 0 0 1 50,24 A20,20 0 0 1 92,32 C92,48 80,64 50,86 Z" fill="{RED}"/></g>',
    "confetti": f'<rect x="10" y="40" width="18" height="18" rx="3" fill="{RED}" transform="rotate(-20 19 49)"/><circle cx="50" cy="30" r="11" fill="{GOLD}"/><path d="M70,66 L88,52 L92,74 Z" fill="{TURQ}"/>',
    "reel": f'<circle cx="50" cy="50" r="38" fill="{GREEN}"/><circle cx="50" cy="50" r="7" fill="{IVORY}"/><circle cx="50" cy="26" r="9" fill="{IVORY}"/><circle cx="50" cy="74" r="9" fill="{IVORY}"/><circle cx="27" cy="50" r="9" fill="{IVORY}"/><circle cx="73" cy="50" r="9" fill="{IVORY}"/>',
    "cap": f'<path d="M4,40 L50,20 L96,40 L50,60 Z" fill="{GREEN}"/><path d="M24,50 V70 C24,80 76,80 76,70 V50 L50,62 Z" fill="{GREEN}"/><path d="M86,44 V72" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/><circle cx="86" cy="76" r="6" fill="{GOLD}"/>',
    "notes": f'<path d="M30,74 V22 L84,10 V62" stroke="{RED}" stroke-width="7" fill="none" stroke-linejoin="round"/><ellipse cx="22" cy="76" rx="12" ry="9" fill="{RED}"/><ellipse cx="76" cy="64" rx="12" ry="9" fill="{RED}"/>',
    "bulb": f'<path d="M50,8 C28,8 16,26 16,42 C16,56 26,62 32,72 H68 C74,62 84,56 84,42 C84,26 72,8 50,8 Z" fill="{GOLD}"/><rect x="34" y="76" width="32" height="8" rx="3" fill="{GREEN}"/><rect x="38" y="88" width="24" height="7" rx="3" fill="{GREEN}"/>',
    "people": f'<circle cx="28" cy="34" r="13" fill="{TURQ}"/><path d="M8,80 C8,60 18,52 28,52 C38,52 48,60 48,80 Z" fill="{TURQ}"/><circle cx="72" cy="34" r="13" fill="{RED}"/><path d="M52,80 C52,60 62,52 72,52 C82,52 92,60 92,80 Z" fill="{RED}"/>',
    "mic": f'<rect x="36" y="6" width="28" height="50" rx="14" fill="{RED}"/><path d="M22,44 C22,62 34,72 50,72 C66,72 78,62 78,44" stroke="{GREEN}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50,72 V92 M36,92 H64" stroke="{GREEN}" stroke-width="6" stroke-linecap="round"/>',
}

# Dotless twins (Unicode) for the letters whose dots we replace.
DOTLESS = {"ب": "ٮ", "پ": "ٮ", "ت": "ٮ", "ن": "ٮ", "ی": "ى", "ف": "ڡ", "ق": "ٯ", "ش": "س", "ز": "ر", "خ": "ح", "غ": "ع"}

# name: (word, index of the letter whose dots become the drawing, drawing, ink colour, drawing scale)
ART = {
    "yalda":        ("یلدا", 0, "seeds", MADDER, 1.5),
    "cisa":         ("سیزا", 0, None, MADDER, 1),
    "loewenburg":   ("قلعه", 0, "castle", MADDER, 1.5),
    "altenahr":     ("صخره", 1, "peak", MADDER, 1.7),
    "tapestry":     ("بافت", 2, "yarn", MADDER, 1.6),
    "architecture": ("بنا", 1, "dome", MADDER, 1.7),
    "rathaus":      ("خوش‌آمد", 0, "heart", MADDER, 1.6),
    "kickoff":      ("شروع", 0, "confetti", MADDER, 2.1),
    "film":         ("فیلم", 0, "reel", MADDER, 1.6),
    "scholarship":  ("بورسیه", 0, "cap", MADDER, 3.2),
    "music":        ("موسیقی", 4, "notes", MADDER, 1.35),
    "workshop":     ("آموزش", 3, "bulb", MADDER, 2.5),
    "board":        ("تیم", 0, "people", MADDER, 1.3),
    "support":      ("حمایت", 4, "hearts", MADDER, 1.25),
    "podcast":      ("سیزاکست", 2, "mic", MADDER, 3.0),
}


# ---- dark mode: same design, colours that glow on a dark page
DARK = False
D_BG, D_FIELD, D_LATTICE, D_GOLD, D_DETAIL = "#111312", "#b3354b", "#e8d9b8", "#e0b75e", "#c9d3f0"
RUG_TILE_DARK = (
    "<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'>"
    f"<rect width='60' height='60' fill='{D_FIELD}'/>"
    f"<path d='M30 5 L55 30 L30 55 L5 30 Z' fill='none' stroke='{D_LATTICE}' stroke-width='4'/>"
    f"<path d='M30 16 L44 30 L30 44 L16 30 Z' fill='{D_GOLD}' opacity='.28'/>"
    f"<g fill='{D_GOLD}'><circle cx='30' cy='30' r='5'/><circle cx='30' cy='21' r='2.6'/><circle cx='30' cy='39' r='2.6'/>"
    "<circle cx='21' cy='30' r='2.6'/><circle cx='39' cy='30' r='2.6'/></g>"
    f"<g fill='{D_LATTICE}'><circle cx='0' cy='0' r='5'/><circle cx='60' cy='0' r='5'/><circle cx='0' cy='60' r='5'/><circle cx='60' cy='60' r='5'/></g>"
    "</svg>"
)


def bg() -> str:
    return D_BG if DARK else "#ffffff"


def themed(svg: str) -> str:
    """Element drawings in dark mode: pale indigo shapes, cut-outs in the page colour."""
    if not DARK:
        return svg
    return svg.replace(INDIGO, D_DETAIL).replace(IVORY, D_BG).replace(SAFFRON, D_GOLD)


def page(word: str, overlay: str = "", font_size: int = 430, plain: bool = False) -> str:
    page_bg = "#fff" if plain else bg()
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: N; src: url(file://{FONT}) format("woff2"); }}
html,body{{margin:0;width:{W}px;height:{H}px;background:{page_bg};overflow:hidden}}
.w{{position:absolute;inset:0;display:grid;place-items:center}}
span{{font-family:N;font-size:{font_size}px;line-height:1;direction:rtl;white-space:nowrap}}
svg.o{{position:absolute;left:0;top:0}}
</style></head><body><div class="w"><span>{word}</span></div>{overlay}</body></html>"""


def shoot(html: str, out: Path) -> Image.Image:
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as fh:
        fh.write(html)
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
                    f"--window-size={W},{H}", "--virtual-time-budget=3000", f"--screenshot={out}",
                    f"file://{fh.name}"], check=True, capture_output=True)
    Path(fh.name).unlink()
    return Image.open(out).convert("RGB")


def ink_color(html_word: str, color: str) -> str:
    return f'<span style="color:{color}">{html_word}</span>'


# A small rug tile: madder field, indigo lozenge lattice, ivory rosette, saffron knots at the corners.
RUG_TILE = (
    "<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'>"
    f"<rect width='60' height='60' fill='{MADDER}'/>"
    f"<path d='M30 5 L55 30 L30 55 L5 30 Z' fill='none' stroke='{INDIGO}' stroke-width='5'/>"
    f"<path d='M30 16 L44 30 L30 44 L16 30 Z' fill='{INDIGO}' opacity='.35'/>"
    f"<g fill='{IVORY}'><circle cx='30' cy='30' r='5'/><circle cx='30' cy='21' r='2.6'/><circle cx='30' cy='39' r='2.6'/>"
    "<circle cx='21' cy='30' r='2.6'/><circle cx='39' cy='30' r='2.6'/></g>"
    f"<g fill='{SAFFRON}'><circle cx='0' cy='0' r='5'/><circle cx='60' cy='0' r='5'/><circle cx='0' cy='60' r='5'/><circle cx='60' cy='60' r='5'/></g>"
    "</svg>"
)


def rug(html_word: str) -> str:
    """The word woven like a rug: pattern inside the letters, a thin madder edge around them."""
    from urllib.parse import quote
    tile = "data:image/svg+xml;utf8," + quote(RUG_TILE_DARK if DARK else RUG_TILE)
    edge = D_FIELD if DARK else MADDER
    return ('<span style="position:relative;display:inline-block">'
            f'<span style="color:{edge};-webkit-text-stroke:14px {edge}">{html_word}</span>'
            f'<span style="position:absolute;left:-400px;top:-400px;padding:400px;background:url(\'{tile}\');background-size:84px 84px;'
            f'-webkit-background-clip:text;background-clip:text;color:transparent">{html_word}</span></span>')


def make(name: str, word: str, idx: int, element: str, color: str, scale: float) -> Path:
    tmp = Path(tempfile.mkdtemp())
    if element is None:  # plain woven word, normal dots
        out = outdir() / f"{name}.png"
        return finish(shoot(page(rug(word)), out), out)
    dotless = word[:idx] + DOTLESS[word[idx]] + word[idx + 1:]
    a = shoot(page(ink_color(word, "#000"), plain=True), tmp / "a.png").convert("L")
    b = shoot(page(ink_color(dotless, "#000"), plain=True), tmp / "b.png").convert("L")
    # pixels that are ink in the normal word but white in the dotless one = the dots
    diff = ImageChops.subtract(b, a).point(lambda v: 255 if v > 120 else 0)
    box = diff.getbbox()
    if box is None:
        raise SystemExit(f"{name}: no dots found (does the font know {DOTLESS[word[idx]]!r}?)")
    x0, y0, x1, y1 = box
    if (x1 - x0) * (y1 - y0) > W * H * 0.03:
        raise SystemExit(f"{name}: dotless letter changed the whole word, pick another letter")
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    side = max(x1 - x0, y1 - y0) * scale
    overlay = (f'<svg class="o" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
               f'<g transform="translate({cx - side / 2:.1f} {cy - side / 2:.1f}) scale({side / 100:.3f})">'
               f'{themed(ELEMENTS[element])}</g></svg>')
    out = outdir() / f"{name}.png"
    return finish(shoot(page(rug(dotless), overlay), out), out)


def outdir() -> Path:
    d = OUT / "dark" if DARK else OUT
    d.mkdir(parents=True, exist_ok=True)
    return d


def finish(img: Image.Image, out: Path) -> Path:
    # keep it tight and centred: crop to the ink, then place on a square of the page colour
    ink = ImageChops.difference(img, Image.new("RGB", img.size, bg())).convert("L").point(lambda v: 255 if v > 12 else 0).getbbox()
    art = img.crop(ink)
    w, h = art.size
    side_px = int(max(w, h) * 1.55)
    canvas = Image.new("RGB", (side_px, side_px), bg())
    canvas.paste(art, ((side_px - w) // 2, (side_px - h) // 2))
    canvas.resize((1000, 1000), Image.LANCZOS).save(out, optimize=True)
    return out


if __name__ == "__main__":
    import sys
    OUT.mkdir(parents=True, exist_ok=True)
    DARK = "--dark" in sys.argv
    only = set(a for a in sys.argv[1:] if not a.startswith("--"))
    for name, spec in ART.items():
        if only and name not in only:
            continue
        print("made", make(name, *spec).name)
