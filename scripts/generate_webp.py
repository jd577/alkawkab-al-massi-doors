#!/usr/bin/env python3
"""Create WebP copies/variants from the site's original JPEG photos.

JPEG originals are never changed and remain as picture fallbacks. Product
photos get 480w/800w responsive variants where their original width permits;
the full-size WebP is kept for larger displays. A 400w logo variant is made
for the header/footer. Requires Pillow:
    python3 -m pip install Pillow
Run from any directory with: python3 scripts/generate_webp.py
"""
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
image_root = ROOT / "assets" / "images"
files = sorted(image_root.rglob("*.jpg"))
if not files:
    raise SystemExit(f"No JPEG photographs found under {image_root}")


def save_webp(image: Image.Image, destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    image.save(destination, "WEBP", quality=82, method=6)


def resized_copy(image: Image.Image, max_width: int) -> Image.Image:
    if image.width <= max_width:
        return image.copy()
    height = round(image.height * max_width / image.width)
    return image.resize((max_width, height), Image.Resampling.LANCZOS)


for source in files:
    destination = source.with_suffix(".webp")
    with Image.open(source) as opened:
        image = ImageOps.exif_transpose(opened).convert("RGB")
        save_webp(image, destination)
        if source.parent.name == "doors":
            for target_width in (480, 800):
                if image.width > target_width:
                    variant = source.with_name(f"{source.stem}-{target_width}w.webp")
                    save_webp(resized_copy(image, target_width), variant)
        print(f"{source.relative_to(ROOT)} -> {destination.relative_to(ROOT)}")

# The original 1600px square logo remains untouched as a fallback.
logo = ROOT / "assets" / "logo" / "al-kawkab-al-massi-logo.jpg"
if logo.is_file():
    with Image.open(logo) as opened:
        image = ImageOps.exif_transpose(opened).convert("RGB")
        save_webp(image, logo.with_suffix(".webp"))
        save_webp(resized_copy(image, 400), logo.with_name(f"{logo.stem}-400w.webp"))
    print(f"{logo.relative_to(ROOT)} -> WebP full-size and 400w versions")

print(f"Created WebP files for {len(files)} photographs; all source JPEGs were preserved.")
