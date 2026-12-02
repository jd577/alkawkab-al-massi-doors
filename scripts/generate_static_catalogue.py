#!/usr/bin/env python3
"""Regenerate the crawlable product-card HTML from js/products.js.

Run from any directory with:
    python3 scripts/generate_static_catalogue.py

Requires Node.js (the site already uses JavaScript; no npm packages needed).
"""
from __future__ import annotations

import html
import json
import re
import subprocess
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
START = "<!-- STATIC_PRODUCTS_START -->"
END = "<!-- STATIC_PRODUCTS_END -->"


def load_products() -> list[dict]:
    command = (
        "global.window = {}; "
        "require('./js/products.js'); "
        "process.stdout.write(JSON.stringify(window.DOOR_CATALOGUE.products));"
    )
    result = subprocess.run(
        ["node", "-e", command],
        cwd=ROOT,
        check=True,
        capture_output=True,
        text=True,
    )
    products = json.loads(result.stdout)
    if not isinstance(products, list) or not products:
        raise SystemExit("No products were read from js/products.js")
    return products


def card(product: dict) -> str:
    esc = lambda value: html.escape(str(value), quote=True)
    image = str(product["image"])
    webp_path = Path(image).with_suffix(".webp")
    webp = str(webp_path).replace("\\", "/")
    image_width = int(product["imageWidth"])
    sources = []
    for target_width in (480, 800):
        variant = webp_path.with_name(f"{webp_path.stem}-{target_width}w.webp")
        if image_width > target_width:
            sources.append(f"{esc(variant.as_posix())} {target_width}w")
    sources.append(f"{esc(webp)} {image_width}w")
    source_set = ", ".join(sources)
    card_sizes = "(max-width: 600px) calc(100vw - 2rem), (max-width: 1000px) calc(50vw - 2rem), (max-width: 1100px) calc(33vw - 2rem), 390px"
    price = str(product["price"])
    if product.get("priceNote"):
        price += " " + str(product["priceNote"])
    message = quote(str(product["inquiryMessage"]), safe="~()*!.'-_")
    product_id = esc(product["id"])
    name = esc(product["name"])
    return f'''<article class="product-card" id="{product_id}" data-product-id="{product_id}">
  <div class="product-card__media">
    <picture class="product-card__picture">
      <source srcset="{source_set}" sizes="{card_sizes}" type="image/webp">
      <img src="{esc(image)}" alt="{esc(product['alt'])}" width="{image_width}" height="{int(product['imageHeight'])}" loading="lazy" decoding="async">
    </picture>
    <span class="product-card__tag">{esc(product['category'])}</span>
  </div>
  <div class="product-card__body">
    <h3>{name}</h3>
    <p class="product-card__price">{esc(price)}</p>
    <p class="product-card__size">Size: {esc(product['size'])}</p>
    <p class="product-card__description">{esc(product['description'])}</p>
    <div class="product-card__actions">
      <button type="button" class="btn btn--small btn--dark" data-action="details" data-product-id="{product_id}">View Details</button>
      <a href="contact.html" class="btn btn--small btn--gold" aria-label="Request a quote for {name} through the contact form">Request a Quote</a>
      <a href="https://wa.me/971582360038?text={message}" class="btn btn--small btn--outline-dark" target="_blank" rel="noopener noreferrer" aria-label="Send a WhatsApp inquiry about {name}">WhatsApp Inquiry</a>
    </div>
  </div>
</article>'''


def replace_cards(filename: str, grid_id: str, products: list[dict]) -> None:
    path = ROOT / filename
    source = path.read_text(encoding="utf-8")
    open_tag = f'<div class="product-grid" id="{grid_id}">'
    if source.count(open_tag) != 1 or source.count(START) != 1 or source.count(END) != 1:
        raise SystemExit(f"Could not find one marked product grid ({grid_id}) in {filename}")

    opening_end = source.index(open_tag) + len(open_tag)
    marker_start = source.index(START, opening_end)
    marker_end = source.index(END, marker_start) + len(END)
    close_start = source.index("</div>", marker_end)
    close_end = close_start + len("</div>")
    indent_start = source.rfind("\n", marker_end, close_start) + 1
    close_indent = source[indent_start:close_start]
    if close_indent.strip():
        raise SystemExit(f"Unexpected markup after product marker in {filename}")

    chosen = [p for p in products if p.get("featured")] if grid_id == "featured-products-grid" else products
    rendered = "\n" + START + "\n" + "\n".join(card(p) for p in chosen) + "\n" + END
    output = source[:opening_end] + rendered + "\n" + close_indent + "</div>" + source[close_end:]
    path.write_text(output, encoding="utf-8")


def main() -> None:
    products = load_products()
    replace_cards("index.html", "featured-products-grid", products)
    replace_cards("doors.html", "all-products-grid", products)
    print(f"Generated {sum(bool(p.get('featured')) for p in products)} home cards and {len(products)} catalogue cards from js/products.js.")


if __name__ == "__main__":
    main()
