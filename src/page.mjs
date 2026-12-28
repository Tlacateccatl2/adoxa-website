import fs from 'node:fs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const WORD = fs.readFileSync(new URL('./wordmark.txt', import.meta.url), 'utf8').trim();
const cells = [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => (r * 3 + c < 4 ? `<rect x="${c * 11}" y="${r * 11}" width="8" height="8" rx="2" fill="currentColor"/>` : `<rect x="${c * 11 + 0.6}" y="${r * 11 + 0.6}" width="6.8" height="6.8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/>`))).join('');
const logo = `<svg class="logo" viewBox="0 0 122 30" width="106" height="26" role="img" aria-label="Adoxa">${cells}<path transform="translate(43 2.6) scale(.0255)" d="${WORD}" fill="currentColor"/></svg>`;
const arrow = '<svg class="arrow" viewBox="0 0 20 12" width="20" height="12" aria-hidden="true"><path d="M1 6h17M13 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
const NAMES = ['lumo', 'zuzu', 'mori', 'ziggy', 'leo', 'kai', 'maya', 'sora'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const at = (t, slug = '') => (slug ? `${t.path}${slug}` : t.path);
const live = (cfg) => Boolean(cfg.appStoreUrl || cfg.googlePlayUrl);

const stores = (t, cfg) => {
  const link = (url, label, soon) => (url ? `<a class="btn light" href="${esc(url)}">${label}</a>` : `<span class="btn line">${soon}</span>`);
  return `<div class="stores">${link(cfg.appStoreUrl, t.ios, t.iosSoon)}${link(cfg.googlePlayUrl, t.android, t.androidSoon)}</div>`;
};

/** The hero's picture: a crop of the calendar, with one week lit. */
const crop = () => {
  const S = 46, P = 58, C = 13, R = 14, now = 6 * C + 8;
  let out = '';
  for (let i = 0; i < C * R; i++) {
    const x = (i % C) * P + 1, y = Math.floor(i / C) * P + 1;
    out += i < now ? `<rect x="${x}" y="${y}" width="${S}" height="${S}" rx="9" fill="#fff" fill-opacity=".13"/>` : i === now ? `<rect x="${x}" y="${y}" width="${S}" height="${S}" rx="9" fill="#fff"/>` : `<rect x="${x}" y="${y}" width="${S}" height="${S}" rx="9" fill="none" stroke="#fff" stroke-opacity=".26"/>`;
  }
  return `<svg class="crop" viewBox="0 0 ${C * P} ${R * P}" aria-hidden="true">${out}</svg>`;
};

const sect = (n, label) => `<p class="mono idx"><span>${String(n).padStart(3, '0')}</span>${label}</p>`;

function shell({ t, lang, cfg, slug = '', title, desc, main, cls = '', scripts = '', noindex = false }) {
  const url = `${cfg.origin}${at(t, slug)}`;
  const en = `${cfg.origin}/${slug}`, es = `${cfg.origin}/es/${slug}`;
  const other = lang === 'en' ? `/es/${slug}` : `/${slug}`;
  const langs = lang === 'en' ? `<b aria-current="true">EN</b><i>/</i><a href="${other}" hreflang="es" lang="es" aria-label="Español">ES</a>` : `<a href="${other}" hreflang="en" lang="en" aria-label="English">EN</a><i>/</i><b aria-current="true">ES</b>`;
  const home = slug || noindex ? t.path : '';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0B1014">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/touch.png">
<link rel="preload" href="/fonts/newsreader-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">${noindex ? '\n<meta name="robots" content="noindex">' : `
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="es" href="${es}">
<link rel="alternate" hreflang="x-default" href="${en}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${cfg.origin}/img/share-${lang}.jpg">
<meta name="twitter:card" content="summary_large_image">`}
</head>
<body class="${cls}">
<a class="skip" href="#main">${t.skip}</a>
<header class="bar">
<a href="${t.path}">${logo}</a>
<nav aria-label="${t.menu}">${t.nav.map(([id, x]) => `<a href="${home}#${id}">${x}</a>`).join('')}<a href="${at(t, 'support')}"${slug === 'support' ? ' aria-current="page"' : ''}>${t.ls}</a></nav>
<div class="langs mono" role="group" aria-label="${t.langLabel}">${langs}</div>
<a class="btn" href="${home}#${live(cfg) ? 'get' : 'weeks'}">${live(cfg) ? t.get : t.see}</a>
</header>
<main id="main">
${main}
</main>
<footer class="sky foot">
<div class="wrap">
${cls === 'home' ? `<section class="end" id="get"><h2>${t.endH}</h2><p>${t.endP}</p>${stores(t, cfg)}</section>` : ''}
<div class="cols">
<div><p class="mono">${t.foot.app}</p>${t.nav.map(([id, x]) => `<a href="${home}#${id}">${x}</a>`).join('')}</div>
<div><p class="mono">${t.foot.help}</p><a href="${at(t, 'support')}">${t.ls}</a><a href="${at(t, 'delete-data')}">${t.del}</a><a href="mailto:contact@martifexlabs.com">${t.mail}</a></div>
<div><p class="mono">${t.foot.legal}</p><a href="${at(t, 'privacy')}">${t.lp}</a><a href="${at(t, 'terms')}">${t.lt}</a></div>
<div><p class="mono">${t.foot.more}</p><a href="${cfg.shopUrl}">${t.shop}</a><a href="https://martifexlabs.com/">Martifex Labs</a></div>
</div>
<p class="made">${t.made}</p>
</div>
</footer>
${scripts}</body>
</html>
`;
}

export function homePage(lang, t, cfg, countries) {
  const col = lang === 'en' ? 3 : 4;
  const opts = [...countries].sort((a, b) => (a[0] === 'XX') - (b[0] === 'XX') || a[col].localeCompare(b[col], lang)).map((c) => `<option value="${c[0]}">${esc(c[col])}</option>`).join('');
  const data = JSON.stringify({ lang, t: { ...t.js, note: t.note, noteWorld: t.noteWorld, example: t.example, moods: t.moods, lived: t.lived, sleep: t.sleep, phone: t.phone, free: t.free }, countries: Object.fromEntries(countries.map((c) => [c[0], [c[1], c[2], c[col]]])) }).replace(/</g, '\\u003c');
  const [[, nWeeks], [, nPals], [, nApp], [, nPlans]] = t.nav;
  const main = `<section class="sky hero">
${crop()}
<div class="wrap">
<p class="mono">${t.soon}</p>
<h1>${t.h1}</h1>
<p class="lede">${t.lede}</p>
<form id="start" class="ask" novalidate><label for="bday0"><span>${t.bday}</span><input id="bday0" type="date" min="1910-01-01" autocomplete="off"></label><button class="btn">${t.see}${arrow}</button></form>
</div>
</section>

<section class="wrap row" id="weeks">
<div class="side">
${sect(1, nWeeks)}
<form id="life" autocomplete="off" novalidate>
<label for="bday">${t.bday}<input id="bday" type="date" min="1910-01-01" aria-describedby="priv bad"></label>
<label for="born">${t.born}<select id="born">${opts}</select></label>
<label for="hours"><span>${t.hours}<output id="hoursOut" for="hours"></output></span><input id="hours" type="range" min="0" max="12" step="0.1" value="3.8"></label>
<p id="bad" class="bad" role="alert"></p>
<p id="priv" class="quiet">${t.private}</p>
</form>
</div>
<div class="body">
<h2 id="line" aria-live="polite"></h2>
<p id="sub" class="quiet"></p>
<div class="cal">
<ul class="legend"><li class="k-lived"><b id="nLived"></b><span>${t.lived}</span></li><li class="k-free"><b id="nFree"></b><span>${t.free}</span></li><li class="k-sleep"><b id="nSleep"></b><span>${t.sleep}</span></li><li class="k-phone"><b id="nPhone"></b><span>${t.phone}</span></li></ul>
<div class="gridbox"><canvas id="grid" role="img" aria-label="${esc(t.gridLabel)}"></canvas></div>
<div class="after"><button id="save" class="btn" type="button">${t.save}</button><p id="note" class="quiet"></p></div>
</div>
</div>
</section>

<section class="wrap row" id="companions">
<div class="side">${sect(2, nPals)}</div>
<div class="body"><h2>${t.habitsH}</h2><p class="lede">${t.habitsP}</p></div>
<div class="picker" role="group" aria-label="${esc(t.pick)}">${NAMES.map((n, i) => `<button type="button" data-n="${n}" aria-pressed="${i === 0}"><img src="/c/${n}-okay.svg" alt="" width="34" height="34">${cap(n)}</button>`).join('')}</div>
<div class="demo">
<div class="sky stage"><img id="pal" src="/c/lumo-okay.svg" alt="" width="260" height="260"><p id="mood" aria-live="polite"></p></div>
<div class="day"><p class="mono">${t.today}</p>
${t.habits.map(([h, d], i) => `<label class="habit" for="h${i}"><input id="h${i}" type="checkbox"${i === 0 ? ' checked' : ''}><b>${h}</b><span>${d}</span></label>`).join('')}
<p class="quiet">${t.demo}</p></div>
</div>
</section>

<section class="wrap row" id="app">
<div class="side">${sect(3, nApp)}</div>
<div class="body"><h2>${t.insideH}</h2></div>
<dl class="list">${t.inside.map(([h, p]) => `<div><dt>${h}</dt><dd>${p}</dd></div>`).join('')}</dl>
</section>

<section class="wrap row" id="plans">
<div class="side">${sect(4, nPlans)}</div>
<div class="body"><h2>${t.priceH}</h2>
<div class="two"><div><h3>${t.freeT}</h3><p class="quiet">${t.freeP}</p><ul>${t.freeL.map((x) => `<li>${x}</li>`).join('')}</ul></div><div><h3>${t.premT}</h3><p class="quiet">${t.premP}</p><ul>${t.premL.map((x) => `<li>${x}</li>`).join('')}</ul></div></div></div>
</section>

<section class="wrap row wall" id="wall">
<div class="side">${sect(5, t.wall)}</div>
<div class="body"><h2>${t.posterH}</h2><p class="lede">${t.posterP}</p><a class="btn line" href="${cfg.shopUrl}">${t.posterA}${arrow}</a></div>
<img src="/img/poster.webp" alt="${esc(t.posterAlt)}" width="960" height="1200" loading="lazy">
</section>

<section class="wrap row" id="questions">
<div class="side">${sect(6, t.faqH)}</div>
<div class="body faq">${t.faq.map(([q, r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('')}</div>
</section>`;
  return shell({ t, lang, cfg, title: t.title, desc: t.desc, main, cls: 'home', scripts: `<script type="application/json" id="data">${data}</script>\n<script src="/app.js" defer></script>\n` });
}

const banner = (eyebrow, title, under) => `<section class="sky banner"><div class="wrap"><p class="mono">${eyebrow}</p><h1>${title}</h1>${under}</div></section>`;

export function legalPage(lang, t, cfg, key, doc, desc, extra) {
  const toc = extra ? [...doc.toc, [extra[0], extra[1]]] : doc.toc;
  const main = `${banner(t.foot.legal, doc.title, `<p class="mono">${doc.updated}</p>`)}
<div class="wrap row doc">
<nav class="side" aria-label="${t.onPage}"><p class="mono">${t.onPage}</p><ul>${toc.map(([id, x]) => `<li><a href="#${id}">${x}</a></li>`).join('')}</ul></nav>
<article class="body prose">${doc.body}${extra ? `<hr><h2 id="${extra[0]}">${extra[1]}</h2>${extra[2]}` : ''}</article>
</div>`;
  return shell({ t, lang, cfg, slug: key, title: doc.title, desc, main, cls: 'plain' });
}

export function supportPage(lang, t, cfg, s) {
  const main = `${banner(s.eyebrow, s.title, `<p class="lede">${s.lede}</p>`)}
${s.groups.map(([name, qs], i) => `<section class="wrap row"><div class="side">${sect(i + 1, name)}</div><div class="body faq">${qs.map(([q, r]) => `<details><summary>${q}</summary><div class="prose">${r}</div></details>`).join('')}</div></section>`).join('\n')}
<section class="wrap row still"><div class="side"></div><div class="body"><h2>${s.still}</h2><p class="lede">${s.stillP}</p><a class="btn" href="mailto:contact@martifexlabs.com?subject=Adoxa">${s.write}${arrow}</a><p class="quiet">${s.security}</p></div></section>`;
  return shell({ t, lang, cfg, slug: 'support', title: `Adoxa: ${s.eyebrow.toLowerCase()}`, desc: s.desc, main, cls: 'plain' });
}

export function deletePage(lang, t, cfg, d) {
  const main = `${banner(d.eyebrow, d.title, `<p class="lede">${d.lede}</p>`)}
<section class="wrap row"><div class="side"></div><ol class="body steps">${d.steps.map((x) => `<li><span>${x}</span></li>`).join('')}</ol></section>
${d.sections.map(([h, x]) => `<section class="wrap row tight"><h2 class="side">${h}</h2><div class="body prose">${x}</div></section>`).join('\n')}`;
  return shell({ t, lang, cfg, slug: 'delete-data', title: `Adoxa: ${d.title.toLowerCase()}`, desc: d.desc, main, cls: 'plain' });
}

export const notFound = (t, cfg) => shell({ t, lang: 'en', cfg, title: 'Adoxa', desc: t.nf, noindex: true, cls: 'plain lost', main: banner('404', t.nf, `<p class="lede">${t.nfP}</p><a class="btn light" href="/">${t.nfA}</a>`) });
