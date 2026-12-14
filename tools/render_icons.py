"""Render the PNG app icons from icon.svg with headless Chrome (Playwright).

Run after changing icon.svg:
    C:/Python/Python312/python.exe tools/render_icons.py

Writes icon-192.png, icon-512.png and icon-maskable-512.png (full-bleed,
no rounded corners, for Android adaptive icons).
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
svg = (ROOT / "icon.svg").read_text(encoding="utf-8")
maskable = svg.replace('rx="112"', 'rx="0"')

JOBS = [("icon-192.png", svg, 192), ("icon-512.png", svg, 512), ("icon-maskable-512.png", maskable, 512)]

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    for name, src, size in JOBS:
        page = browser.new_page(viewport={"width": size, "height": size})
        html = f'<html><body style="margin:0;background:transparent">{src.replace("<svg ", f"<svg width=\"{size}\" height=\"{size}\" ", 1)}</body></html>'
        page.set_content(html)
        page.screenshot(path=str(ROOT / name), omit_background=True, clip={"x": 0, "y": 0, "width": size, "height": size})
        page.close()
        print("wrote", name)
    browser.close()
