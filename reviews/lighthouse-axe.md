# Lighthouse and axe results

Run 2026-12-19 against the production build (`astro preview`), 20 pages. Lighthouse 12 with the default mobile profile (simulated slow 4G, 4x CPU). axe-core run on every page in light and dark mode with WCAG 2.0/2.1/2.2 A and AA plus best-practice rules.

## axe
0 violations on all 20 pages in both themes (after the fixes below).

## Lighthouse (mobile)
Accessibility 100, Best Practices 100, SEO 100 on every page. The 404 page scores SEO 69 because it is not indexable, which is intended.

Performance: 100 campuses, 99 immersion/studio/streak, 97 booth/opportunities/announcements/live-projects/professionals/startup, 95 matchmaker/nutrients, 94 applications, 93 home, 92 partners, 91 impact, 90 gallery, 84 committee, 72 initiatives.

On a desktop profile the weakest pages score 96 (initiatives), 99 (committee), 100 (the rest checked).

## Fixed during the run
- Light-mode contrast: footer text (`--faint`) and the locked Streak Arena ladder rungs (dimmed with opacity).
- Gallery buttons: accessible name did not contain the visible text.
- `scroll-behavior: smooth` on the slider track made Chrome report no LCP on 6 pages (Lighthouse performance 0). Removed; the JS already scrolls smoothly.
- Hero text no longer starts at opacity 0.
- First images on initiatives and partners are no longer lazy-loaded.

## Second pass (mobile LCP and CLS)
- Stock photos now ship as 640/1000/1400 px WebP (`srcset` helper in `src/data/photos.ts`) instead of a single 1400 px JPG.
- Inter latin font is preloaded and CSS is inlined (`inlineStylesheets: 'always'`).
- Result: initiatives 72 to 92, committee 84 to 93, home CLS 0.09 to 0, partners 92 to 100.

## Still open (mobile)
- initiatives and committee still have LCP around 3.2 to 3.4 s on the throttled profile.
- Render-blocking font CSS and JPEG fallbacks remain on some pages.
