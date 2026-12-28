# adoxa-website

The site for the Adoxa app at https://adoxa.app, in English (`/`) and Spanish (`/es/`). Static, no dependencies. The store is separate: https://shop.adoxa.app.

| Page | English | Spanish | Source |
|---|---|---|---|
| Home | `/` | `/es/` | `src/strings.mjs` |
| Privacy, terms | `/privacy`, `/terms` | `/es/privacy`, `/es/terms` | `src/legal/`, copied from the app repo |
| Support, delete your data | `/support`, `/delete-data` | `/es/support`, `/es/delete-data` | `src/help.mjs` |

- **Launch day:** put the store links in `site.config.json` (`appStoreUrl`, `googlePlayUrl`). "Coming soon" turns into download buttons, and the top button becomes "Get the app". Also update `soon` and the "When can I get it?" answer in `src/strings.mjs`.
- **Legal text:** never edit `src/legal/` by hand. Change the app repo, run `npm run legal` there, then here `node scripts/sync-legal.mjs <path to the app repo>`. The app itself still opens the copies on martifexlabs.com/adoxa. "About this website" at the end of the privacy page is in `src/help.mjs`.
- **When shields ship:** add them to the home page and to `src/help.mjs`. 1.0 doesn't have them, so neither mentions them.
- **Build:** `node build.mjs` writes `public/` and stops on a broken internal link. `node build.mjs --preview` also writes `preview/site.html`, every page in one file.
- **Link previews:** `scripts/share-images.py` renders `src/static/img/share-*.jpg`.
- **Deploys:** Cloudflare publishes every push to `main`.
- **Old store links** on adoxa.app (`/products/...`, `/collections/...`) are sent to the shop by `src/static/_redirects`.
- **Companions, country averages and the week maths** come from the app repo. The birthday is only used in the browser.
