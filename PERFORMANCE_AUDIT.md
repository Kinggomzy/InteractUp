# Performance audit and tracker

Branch `perf/optimisation`. Measured 2026-12-19 against the production build served by `astro preview`, using Lighthouse 12 (mobile = default simulated slow 4G with 4x CPU; desktop = 10 Mbps, no CPU slowdown). Single runs vary by several points, so treat differences under about 5 points as noise. Medians of five runs are quoted where noted.

## Scope and what does not apply

This is a static Astro site with seven small React islands. There is no backend, database, API, authentication, CMS, admin area, background worker or multi-tenant service in the repository, so the backend, database, admin and infrastructure sections of the brief have nothing to optimise. Hosting is not configured; `public/_headers` covers Netlify and Cloudflare Pages only. Real-user (field) data does not exist yet, so all numbers are laboratory results.

## Route inventory (20 documents, all measured)

| Template | Routes | Rendering | Islands / scripts |
|---|---|---|---|
| Home | `/` | static | Three.js hero (lazy, after load and idle), 3D ring, sliders |
| Ecosystem template `[slug].astro` | booth, streak, matchmaker, gallery, committee, announcements, applications, impact, live-projects, nutrients, professionals, startup, immersion (13 pages) | static | SpeakBooth, StreakArena, LinkedInBuilder, Matchmaker (client:visible), lightbox, sliders |
| Standalone pages | immersion, initiatives, opportunities, partners, studio, campuses | static | CohortEstimator, OpportunityExplorer (client:load), PilotStudio (client:load), filters |
| 404 | `/404.html` | static | none |

Verified: 20 of 20 documents measured on mobile and desktop, plus axe on every page in light and dark at 1280 and 375 px.

## Results (baseline → after, single run)

Columns: Lighthouse performance, LCP ms, TBT ms, CLS, transferred KB, accessibility/best-practices/SEO after.

| Page | Perf | LCP | TBT | CLS | KB | A11y/BP/SEO |
|---|---|---|---|---|---|---|
| mobile  | 80 → 97 | 3659 → 2114 | 389 → 164 | 0 → 0 | 574 → 574 | 100/100/100 |
| mobile immersion/ | 99 → 99 | 2105 → 2105 | 0 → 0 | 0 → 0 | 195 → 195 | 100/100/100 |
| mobile initiatives/ | 89 → 95 | 3239 → 3007 | 22 → 0 | 0.122 → 0 | 589 → 589 | 100/100/100 |
| mobile opportunities/ | 85 → 97 | 4360 → 2508 | 50 → 53 | 0 → 0 | 1015 → 430 | 100/100/100 |
| mobile partners/ | 100 → 100 | 1805 → 1806 | 57 → 32 | 0 → 0 | 297 → 297 | 100/100/100 |
| mobile studio/ | 99 → 99 | 1985 → 1978 | 60 → 31 | 0 → 0 | 183 → 183 | 100/100/100 |
| mobile campuses/ | 100 → 99 | 1507 → 1504 | 48 → 104 | 0 → 0 | 111 → 111 | 100/100/100 |
| mobile announcements/ | 97 → 99 | 1662 → 1655 | 187 → 85 | 0 → 0 | 149 → 149 | 100/100/100 |
| mobile applications/ | 100 → 100 | 1731 → 1732 | 25 → 0 | 0 → 0 | 159 → 159 | 100/100/100 |
| mobile booth/ | 98 → 100 | 1807 → 1881 | 147 → 0 | 0 → 0 | 160 → 160 | 100/100/100 |
| mobile committee/ | 96 → 96 | 2724 → 2720 | 0 → 56 | 0 → 0 | 601 → 338 | 100/100/100 |
| mobile gallery/ | 98 → 99 | 2147 → 2113 | 81 → 0 | 0.022 → 0 | 739 → 354 | 100/100/100 |
| mobile impact/ | 98 → 99 | 2186 → 2254 | 78 → 0 | 0.021 → 0 | 242 → 242 | 100/100/100 |
| mobile live-projects/ | 97 → 100 | 1884 → 1806 | 190 → 0 | 0 → 0 | 170 → 170 | 100/100/100 |
| mobile matchmaker/ | 95 → 99 | 1959 → 1955 | 225 → 0 | 0 → 0 | 172 → 172 | 100/100/100 |
| mobile nutrients/ | 100 → 100 | 1880 → 1881 | 47 → 0 | 0 → 0 | 177 → 177 | 100/100/100 |
| mobile professionals/ | 99 → 99 | 1658 → 1658 | 99 → 82 | 0 → 0 | 145 → 145 | 100/100/100 |
| mobile startup/ | 100 → 100 | 1580 → 1580 | 41 → 0 | 0 → 0 | 139 → 139 | 100/100/100 |
| mobile streak/ | 100 → 100 | 1732 → 1730 | 25 → 0 | 0 → 0 | 131 → 131 | 100/100/100 |
| mobile 404.html | 100 → 100 | 1505 → 1428 | 9 → 4 | 0 → 0 | 108 → 108 | 100/100/69 |
| desktop  | 100 → 100 | 459 → 657 | 22 → 6 | 0 → 0 | 441 → 441 | 100/100/100 |
| desktop immersion/ | 100 → 100 | 446 → 484 | 0 → 0 | 0 → 0 | 195 → 195 | 100/100/100 |
| desktop initiatives/ | 100 → 100 | 472 → 451 | 0 → 0 | 0 → 0 | 473 → 473 | 100/100/100 |
| desktop opportunities/ | 100 → 100 | 547 → 524 | 0 → 0 | 0 → 0 | 1015 → 308 | 100/100/100 |
| desktop partners/ | 100 → 100 | 347 → 384 | 0 → 0 | 0 → 0 | 203 → 203 | 100/100/100 |
| desktop studio/ | 100 → 100 | 472 → 463 | 0 → 0 | 0 → 0 | 183 → 183 | 100/100/100 |
| desktop campuses/ | 100 → 100 | 368 → 381 | 0 → 0 | 0 → 0 | 111 → 111 | 100/100/100 |
| desktop announcements/ | 100 → 100 | 388 → 387 | 0 → 6 | 0 → 0 | 133 → 133 | 100/100/100 |
| desktop applications/ | 100 → 100 | 386 → 366 | 0 → 0 | 0 → 0 | 137 → 137 | 100/100/100 |
| desktop booth/ | 100 → 100 | 423 → 425 | 0 → 0 | 0 → 0 | 141 → 141 | 100/100/100 |
| desktop committee/ | 100 → 100 | 412 → 448 | 0 → 0 | 0 → 0 | 541 → 277 | 100/100/100 |
| desktop gallery/ | 100 → 100 | 453 → 451 | 0 → 0 | 0 → 0 | 727 → 681 | 100/100/100 |
| desktop impact/ | 100 → 100 | 426 → 426 | 0 → 0 | 0 → 0 | 174 → 174 | 100/100/100 |
| desktop live-projects/ | 100 → 100 | 387 → 386 | 0 → 0 | 0 → 0 | 142 → 142 | 100/100/100 |
| desktop matchmaker/ | 100 → 100 | 407 → 404 | 0 → 0 | 0 → 0 | 144 → 144 | 100/100/100 |
| desktop nutrients/ | 100 → 100 | 387 → 364 | 0 → 0 | 0 → 0 | 150 → 150 | 100/100/100 |
| desktop professionals/ | 100 → 100 | 386 → 385 | 0 → 0 | 0 → 0 | 132 → 132 | 100/100/100 |
| desktop startup/ | 100 → 100 | 388 → 365 | 0 → 0 | 0 → 0 | 126 → 126 | 100/100/100 |
| desktop streak/ | 100 → 100 | 406 → 405 | 0 → 0 | 0 → 0 | 123 → 123 | 100/100/100 |
| desktop 404.html | 100 → 100 | 324 → 323 | 0 → 0 | 0 → 0 | 108 → 108 | 100/100/69 |

Averages across 20 pages: mobile performance 97 → 99, mobile LCP 2156 → 1971 ms, mobile TBT 89 → 31 ms; desktop performance 100 → 100, LCP 414 → 424 ms (unchanged within noise). Accessibility, best practices and SEO are 100 on every page (the 404 page SEO is 69 by design, it is not indexable).

Medians of five mobile runs after the changes: home 95 (LCP 2.1 s), opportunities 97 (LCP 2.6 s), initiatives 94 (LCP 3.1 s), committee 96 (LCP 2.7 s), gallery 99, announcements 99, live-projects 100.

## Targets versus measured

| Target | Status |
|---|---|
| Desktop load under 1.5 s | Met everywhere (LCP 0.3 to 0.7 s) |
| Mobile load under 2.0 s | Met on 14 of 20 pages on the throttled profile. Home, opportunities, initiatives, committee, immersion, studio and gallery are 2.0 to 3.1 s in simulation. Real hardware is faster: a CPU 4x and slow-network emulation in Chrome measured about 0.9 s LCP on committee |
| LCP ≤ 2.5 s | Met on 16 of 20 mobile pages (simulated) |
| TBT ≤ 200 ms | Met on all pages in the last run; home varies between 230 and 540 ms across runs |
| CLS ≤ 0.10 | 0.000 on every page |
| TTFB | Not meaningful on a local static server (about 0.45 s simulated); depends on host and CDN |
| INP | Not measurable without field data. No long tasks beyond the home hero scene |
| Lighthouse 95 to 100 | Accessibility, best practices, SEO: 100 on all. Performance: 100 desktop, mobile 93 to 100 |

## Tracker

| ID | Component | Issue | Root cause | Action | Files | Verification | Result | Status |
|---|---|---|---|---|---|---|---|---|
| P1 | All hero-image pages | Slow mobile LCP and large images | Single 1400 px JPG per photo | 640/1000/1400 WebP set plus `srcset`/`sizes` | `src/data/photos.ts`, pages, `public/images/stock` | Lighthouse, build | initiatives 72 → 94, committee 84 → 96 (mobile) | Verified |
| P2 | Posters and portraits | 16 MB of PNG | Unprocessed source art | WebP at display size, 640/400 px variants, intrinsic sizes | `public/images/interactup`, `src/data/poster-dims.ts`, `[slug].astro` | Lighthouse | committee 601 → 338 KB, gallery 739 → 354 KB | Verified |
| P3 | Slider track | Chrome reported no LCP on 6 pages | `scroll-behavior: smooth` on the track | Removed from CSS (JS scrolls smoothly) | `global.css` | LCP observer, Lighthouse | Performance 0 → 97 to 100 on those pages | Verified |
| P4 | Home | CLS 0.09, LCP delay | Font swap reflow, hero text at opacity 0 | Preload Inter latin, hero text slides without opacity | `BaseLayout.astro`, `global.css` | Lighthouse | CLS 0, home 80 → 95 (median) | Verified |
| P5 | Home hero scene | Main-thread work competing with first paint | Scene started at idle with 800 ms timeout, 6000 particles everywhere | Start after `load` and idle; 2500 particles under 700 px; skip on data-saver, 2G, low memory or few cores | `index.astro`, `hero3d.ts` | Lighthouse | TBT is lower on average (89 → 31 ms) but still varies on home | Verified, residual variance |
| P6 | Opportunities | 1 MB of full-size JPGs, unsized | Cards used originals without sizes | `srcSet`, sizes, dimensions, lazy after the first three | `OpportunityExplorer.tsx`, `global.css` | Lighthouse | 1015 → 430 KB, perf 85 → 97 (median) | Verified |
| P7 | Scroll handler | Forced reflow on every scroll frame | Style write followed by layout read | Read phase then write phase, first run deferred to rAF | `BaseLayout.astro` | Code inspection, Lighthouse forced-reflow insight | Removed the write-then-read pattern | Verified by inspection; reflow insight not re-checked per page |
| P8 | Layout shift | Gallery and card images unsized | Missing width/height | Intrinsic dimensions and `height:auto` | `[slug].astro`, `global.css` | Lighthouse unsized-images | CLS 0 | Verified |
| P9 | Stylesheets | Render-blocking CSS file | External CSS | `inlineStylesheets: 'always'` | `astro.config.mjs` | Lighthouse | No blocking resources reported | Verified |
| P10 | Caching | No cache policy | No headers | `public/_headers`: immutable for `/_astro/*`, 30 days for images, security headers | `public/_headers` | File present, budget check | Not verifiable locally; applies on Netlify or Cloudflare Pages only | Implemented, unverified in production |
| P11 | Touch targets | Controls under 44 px | Small dots, chips, links | 44 px minimum for buttons, dots, chips, brand, footer and text links | `global.css` | axe plus size scan at 375 px | Remaining under 44 px: native range sliders, radio inputs inside labels, inline links | Verified |
| P12 | Regression gates | Nothing guarded size or scores | No budgets | `scripts/check-budget.mjs`, `lighthouserc.json`, CI steps | `.github/workflows/ci.yml` | Budget script run locally | Lighthouse CI config not executed locally | Implemented; LHCI untested |

## Remaining items

- Mobile LCP above 2.5 s in simulation on initiatives (3.1 s), committee (2.7 s), opportunities (2.6 s). Cause: render delay of the hero or first-card image under the 4x CPU model; real-device emulation is much faster. Possible next steps: AVIF variants, smaller first image for phones, or a lighter hero frame without the 3D tilt transform.
- Three.js chunk (753 KB) is lazy but still downloads on home after load. Budgeted at 800 KB. Replacing it with a lighter renderer would be a design decision.
- Home TBT varies between runs (230 to 540 ms) because of scene setup.
- No field data (CrUX or RUM) and no INP measurement. No production headers verified. No screen-reader test.
- Lighthouse CI has not been executed; it runs only in GitHub Actions.

## Rollback

All changes are on branch `perf/optimisation`, one reviewable diff. Revert the branch to return to commit `ed10408`. No schema, data or infrastructure changes were made.
