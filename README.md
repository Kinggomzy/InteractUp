# InteractUp

Static site for [interactup.in](https://interactup.in), a free global public speaking, debate and leadership community. Built with Astro 5, React islands and Three.js.

## Commands

Uses pnpm.

| Command | What it does |
|---|---|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Dev server at http://localhost:4321 |
| `pnpm check` | Type-check Astro and TypeScript |
| `pnpm lint` | ESLint (includes jsx-a11y rules) |
| `pnpm test` | Vitest unit tests for the tool logic in `src/lib` |
| `pnpm build` | Type-check, then build to `dist/` |
| `pnpm run ci` | Lint, test and build, same as the GitHub Actions workflow |
| `pnpm preview` | Serve the built `dist/` |

Do not run `pnpm build` while `pnpm dev` is running. It overwrites the dev server's cached React runtime and the interactive tools render blank until you restart the dev server.

## Structure

```
src/
  pages/        index, campuses, immersion, initiatives, opportunities, partners, studio, 404
                [slug].astro renders the 13 ecosystem pages (booth, streak, gallery, committee...)
  components/   React islands (SpeakBooth, StreakArena, Matchmaker, CohortEstimator,
                LinkedInBuilder, OpportunityExplorer, PilotStudio) and Astro helpers (Slider, ToolNoScript)
  layouts/      BaseLayout: SEO tags, JSON-LD, nav, theme toggle, footer
  scripts/      hero3d.ts (Three.js hero), widgets.ts (slider, 3D ring, filter)
  lib/          Pure logic for the tools (speech scoring, streak ladder, matcher, cohort price) with tests
  data/         All copy, links, photos and page content
  styles/       global.css: the whole design system
public/images/  stock/ (Unsplash photos), interactup/ (event posters and committee portraits, WebP)
```

Change copy, links or phone numbers in `src/data/site.ts` and `src/data/ecosystem.ts`, not in the pages.

## Design

- Palette: obsidian `#111111`, gold `#EFBF04` / `#C2B067`, ivory `#F8F6F0`. Light mode is mostly ivory, dark mode is mostly obsidian, gold is about 10% in both.
- Theme tokens are CSS variables in `global.css`. Dark mode is `:root[data-theme='dark']`, chosen from `localStorage` (`interactup-theme`) or the system setting. `.stage-dark` sections stay dark in both themes.
- Motion respects `prefers-reduced-motion`: slideshows don't autoplay and the hero renders a single frame.

## Adding things

- **Image:** put it in `public/images/`, keep portraits near 800 px wide and posters near 1400 px, save as WebP, and set `width` and `height` on the `<img>`.
- **Slideshow:** wrap each card in a `.slide` div inside `<Slider>`.
- **Interactive tool:** add a React component under `src/components/`, mount it with `client:visible`, and put `<ToolNoScript name="..." />` before it.

## SEO and accessibility

Each page sets its own title, description, canonical URL and social tags through `BaseLayout`, plus JSON-LD. The sitemap, `robots.txt` and web manifest are generated or live in `public/`. There is a skip link, visible focus rings and labelled carousels. Dark mode text contrast was checked on all pages. Lighthouse and axe results are in `reviews/lighthouse-axe.md`. Screen-reader testing has not been done.

## Notes

- The `CumulusTraining/` folder is an unrelated Salesforce project and is in `.gitignore` (effective once the folder is a git repo).
- The Speak Booth analyses audio in the browser and never uploads it. Live transcripts need Chrome or Edge over https.
- A full audit is in `reviews/audit-plan-full.md`.
- CI runs lint, tests and the build (`.github/workflows/ci.yml`). `public/_headers` sets security and cache headers on Netlify and Cloudflare Pages. Other hosts need the same headers in their own config.
- Stock photos exist as 640, 1000 and 1400 px WebP next to each JPG. Use `srcset()` from `src/data/photos.ts` for new `<img>` tags.
