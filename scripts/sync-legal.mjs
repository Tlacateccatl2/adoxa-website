// Copies the app's published legal text into src/legal/, so the site and the app never say different things.
// Usage: node scripts/sync-legal.mjs <path to the app repo>. Run `npm run legal` there first.
import fs from 'node:fs';
import path from 'node:path';

const app = process.argv[2];
if (!app) throw new Error('Give the path to the app repo.');
for (const [file, out] of [['privacy.html', 'privacy.en'], ['terms.html', 'terms.en'], ['es/privacy.html', 'privacy.es'], ['es/terms.html', 'terms.es']]) {
  const html = fs.readFileSync(path.join(app, 'site/adoxa', file), 'utf8');
  const pick = (re) => { const m = html.match(re); if (!m) throw new Error(`${file}: nothing matches ${re}`); return m[1]; };
  const article = pick(/<article class="doc">([\s\S]*?)<\/article>/);
  const doc = {
    title: article.match(/<h1>([\s\S]*?)<\/h1>/)[1],
    updated: article.match(/<p class="updated">([\s\S]*?)<\/p>/)[1],
    toc: [...article.match(/<nav class="toc"[\s\S]*?<\/nav>/)[0].matchAll(/<a href="#([^"]+)">([\s\S]*?)<\/a>/g)].map((m) => [m[1], m[2]]),
    body: article
      .replace(/<h1>[\s\S]*?<\/h1>/, '').replace(/<p class="updated">[\s\S]*?<\/p>/, '').replace(/<nav class="toc"[\s\S]*?<\/nav>/, '')
      .replace(/href="https:\/\/martifexlabs\.com\/adoxa\/((?:es\/)?(?:privacy|terms))"/g, 'href="/$1"').trim(),
  };
  fs.writeFileSync(new URL(`../src/legal/${out}.json`, import.meta.url), JSON.stringify(doc, null, 1) + '\n');
  console.log(out, doc.updated, doc.toc.length, 'sections');
}
