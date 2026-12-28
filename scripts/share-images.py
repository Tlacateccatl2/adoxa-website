# Renders the link-preview images (src/static/img/share-*.jpg) from the site's own styles. Needs Playwright, Pillow and a running `wrangler dev --port 8799`.
import asyncio, io, pathlib
from PIL import Image
from playwright.async_api import async_playwright
OUT = pathlib.Path(__file__).parent.parent / 'src/static/img'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 1200, 'height': 630})
        for lang, path in (('en', '/'), ('es', '/es/')):
            await pg.goto('http://localhost:8799' + path)
            await pg.add_style_tag(content='.bar,.ask,.hero .mono,.skip{display:none!important}.hero{min-height:630px;padding-block:72px}.hero h1{font-size:112px;margin:0 0 26px}.hero .lede{font-size:27px;max-width:26em}')
            await pg.wait_for_timeout(600)
            shot = await pg.screenshot(clip={'x': 0, 'y': 0, 'width': 1200, 'height': 630})
            Image.open(io.BytesIO(shot)).convert('RGB').save(OUT / f'share-{lang}.jpg', quality=86)
        await b.close()
asyncio.run(main())
