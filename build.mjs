// node build.mjs            writes the site to public/
// node build.mjs --preview  also writes preview/{en,es}.html, one self-contained file each
import fs from 'node:fs';
import { strings } from './src/strings.mjs';
import { notFound, page } from './src/page.mjs';

const read = (p, enc = 'utf8') => fs.readFileSync(new URL(p, import.meta.url), enc);
const cfg = JSON.parse(read('./site.config.json'));
const countries = JSON.parse(read('./src/countries.json'));
const out = new URL('./public/', import.meta.url);
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(new URL('./src/static/', import.meta.url), out, { recursive: true });
fs.mkdirSync(new URL('es/', out));
const html = { en: page('en', strings.en, cfg, countries), es: page('es', strings.es, cfg, countries) };
fs.writeFileSync(new URL('index.html', out), html.en);
fs.writeFileSync(new URL('es/index.html', out), html.es);
fs.writeFileSync(new URL('404.html', out), notFound(strings.en, cfg));
fs.writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${cfg.origin}/</loc></url><url><loc>${cfg.origin}/es/</loc></url></urlset>\n`);

if (process.argv.includes('--preview')) {
  const types = { svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2' };
  const uri = (p) => `data:${types[p.split('.').pop()]};base64,${read('./src/static' + p, 'base64')}`;
  const pals = Object.fromEntries(fs.readdirSync(new URL('./src/static/c/', import.meta.url)).map((f) => [f.slice(0, -4), uri('/c/' + f)]));
  fs.mkdirSync(new URL('./preview/', import.meta.url), { recursive: true });
  for (const [lang, h] of Object.entries(html)) {
    const css = read('./src/static/style.css').replace(/url\((\/[^)]+)\)/g, (_, p) => `url(${uri(p)})`);
    const one = h
      .replace(/<link rel="(preload|icon|apple-touch-icon)"[^>]*>\n?/g, '')
      .replace('<link rel="stylesheet" href="/style.css">', () => `<style>${css}</style>`)
      .replace(/src="(\/(?:c|img)\/[^"]+)"/g, (_, p) => `src="${uri(p)}"`)
      .replace('<script src="/app.js" defer></script>', () => `<script>window.__pals=${JSON.stringify(pals)}</script><script>${read('./src/static/app.js')}</script>`);
    fs.writeFileSync(new URL(`./preview/${lang}.html`, import.meta.url), one);
  }
}
