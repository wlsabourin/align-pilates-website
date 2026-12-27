"""Make small WebP copies of the site photos and point the pages at them.

    python tools/optimize-photos.py        (needs: pip install pillow)

The JPGs in assets/photos/ are the masters. Each one used on a page gets WebP copies in
assets/photos/web/, and the page's <img> lists them so each screen downloads the right size.
To swap a photo: put the new JPG in assets/photos/, set the <img>'s src to that JPG, and
run this again. An existing sizes="..." is kept; it describes how wide the photo appears.
"""
import re
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PHOTOS = ROOT / "assets/photos"
WEB = PHOTOS / "web"
WIDTHS = (480, 800, 1200, 1600, 2000)
IMG = re.compile(r'<img src="assets/photos/(?:web/)?([^"/]+?)(?:-\d+\.webp|\.jpg)"([^>]*)>')


def make_copies(name):
    """Create any missing or outdated copies; return their widths."""
    master = PHOTOS / f"{name}.jpg"
    with Image.open(master) as im:
        im = ImageOps.exif_transpose(im)
        widths = [w for w in WIDTHS if w < im.width]
        if len(widths) < len(WIDTHS):
            widths.append(min(im.width, WIDTHS[-1]))
        for w in widths:
            out = WEB / f"{name}-{w}.webp"
            if out.exists() and out.stat().st_mtime >= master.stat().st_mtime:
                continue
            small = im.convert("RGB").resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            small.save(out, "WEBP", quality=80 if w <= 1200 else 75, method=6,
                       icc_profile=im.info.get("icc_profile"))
    return widths


def main():
    WEB.mkdir(exist_ok=True)
    used = set()

    def rewrite(m):
        name, rest = m[1], m[2]
        widths = make_copies(name)
        used.update(f"{name}-{w}.webp" for w in widths)
        rest = re.sub(r'\s+srcset="[^"]*"', "", rest)
        if " sizes=" not in rest:
            rest = ' sizes="100vw"' + rest
        url = f"assets/photos/web/{name}-"
        srcset = ", ".join(f"{url}{w}.webp {w}w" for w in widths)
        default = max(w for w in widths if w <= 1200)
        return f'<img src="{url}{default}.webp" srcset="{srcset}"{rest}>'

    for page in sorted(ROOT.glob("*.html")):
        old = page.read_bytes().decode("utf-8")
        new = IMG.sub(rewrite, old)
        if new != old:
            page.write_bytes(new.encode("utf-8"))
            print("updated", page.name)
    for f in WEB.glob("*.webp"):
        if f.name not in used:
            print("no longer used:", f.relative_to(ROOT))


if __name__ == "__main__":
    main()
