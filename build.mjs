// node build.mjs            writes the site to public/
// node build.mjs --preview  also writes preview/site.html: every page in one file you can click through
import fs from 'node:fs';
import { help } from './src/help.mjs';
import { deletePage, homePage, legalPage, notFound, supportPage } from './src/page.mjs';
import { strings } from './src/strings.mjs';

const here = (p) => new URL(p, import.meta.url);
const read = (p, enc = 'utf8') => fs.readFileSync(here(p), enc);
const cfg = JSON.parse(read('./site.config.json'));
const countries = JSON.parse(read('./src/countries.json'));
const legalDesc = {
  en: { privacy: 'What Adoxa keeps on your phone, the little it sends, who processes it and how to use your rights.', terms: 'The terms for using Adoxa: Premium, free trials, cancelling and your rights.' },
  es: { privacy: 'Lo que Adoxa guarda en tu teléfono, lo poco que envía, quién lo procesa y cómo ejercer tus derechos.', terms: 'Los términos para usar Adoxa: Premium, pruebas gratis, cómo cancelar y tus derechos.' },
};

const pages = {};
for (const lang of ['en', 'es']) {
  const t = strings[lang], h = help[lang];
  const legal = (k) => JSON.parse(read(`./src/legal/${k}.${lang}.json`));
  pages[t.path] = homePage(lang, t, cfg, countries);
  pages[`${t.path}privacy`] = legalPage(lang, t, cfg, 'privacy', legal('privacy'), legalDesc[lang].privacy, h.site);
  pages[`${t.path}terms`] = legalPage(lang, t, cfg, 'terms', legal('terms'), legalDesc[lang].terms);
  pages[`${t.path}support`] = supportPage(lang, t, cfg, h.support);
  pages[`${t.path}delete-data`] = deletePage(lang, t, cfg, h.del);
}

const out = here('./public/');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(here('./src/static/'), out, { recursive: true });
fs.mkdirSync(new URL('es/', out));
for (const [path, html] of Object.entries(pages)) fs.writeFileSync(new URL(`.${path.endsWith('/') ? `${path}index` : path}.html`, out), html);
fs.writeFileSync(new URL('404.html', out), notFound(strings.en, cfg));
fs.writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(pages).map((p) => `<url><loc>${cfg.origin}${p}</loc></url>`).join('')}</urlset>\n`);

// Every internal link must lead to a page or section that exists.
for (const [from, html] of Object.entries(pages)) {
  for (const [, href] of html.matchAll(/href="([/#][^"]*)"/g)) {
    const [p, id] = href.split('#');
    const target = p ? pages[p] : html;
    const isFile = p && fs.existsSync(new URL(`.${p}`, out)) && !p.endsWith('/');
    if (!target && !isFile) throw new Error(`${from}: broken link ${href}`);
    if (target && id && !target.includes(`id="${id}"`)) throw new Error(`${from}: no section for ${href}`);
  }
}

if (process.argv.includes('--preview')) {
  const types = { svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', woff2: 'font/woff2' };
  const uri = (p) => `data:${types[p.split('.').pop()]};base64,${read('./src/static' + p, 'base64')}`;
  const js = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
  const css = read('./src/static/style.css').replace(/url\((\/[^)]+)\)/g, (_, p) => `url(${uri(p)})`);
  const pals = Object.fromEntries(fs.readdirSync(here('./src/static/c/')).map((f) => [f.slice(0, -4), uri('/c/' + f)]));
  const slim = Object.fromEntries(Object.entries(pages).map(([p, h]) => [p, h.replace(/<link rel="(preload|icon|apple-touch-icon)"[^>]*>\n?/g, '').replace('<link rel="stylesheet" href="/style.css">', '<!--css-->').replace('<script src="/app.js" defer></script>', '<!--app-->')]));
  // Runs inside each page: links go to the frame around it, which swaps the page.
  const nav = `addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');if(h[0]==='#'){e.preventDefault();document.getElementById(h.slice(1))?.scrollIntoView({behavior:'smooth'})}else if(h[0]==='/'){e.preventDefault();parent.postMessage({go:h},'*')}else a.target='_blank'})`;
  fs.mkdirSync(here('./preview/'), { recursive: true });
  fs.writeFileSync(here('./preview/site.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Adoxa site preview</title><style>html,body,iframe{margin:0;width:100%;height:100%;border:0;display:block}body{overflow:hidden;background:#0B1014}</style></head><body><iframe id="f" title="Preview"></iframe><script>
const P=${js(slim)},CSS=${js(css)},APP=${js(read('./src/static/app.js'))},PALS=${js(pals)},POSTER=${js(uri('/img/poster.webp'))},NAV=${js(nav)},f=document.getElementById('f'),E='</'+'script>';
function go(h){const [p,id]=h.split('#');let x=P[p];if(!x)return;x=x.replace('<!--css-->',()=>'<style>'+CSS+'</style>').replace(/src="\\/c\\/([a-z-]+)\\.svg"/g,(_,n)=>'src="'+PALS[n]+'"').replace('/img/poster.webp',()=>POSTER).replace('<!--app-->',()=>'<script>window.__pals='+JSON.stringify(PALS)+E+'<script>'+APP+E).replace('</body>',()=>'<script>'+NAV+(id?';document.getElementById('+JSON.stringify(id)+')?.scrollIntoView()':'')+E+'</body>');f.srcdoc=x}
addEventListener('message',e=>{if(e.source===f.contentWindow&&typeof e.data?.go==='string')go(e.data.go)});go('/');
</script></body></html>`);
}
console.log(Object.keys(pages).length + ' pages');
