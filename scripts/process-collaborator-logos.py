"""Process collaborator logos: transparent bg + consistent canvas."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / "assets" / "icons" / "clients" / "collaborators"
CANVAS = 512


def luminance(r, g, b):
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def chroma(r, g, b):
    return max(r, g, b) - min(r, g, b)


def remove_vogue(img):
    """Dark charcoal logo on near-black. Keep ink (lum ~1–40), drop pure black."""
    img = img.convert("RGBA")
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            s = r + g + b
            if s <= 6:
                px[x, y] = (0, 0, 0, 0)
            else:
                # solid dark ink for white logo cards
                px[x, y] = (18, 18, 18, 255)
    return img


def remove_dark_on_light(img, bg_lum=232, keep_min_chroma=18):
    """Keep dark / colored ink; drop pale near-neutral backgrounds (incl. checker)."""
    img = img.convert("RGBA")
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            lum = luminance(r, g, b)
            c = chroma(r, g, b)
            # pale neutrals / checkerboard / cream paper
            if lum >= bg_lum and c < keep_min_chroma:
                px[x, y] = (r, g, b, 0)
            # mid greys used by checkerboards (flattened transparency)
            elif c < 14 and 118 <= lum <= 240:
                px[x, y] = (r, g, b, 0)
    return img


def remove_white_keep_color(img, white_thresh=248):
    """White / near-white -> transparent; preserve brand colors and black ink."""
    img = img.convert("RGBA")
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if r >= white_thresh and g >= white_thresh and b >= white_thresh:
                px[x, y] = (r, g, b, 0)
            elif luminance(r, g, b) >= 238 and chroma(r, g, b) < 12:
                px[x, y] = (r, g, b, 0)
    return img


def remove_economist(img):
    """Cream paper bg; keep red wordmark + anti-aliased edges."""
    img = img.convert("RGBA")
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            lum = luminance(r, g, b)
            c = chroma(r, g, b)
            # cream / off-white paper
            if lum >= 220 and c < 40 and r > 200:
                px[x, y] = (r, g, b, 0)
            # pale pink anti-alias sitting on cream — drop if too light
            elif lum >= 235 and b > 200:
                px[x, y] = (r, g, b, 0)
    return img


def trim_alpha(img, pad=10):
    bbox = img.getbbox()
    if not bbox:
        return img
    img = img.crop(bbox)
    w, h = img.size
    out = Image.new("RGBA", (w + pad * 2, h + pad * 2), (0, 0, 0, 0))
    out.paste(img, (pad, pad), img)
    return out


def fit_canvas(img, size=CANVAS):
    img = trim_alpha(img)
    w, h = img.size
    # Shared visual height so wide wordmarks and square marks align
    scale = min((size * 0.86) / w, (size * 0.52) / h)
    nw, nh = max(1, int(w * scale)), max(1, int(h * scale))
    img = img.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(img, ((size - nw) // 2, (size - nh) // 2), img)
    return canvas


PROCESSORS = {
    "vogue": remove_vogue,
    "nyt": lambda im: remove_dark_on_light(im, bg_lum=210),
    "yc": lambda im: remove_white_keep_color(im, 250),
    "femina": lambda im: remove_white_keep_color(im, 248),
    "forbes": lambda im: remove_white_keep_color(im, 248),
    "economist": remove_economist,
}

jobs = [
    ("vogue-raw.png", "vogue.png", "vogue"),
    ("nyt-raw.png", "nyt.png", "nyt"),
    ("yc-raw.png", "yc.png", "yc"),
    ("femina-raw.png", "femina.png", "femina"),
    ("forbes-raw.png", "forbes.png", "forbes"),
    ("economist-raw.png", "economist.png", "economist"),
]

for src_name, out_name, key in jobs:
    src = ROOT / src_name
    img = Image.open(src)
    processed = PROCESSORS[key](img)
    fitted = fit_canvas(processed)
    out = ROOT / out_name
    fitted.save(out, "PNG")
    # quick opacity check
    opaque = sum(1 for *_, a in fitted.getdata() if a > 20)
    print(f"wrote {out.name} opaque_px={opaque}")
