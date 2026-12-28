const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mark = `<svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true">${[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => (r * 3 + c < 4 ? `<rect x="${c * 11}" y="${r * 11}" width="8" height="8" rx="2" fill="currentColor"/>` : `<rect x="${c * 11 + 0.6}" y="${r * 11 + 0.6}" width="6.8" height="6.8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/>`))).join('')}</svg>`;
const NAMES = ['lumo', 'zuzu', 'mori', 'ziggy', 'leo', 'kai', 'maya', 'sora'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

const stores = (t, cfg) => {
  const link = (url, label, soon) => (url ? `<a class="btn" href="${esc(url)}">${label}</a>` : `<span class="soon">${soon}</span>`);
  return `<div class="stores">${link(cfg.appStoreUrl, t.ios, t.iosSoon)}${link(cfg.googlePlayUrl, t.android, t.androidSoon)}</div>`;
};

const art = (t) => [
  `<svg viewBox="0 0 320 200" aria-hidden="true"><circle cx="160" cy="100" r="78" fill="none" stroke="var(--tile)" stroke-width="12"/><circle cx="160" cy="100" r="78" fill="none" stroke="var(--accent)" stroke-width="12" stroke-linecap="round" stroke-dasharray="306 490" transform="rotate(-90 160 100)"/><text x="160" y="114" text-anchor="middle" class="big">25:00</text></svg>`,
  `<svg viewBox="0 0 320 200" aria-hidden="true">${[62, 100, 40, 128, 84, 150, 112].map((h, i) => `<rect x="${31 + i * 38}" y="${180 - h}" width="24" height="${h}" rx="6" fill="${i === 5 ? 'var(--accent)' : 'var(--good)'}"/>`).join('')}<path d="M24 188H296" stroke="var(--line2)" stroke-width="2"/></svg>`,
  `<svg viewBox="0 0 320 200" aria-hidden="true"><rect x="24" y="30" width="272" height="140" rx="30" fill="var(--tile)"/><text x="48" y="94" class="big">2,252</text><text x="48" y="122" class="small">${esc(t.left)}</text>${[0, 1, 2].map((i) => `<circle cx="246" cy="${66 + i * 34}" r="11" fill="${i < 2 ? 'var(--good)' : 'none'}" stroke="${i < 2 ? 'var(--good)' : 'var(--outline)'}" stroke-width="2.5"/>${i < 2 ? `<path d="M241 ${66 + i * 34}l4 4 7-8" fill="none" stroke="#0D0E11" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`).join('')}</svg>`,
];

const head = (t, lang, cfg, extra = '') => `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="theme-color" content="#0D0E11">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/touch.png">
<link rel="preload" href="/fonts/jakarta-Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">${extra}
</head>`;

const top = (t) => `<header class="top"><a class="brand" href="${t.path}">${mark}<span>Adoxa</span></a><nav><a href="SHOP">${t.shop}</a><a href="${t.other}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.otherName}</a></nav></header>`;

export function page(lang, t, cfg, countries) {
  const og = `
<link rel="canonical" href="${cfg.origin}${t.path}">
<link rel="alternate" hreflang="en" href="${cfg.origin}/">
<link rel="alternate" hreflang="es" href="${cfg.origin}/es/">
<link rel="alternate" hreflang="x-default" href="${cfg.origin}/">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${cfg.origin}${t.path}">
<meta property="og:image" content="${cfg.origin}/img/og-${lang}.png">
<meta name="twitter:card" content="summary_large_image">`;
  const col = lang === 'en' ? 3 : 4;
  const opts = [...countries].sort((a, b) => (a[0] === 'XX') - (b[0] === 'XX') || a[col].localeCompare(b[col], lang)).map((c) => `<option value="${c[0]}">${esc(c[col])}</option>`).join('');
  const data = JSON.stringify({ lang, t: { ...t.js, note: t.note, noteWorld: t.noteWorld, example: t.example, moods: t.moods, lived: t.lived, sleep: t.sleep, phone: t.phone, free: t.free }, countries: Object.fromEntries(countries.map((c) => [c[0], [c[1], c[2], c[col]]])) }).replace(/</g, '\\u003c');
  const a = art(t);
  return `${head(t, lang, cfg, og)}
<body>
<a class="skip" href="#main">${t.skip}</a>
${top(t)}
<main id="main">
<section class="hero">
<div class="say">
<h1>${t.h1}</h1>
<p class="lede">${t.lede}</p>
<form id="life" autocomplete="off" novalidate>
<label for="bday">${t.bday}<input id="bday" type="date" min="1910-01-01" aria-describedby="priv bad"></label>
<label for="born">${t.born}<select id="born">${opts}</select></label>
<label class="wide" for="hours"><span>${t.hours}<output id="hoursOut" for="hours"></output></span><input id="hours" type="range" min="0" max="12" step="0.1" value="3.8"></label>
<p id="bad" class="bad" role="alert"></p>
<p id="priv" class="quiet">${t.private}</p>
</form>
${cfg.appStoreUrl || cfg.googlePlayUrl ? stores(t, cfg) : `<p class="status">${t.soon}</p>`}
</div>
<div class="see">
<p id="line" class="line" aria-live="polite"></p>
<p id="sub" class="quiet"></p>
<ul class="legend"><li class="k-lived"><b id="nLived"></b>${t.lived}</li><li class="k-sleep"><b id="nSleep"></b>${t.sleep}</li><li class="k-phone"><b id="nPhone"></b>${t.phone}</li><li class="k-free"><b id="nFree"></b>${t.free}</li></ul>
<canvas id="grid" role="img" aria-label="${esc(t.gridLabel)}"></canvas>
<div class="after"><p id="note" class="quiet"></p><button id="save" class="btn ghost" type="button">${t.save}</button></div>
</div>
</section>

<section class="pals">
<div class="in">
<div>
<h2>${t.habitsH}</h2>
<p>${t.habitsP}</p>
<div class="picker" role="group" aria-label="${esc(t.pick)}">${NAMES.map((n, i) => `<button type="button" data-n="${n}" aria-pressed="${i === 0}"><img src="/c/${n}-okay.svg" alt="" width="52" height="52">${cap(n)}</button>`).join('')}</div>
</div>
<div class="card">
<img id="pal" src="/c/lumo-okay.svg" alt="" width="220" height="220">
<p id="mood" aria-live="polite"></p>
<h3>${t.today}</h3>
${t.habits.map(([h, d], i) => `<label class="habit" for="h${i}"><input id="h${i}" type="checkbox"${i === 0 ? ' checked' : ''}><span><b>${h}</b>${d}</span></label>`).join('')}
<p class="quiet">${t.demo}</p>
</div>
</div>
</section>

<section class="in inside">
<h2>${t.insideH}</h2>
<div class="three">${t.inside.map(([h, p], i) => `<div>${a[i]}<h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
<p class="more">${t.more}</p>
</section>

<section class="in price">
<h2>${t.priceH}</h2>
<div class="two"><div><h3>${t.freeT}</h3><p>${t.freeP}</p><ul>${t.freeL.map((x) => `<li>${x}</li>`).join('')}</ul></div><div><h3>${t.premT}</h3><p>${t.premP}</p><ul>${t.premL.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>
</section>

<section class="wall"><div class="in"><img src="/img/poster.webp" alt="${esc(t.posterAlt)}" width="960" height="1200" loading="lazy"><div><h2>${t.posterH}</h2><p>${t.posterP}</p><a class="btn" href="SHOP">${t.posterA}</a></div></div></section>

<section class="in faq"><h2>${t.faqH}</h2><div>${t.faq.map(([q, r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('')}</div></section>

<section class="end" id="get"><h2>${t.endH}</h2><p>${t.endP}</p>${stores(t, cfg)}</section>
</main>
<footer class="in"><p>${t.made}</p><nav><a href="${t.legal}${t.privacy}">${t.lp}</a><a href="${t.legal}${t.terms}">${t.lt}</a><a href="${t.support}">${t.ls}</a><a href="mailto:contact@martifexlabs.com">contact@martifexlabs.com</a></nav></footer>
<script type="application/json" id="data">${data}</script>
<script src="/app.js" defer></script>
</body>
</html>
`.replaceAll('"SHOP"', `"${cfg.shopUrl}"`);
}

export const notFound = (t, cfg) => `${head({ ...t, title: 'Adoxa' }, 'en', cfg, '\n<meta name="robots" content="noindex">')}
<body>${top(t)}<main class="end"><h1>${t.nf}</h1><p>${t.nfP}</p><a class="btn" href="/">${t.nfA}</a></main></body></html>
`.replaceAll('"SHOP"', `"${cfg.shopUrl}"`);
