# Performance report (Phase 25)

**Date:** 2026-12-04. **These are lab measurements, not field data.** Real-user Core Web Vitals will appear in Search Console → Core Web Vitals (and PageSpeed Insights' CrUX section) once Google has enough traffic data. A small site may never reach the threshold.

## Method

- **Both builds:** the **baseline** (the `HEAD` commit before this branch, built in a separate worktree) and the **new** build, each served locally by `scripts/serve-dist.mjs`.
- **Browser:** Chromium via Playwright with CDP throttling:
  - Pixel 7 viewport
  - 4× CPU slowdown
  - about 1.6 Mbps down and 150 ms latency
  - cache disabled
- **Metrics:** FCP, LCP, CLS, TBT (long tasks over 50 ms after FCP), and JS transferred. **Median of 3 runs.**
- **Not used:** Lighthouse and PageSpeed Insights could not reach the site from this environment. Run PSI on production after deploy and add the numbers below.

## Results

| Page | Build | FCP | LCP | CLS | TBT | JS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | baseline | 1508 ms | 1508 ms | 0 | 640 ms | 144 KB |
| `/` | new | 1448 ms | 1448 ms | 0 | 445 ms | 145 KB |
| `/work/tripkoz` | baseline | 1296 ms | 1780 ms | 0 | 347 ms | 144 KB |
| `/work/tripkoz` | new | 1312 ms | 1828 ms | 0 | 332 ms | 145 KB |
| `/services/saas-development` | new (page did not exist) | 1248 ms | 1248 ms | 0 | 351 ms | 168 KB |

**TBT varies by ±100 ms or more between runs** on this machine. Treat the TBT difference as noise, not an improvement. FCP and LCP differences under about 60 ms are also within noise.

**Conclusion:** no regression on existing pages. The new pages perform in the same range.

## Problems found and fixed during the work

1. **Main bundle grew from 44.3 kB to 67.4 kB gzip** when the landing data was added. Fixed by:
   - A light link index (`landing-links.js`) for components on every page.
   - Lazy-loading the metadata module in `Seo.jsx`.
   - Route-level code-splitting with `src/lib/loadable.js`, with the needed chunk preloaded before SSR and before hydration.

   **Result: 45.8 kB gzip,** about +1.5 kB over the baseline.
2. **Duplicate module downloads.** My modulepreload hints lacked `crossorigin` and repeated Vite's own, so the browser would have fetched them twice. Fixed: `crossorigin` added, and hints already in the template are skipped.
3. **Home LCP regressed to about 2.0 s.** The new H1 became the LCP element; it used the mono web font (swap → late paint) and an opacity fade-in. Fixed: the body font, and no fade on the H1. **LCP is back to 1448 ms.**

## Unchanged by design

- Fonts are self-hosted via `@fontsource`. The visual design, animations, Framer Motion and the CSS/SVG project art are all as before.
- Hashed assets are cached for 1 year, immutable (`vercel.json`).

## Next steps

- Run PageSpeed Insights (mobile) on `/`, `/services/saas-development` and `/work/tripkoz` after deploy, and record the scores here.
- Watch Search Console → Core Web Vitals monthly.
