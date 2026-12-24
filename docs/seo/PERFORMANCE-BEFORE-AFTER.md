# Performance: before and after (2026-12-07)

**These are lab numbers.** Lighthouse (performance category only), simulated throttling, run three times per configuration on this Windows machine against the local production build served by `scripts/serve-dist.mjs` (gzip; Vercel uses Brotli, which is smaller). The median run is reported. Lab numbers don't predict what real visitors experience: that is field data (CrUX), and this origin currently has none.

Raw results are in [baseline/](baseline/).

## 1. Home page, mobile (Moto G Power emulation, slow 4G simulated)

| Metric | Before | After the LCP fix (earlier today) | Final build | "Good" threshold | Status |
| --- | --- | --- | --- | --- | --- |
| LCP | 7.51 s | 2.00 s | **2.15 s** | ≤ 2.5 s | PASS (lab) |
| LCP element | one letter of the animated title | `.cine-hero__pitch` text | `.cine-hero__pitch` text | n/a | n/a |
| FCP | 2.01 s | 2.00 s | 2.15 s | ≤ 1.8 s | borderline (lab) |
| TBT (stands in for INP in the lab) | 43 ms | 25 ms | 19.5 ms | ≤ 200 ms | PASS (lab) |
| CLS | 0 | 0 | 0 | ≤ 0.1 | PASS (lab) |
| Performance score | 74 | 97 | 96 | n/a | n/a |

Runs: before 7.82 / 7.51 / 7.51 s; final 1.36 / 2.15 / 2.16 s. Run 1 is usually faster because of a warm OS cache. The median is the fair number.

What fixed LCP: the visible pitch text is now painted in the first frame, instead of waiting for the letter-by-letter title animation. The hero image is responsive (180, 270 and 360 px WebP) and preloaded with `fetchpriority="high"`.

**Update, 2026-12-23: the numbers above no longer describe the home page on a phone.** The owner asked for the full opening film back on every screen (titles, the walk-in, then the name and the pitch), so the pitch is no longer painted in the first frame. On a first visit the largest element is again a letter of the name. Measured with Playwright, not Lighthouse (412 px, slow 4G, 4x CPU slowdown, median of 4 runs per version, all three versions in the same session):

| Version | LCP | CLS |
| --- | --- | --- |
| Original film (5 December) | 6.47 s | 0.004 |
| Cut-down opening (7 December) | 2.38 s | 0.042 |
| Restored film (23 December) | 4.91 s | 0.001 |

The restored film is faster than the original because the responsive, preloaded figure stays. It is over the 2.5 s "good" threshold; that is a known cost of the animation, not a regression to fix by accident.

### Pictures: what a visitor downloads (24 December 2026)

Every picture of a page, read to its end in Chromium. "Before" is the version that was live on 23 December. Lab numbers, in kilobytes.

| Page and screen | Before | After |
| --- | --- | --- |
| Home, phone (390 px, 3x) | 1,528 | 1,119 |
| Home, phone (390 px, 2x) | 1,331 | 830 |
| Home, desktop (1440 px, 1x) | 1,325 | 733 |
| Home, desktop (1440 px, 2x) | 1,560 | 1,054 |
| `/work`, phone (390 px, 3x) | 1,296 | 528 |
| `/work`, desktop (1440 px, 1x) | 577 | 528 |

- **`universe.webp`:** 562 × 1400 pixels, 136 KB. A phone draws it 152 pixels wide, but the page announced half the window's width, so the phone downloaded the whole file. Each figure now announces the size it is really drawn at, and there is a 480-pixel copy: 83 KB on a 3x phone, 53 KB on a 2x phone. The animation did not change.
- Two figures that phones never show (138 and 118 KB) were downloaded there. They no longer are.
- The main script is 110 KB compressed, down from 141 KB. The texts of the service pages now sit in a file of their own (40 KB), which only the pages that need them download.

`tests/e2e/pictures.spec.js` fails when a picture is downloaded much larger than it is drawn.

## 2. Home page, desktop

| Metric | Final (median of 3) | Status |
| --- | --- | --- |
| LCP | 0.66 s | PASS (lab) |
| TBT | 0 ms | PASS (lab) |
| CLS | 0.001 | PASS (lab) |
| Score | 100 | n/a |

## 3. A new service page, mobile (`/services/android-app-development`)

| Metric | Final (median of 3) | Status |
| --- | --- | --- |
| LCP | 1.69 s | PASS (lab) |
| TBT | 0 ms | PASS (lab) |
| CLS | 0.092 | PASS, but close to the 0.1 limit (lab) |
| Score | 97 | n/a |

**Observation on CLS.** Lighthouse reports a layout shift of about 0.09 on the hero headline of the two new pages (`/services/android-app-development` and `/services/frontend-development`). Older service pages measure about 0.003–0.006. I tried preloading the italic headline font: no change, so it was reverted. A layout-shift observer in a real Chromium load at the same 412 px viewport recorded **no** shift on these pages. The shift appears only in Lighthouse's simulated load. Status: NEEDS POST-DEPLOYMENT VERIFICATION. Check PageSpeed Insights for these two URLs after deploy. If field CLS goes above 0.1, shorten the H1 so it wraps the same way before and after the web font loads.

## 4. Accessibility (WCAG 2.2 AA)

| Check | Result | Status |
| --- | --- | --- |
| axe scan in e2e (all main routes) | passes | PASS |
| Home H1 | now real text, via a visually hidden span, not only `aria-label` | IMPLEMENTED |
| Touch targets in the header on phones | ≥ 44 px (e2e) | PASS |
| Reduced motion | swaps pages instantly. A race that could leave the old page on screen after a quick Back was found and fixed (`src/App.jsx`). | IMPLEMENTED, PASS |
| Contrast `.tool-group.is-ai h3` on `/about` | 4.46:1 reported earlier, against 4.5:1 required for small text. It did not fail in today's run. | NEEDS POST-DEPLOYMENT VERIFICATION |

## 5. Field data after deploy

PageSpeed Insights (https://pagespeed.web.dev/) shows CrUX field data only once an origin has enough Chrome traffic. Until then, Search Console → Core Web Vitals will say "Not enough data". That is not an error. Re-measure at 30 and 90 days ([POST-DEPLOYMENT-CHECKLIST.md](POST-DEPLOYMENT-CHECKLIST.md)).
