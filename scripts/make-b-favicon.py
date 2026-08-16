from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

out_dir = Path(__file__).resolve().parents[1] / "assets" / "icons"


def make_favicon(size, path):
    img = Image.new("RGBA", (size, size), (10, 10, 10, 255))
    draw = ImageDraw.Draw(img)
    font_size = int(size * 0.72)
    font = None
    for candidate in [
        r"C:\Windows\Fonts\georgia.ttf",
        r"C:\Windows\Fonts\timesbd.ttf",
        r"C:\Windows\Fonts\times.ttf",
        r"C:\Windows\Fonts\arial.ttf",
    ]:
        try:
            font = ImageFont.truetype(candidate, font_size)
            break
        except OSError:
            continue
    if font is None:
        font = ImageFont.load_default()

    text = "B"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x = (size - tw) / 2 - bbox[0]
    y = (size - th) / 2 - bbox[1] - size * 0.02
    draw.text((x, y), text, font=font, fill=(255, 255, 255, 255))
    img.save(path, "PNG")
    print("wrote", path, size)


make_favicon(32, out_dir / "brandhive-b-favicon-32.png")
make_favicon(180, out_dir / "brandhive-b-favicon-180.png")
