"""Makes the 1200x630 social share images in public/og/ (one per indexable page).

Run after `yarn build`, when page titles change or pages are added:
    python3 scripts/generate-og-images.py
Needs: pip install playwright && playwright install chromium
It reads each page's title and description from dist/*.html, so the images
always say what the page's own <title> says.
"""
import base64, html, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent
dist, out = root / "dist", root / "public" / "og"
out.mkdir(parents=True, exist_ok=True)
logo = "data:image/png;base64," + base64.b64encode((root / "public/logo3.png").read_bytes()).decode()

def pages():
    for f in sorted(dist.rglob("*.html")):
        h = f.read_text()
        canon = re.search(r'<link rel="canonical" href="https://nakka\.in([^"]*)"', h)
        title = re.search(r"<title>(.*?)</title>", h)
        if not (canon and title and 'id="root"><' in h):
            continue
        path = canon.group(1)
        # pages that share a canonical (e.g. /pricing -> /product) share an image
        if "/" + str(f.relative_to(dist)).removesuffix(".html") != path:
            continue
        yield path, html.unescape(title.group(1))

TEMPLATE = """<html><body style="margin:0;width:1200px;height:630px;box-sizing:border-box;padding:72px;
background:linear-gradient(135deg,#eaf3ff 0%,#f4f0ff 60%,#efe6ff 100%);font-family:'Times New Roman',Times,serif;
display:flex;flex-direction:column;justify-content:space-between;color:#171b26">
<div style="display:flex;align-items:center;gap:20px"><img src="{logo}" width="72" height="72" style="border-radius:50%">
<span style="font-size:44px;font-weight:700;letter-spacing:-0.5px">Nakka</span></div>
<div style="font-size:{size}px;line-height:1.12;font-weight:700;letter-spacing:-1.5px;max-width:1000px">{title}</div>
<div style="display:flex;justify-content:space-between;align-items:center;font-size:30px;color:#45515f">
<span>AI coding agent for VS Code</span><span style="color:#006194;font-weight:700">nakka.in</span></div>
</body></html>"""

def clean(title):  # "Page title | Nakka" -> "Page title"
    return re.sub(r"\s*[|—-]\s*Nakka( Blog)?$", "", title).strip()

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    count = 0
    for path, title in pages():
        text = "Nakka — AI Coding Agent for VS Code" if path == "/product" else clean(title)
        size = 76 if len(text) < 45 else 62 if len(text) < 75 else 52
        page.set_content(TEMPLATE.format(logo=logo, title=html.escape(text), size=size))
        slug = path.strip("/").replace("/", "-") or "home"
        page.screenshot(path=str(out / f"{slug}.png"))
        count += 1
    browser.close()
print(f"wrote {count} images to {out}")
