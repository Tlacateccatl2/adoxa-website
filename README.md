# adoxa-website

The landing page for the Adoxa app at https://adoxa.app, in English (`/`) and Spanish (`/es/`). Static, no dependencies. The store is separate: https://shop.adoxa.app.

- **Launch day:** put the store links in `site.config.json` (`appStoreUrl`, `googlePlayUrl`). "Coming soon" turns into download buttons. Also update the "When can I get it?" answer in `src/strings.mjs`.
- **Words:** `src/strings.mjs`, both languages. Claims follow the app repo's `docs/store/listing-1.0.md`.
- **Build:** `node build.mjs` writes `public/`. `node build.mjs --preview` also writes one-file previews to `preview/`.
- **Old store links** on adoxa.app (`/products/…`, `/collections/…`) are sent to the shop by `src/static/_redirects`.
- **Companions, country averages and the week maths** come from the app repo. The birthday is only used in the browser.
