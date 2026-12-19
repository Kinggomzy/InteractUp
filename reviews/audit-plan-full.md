# Full Spectrum Audit: InteractUp (Astro 5 + React)

**Date**: 2026-12-19
**Mode**: Repo Health (the folder is not a git repo, so there is no diff to audit)
**Source**: `D:\Work\InteractUp\src`, plus `dist` output and the live dev server
**Lenses Run**: 8/10
**Lenses Skipped**: Backend Engineer (no Rust/Tauri, static site), DX Engineer (not a developer tool)

Evidence: `astro check` plus build (0 errors, 20 pages), a computed-style contrast scan of all 20 pages in dark mode, `dist` bundle and asset sizes, and greps over `src`. Not run: Lighthouse, axe, screen-reader testing, real-device mobile testing.

---

## Master Verdict: APPROVE WITH CHANGES

Design, dark mode, SEO and accessibility basics are solid. The biggest problems are weight and lack of safety nets. About 14 MB of unused PNGs and ~6 MB of oversized portraits and posters ship to visitors or the build, and there are no tests, lint or CI.

## Verdict by Lens

| # | Lens | Verdict | Critical | Recommendations |
|---|------|---------|----------|-----------------|
| 1 | Design Engineer | APPROVE | 0 | 3 |
| 2 | UX Engineer | APPROVE WITH CHANGES | 0 | 4 |
| 3 | Frontend Engineer | APPROVE WITH CHANGES | 0 | 4 |
| 4 | Backend Engineer | Skipped | - | - |
| 5 | Structural Engineer | APPROVE | 0 | 2 |
| 6 | Repo Maintainer | APPROVE WITH CHANGES | 1 | 3 |
| 7 | Production Readiness | APPROVE WITH CHANGES | 1 | 3 |
| 8 | DX Engineer | Skipped | - | - |
| 9 | Performance Engineer | APPROVE WITH CHANGES | 2 | 3 |
| 10 | Accessibility Engineer | APPROVE WITH CHANGES | 0 | 4 |

## All Critical Issues (Must Fix)

| # | Issue | Lens(es) | File(s) | Impact | Fix |
|---|-------|----------|---------|--------|-----|
| 1 | Six unreferenced PNGs (~14 MB) are served from `public/` | Perf, Prod | `public/images/opportunity-*.png`, `nexus-campus-hero.png`, `pilot-studio-workshop.png` | Bigger deploy, and anyone can fetch them | Delete or move out of `public/` |
| 2 | Committee portraits and posters are 1 MB+ PNGs (16 MB in `public/images/interactup`) shown at card size | Perf | `public/images/interactup/*.png` | Slow mobile loads, high data use, poor LCP | Convert to WebP/AVIF at 2x display size. Use Astro `<Image>` or `sharp` |
| 3 | No tests, linter, formatter or CI. `npm run build` is the only gate | Repo, Prod | `package.json` | Regressions in the interactive tools (scoring, quiz, estimator) go unnoticed | Add Vitest for scoring and quiz logic, ESLint, and a CI build plus `astro check` |

## Cross-Cutting Concerns

| Concern | Flagged By | Root Cause | Unified Fix |
|---------|-----------|------------|-------------|
| Image weight | Perf, Prod, Frontend | Source art was dropped in unprocessed. Only 3 `<img>` tags lack `width`/`height` | Add an image pipeline and set explicit dimensions on every `<img>` |
| No automated safety net | Repo, Prod, Frontend | Logic lives in 6 React islands with no tests | Unit-test the pure scoring functions first |
| Interactive widgets rely on JS | UX, A11y, Prod | `.reveal` content is hidden until JS runs (the `.no-js` fallback exists, so this is handled) | Keep the fallback. Add a `<noscript>` note for the tools |

## All Recommendations

| # | Recommendation | Lens | File(s) | Fix |
|---|---------------|------|---------|-----|
| 1 | Hero Three.js chunk is 753 KB (dynamic import, not render-blocking) | Perf | `src/scripts/hero3d.ts` | Import only the used classes, or skip the scene on `saveData`, low-power or small screens |
| 2 | Event handlers re-render every filter or keystroke | Frontend | `OpportunityExplorer.tsx` | Fine at this size. Memoize the filtered list if data grows |
| 3 | `any` casts for the Speech API | Frontend | `SpeakBooth.tsx:9` | Declare a minimal `SpeechRecognition` type |
| 4 | Dark-mode `theme-color` meta was stale (`#fbfbfd` / `#000`) | Design | `BaseLayout.astro:31-32` | **Fixed** to `#F8F6F0` / `#111111` |
| 5 | `data/initiatives.ts` still lists old AI image paths that nothing displays | Repo | `src/data/initiatives.ts` | Remove the dead fields |
| 6 | `target="_blank"` on 20 links, all with `rel="noopener"` | A11y/Security | various | OK. Keep the "(opens in a new tab)" text |
| 7 | Share the site-wide gallery photo credits | Prod | footer | Optional: credit Unsplash photographers (not required by licence) |
| 8 | Add `<noscript>` message to the interactive tools | UX | tool pages | One line of copy |
| 9 | Speak Booth needs HTTPS and Chrome/Edge for transcript | UX/Prod | `SpeakBooth.tsx` | Show a clear message when `SpeechRecognition` is missing (check it exists) |
| 10 | Run Lighthouse and axe in CI | A11y/Perf | CI | Add `@lhci/cli` or `pa11y` |

---

# Lens Reports

## 1. Design Engineer

**Verdict**: APPROVE

**Files reviewed**: `global.css` (411 lines), `BaseLayout.astro`, all pages.

**Design system compliance**
- Palette follows the 60-30-10 rule. Light is ivory, obsidian, gold. Dark is obsidian, ivory, gold. Tokens live in `:root` and `:root[data-theme='dark']`, `.stage-dark` reuses the dark tokens.
- Gold text on ivory uses a darker antique shade (`#6F5A0A`) for contrast.
- Decoration removed: no arrows, ordinal labels, kickers or gradient text.

**Dark mode**: Measured, not just viewed. A computed-style WCAG scan of all 20 pages in dark mode found **0** text elements below the AA ratio (4.5, or 3 for large text). Text over photos was not measured. Screenshots of `/campuses`, `/gallery`, `/booth` render correctly.

**Visual state coverage**
| Component | Default | Hover | Focus | Active | Disabled/empty |
|---|---|---|---|---|---|
| Buttons | yes | yes | yes | yes | n/a |
| Cards | yes | tilt + spotlight | yes (links) | n/a | n/a |
| Form inputs | yes | n/a | gold ring | n/a | n/a |
| Slider | yes | pause | yes | n/a | n/a |
| Opportunity list | yes | yes | yes | n/a | empty state present |

**Recommendations**: (1) Verify text over photo heroes with a scrim-based check. (2) The `.tilt` spotlight is the only always-on motion on cards, keep it. (3) Consider a light/dark variant of the Unsplash photo overlays.

## 2. UX Engineer

**Verdict**: APPROVE WITH CHANGES

**User journey map**
| Journey | Result |
|---|---|
| Land, understand, join community | Clear: hero, impact, six ways in, WhatsApp/LinkedIn CTAs |
| Try a tool (Booth, Quiz, Streak, Estimator) | Works. Mic flow needs a clear fallback when speech recognition is unsupported |
| Find an opportunity | Filter and search with empty state |
| Start a campus chapter | Pilot studio generates a brief that can be copied or downloaded |

**Issues**: (1) No message tells a visitor why the mic was blocked. (2) Tools give no "no JavaScript" note. (3) The carousels autoplay, but the pause button and hover pause cover it. (4) 3D ring is a novelty, so make sure the card list is also reachable without it (arrow keys are supported).

**Interaction consistency**: Buttons, links and filter chips behave the same across pages. Internal links no longer open new tabs.

## 3. Frontend Engineer

**Verdict**: APPROVE WITH CHANGES

**Render path**: Static HTML from Astro. React islands hydrate with `client:visible` or `client:load` only where needed. Hero scene is a dynamic import, so it doesn't block first paint.

**Type safety**: `astro check` passes with 0 errors. Weak spots: `window as any` for the Speech API, non-null `root.dataset.theme!`.

**Issues/Recommendations**: Type the Speech API. Keep island state local (no global store needed). `OpportunityExplorer` renders a long inline JSX line; split it into a component for readability. Cleanup of observers and the Three.js renderer on page leave is not needed (full page loads, no client router).

## 4. Backend Engineer

**Skipped**: no Rust/Tauri. The site is static, so there is no server code. The only third-party data flow is the form links to external services.

## 5. Structural Engineer

**Verdict**: APPROVE

**Dependency map**: `pages` → `layouts`, `components`, `data`. `scripts` are DOM-only helpers. `data/*.ts` is the single source for copy and links. No circular imports.

**Boundary crossings**: Browser APIs (mic, canvas, localStorage) are confined to `SpeakBooth`, `hero3d`, and the theme script.

**Recommendations**: (1) Keep `[slug].astro` as the single template for the 13 ecosystem pages, but it is growing (`gallery`, `committee`, `lightbox` logic). Split into section components before adding more. (2) Move inline `<script>` blocks from `BaseLayout` into `src/scripts`.

## 6. Repo Maintainer

**Verdict**: APPROVE WITH CHANGES

**Convention checklist**
| Item | Status |
|---|---|
| Consistent naming and file placement | Pass |
| Single design-token file | Pass |
| `.gitignore` excludes `CumulusTraining/` | Pass (takes effect after `git init`) |
| Lint / format config | **Missing** |
| Tests | **Missing** |
| Dead code | Old AI image paths in `data/initiatives.ts`, 6 unused PNGs |
| README | Missing |

**Reuse**: `Slider.astro` replaced three hand-rolled carousels. Tilt, reveal and counter logic exists once in `BaseLayout`.

## 7. Production Readiness

**Verdict**: APPROVE WITH CHANGES

**Failure mode analysis**
| Failure | Handling |
|---|---|
| JS disabled | `.no-js` shows all content. Tools won't work |
| WebGL unavailable | Scene returns early, static hero remains |
| Mic denied or no speech API | Needs a clearer message (see UX) |
| Reduced motion | Autoplay off, single frame render |
| External form/link down | Links only, no dependency at build time |

**Environment checklist**: Canonical, sitemap, robots, manifest, OG/Twitter tags and JSON-LD are present. Each page has one `<h1>`. `site` is set to `https://interactup.in`. Missing: security headers (set at the host), an OG image check, 404 handling at the host, and a deploy pipeline.

## 8. DX Engineer

**Skipped**: not a developer tool.

## 9. Performance Engineer

**Verdict**: APPROVE WITH CHANGES

**Resource budget**
| Asset | Size | Note |
|---|---|---|
| `three.module` chunk | 753 KB | Loaded only on the home hero, off the critical path |
| React client | 216 KB | Shared by islands |
| Island chunks | 3 to 8 KB each | Fine |
| Stock photos | 4.0 MB total (20 JPG at 1400 px) | Acceptable, use `loading="lazy"` below the fold |
| Event posters and portraits | 16 MB PNG | **Too heavy** |
| Unused PNGs | ~14 MB | **Remove** |

**Hot path analysis**: The hero renders 6,000 particles. It pauses off-screen and under reduced motion. Pointer tilt and scroll handlers write CSS variables only. Autoplay timers stop on hover/focus.

**Recommendations**: Convert images, trim the Three.js import, skip the scene for `saveData` or low-end devices.

## 10. Accessibility Engineer

**Verdict**: APPROVE WITH CHANGES

**Keyboard walkthrough**: Skip link first, visible `:focus-visible` rings, mega-menu and drawer reachable, ring carousel is focusable with arrow keys, slider has dots and a pause button, lightbox is a native `<dialog>` with a labelled close button.

**ARIA checklist**
| Item | Status |
|---|---|
| Landmarks and `aria-labelledby` on sections | Pass |
| Decorative canvas `aria-hidden` | Pass |
| Live regions for ring and tool results | Pass |
| Alt text on images | Pass (4 intentionally empty `alt=""`) |
| `outline: none` on inputs | Replaced by a gold ring and border change, acceptable |
| Colour contrast (dark mode) | Pass, measured on all 20 pages |
| Colour contrast (light mode), text on photos | Not measured |
| Reduced motion | Pass |

**Recommendations**: (1) Run axe on every page. (2) Measure contrast for text over photos in both themes. (3) Check the mic tool with a screen reader. (4) Confirm touch targets are at least 44 px on the slider dots.
