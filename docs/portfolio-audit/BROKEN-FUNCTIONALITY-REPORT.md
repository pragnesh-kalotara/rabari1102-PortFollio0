# Broken functionality report

Date: 2026-12-05. Every row was reproduced before it was fixed, and re-tested afterwards. "Pre-existing" means the problem was in the code or on production before this audit.

## Found and fixed

| ID | What was broken | How it was found | Fix | Verified by |
| --- | --- | --- | --- | --- |
| BF-01 | **Canonical pointed at a redirect.** Production sends `thepragnesh.in` to `www.thepragnesh.in` (308), but canonicals, `og:url`, sitemap, robots `Sitemap:` and JSON-LD `@id`s all used the bare domain. | curl of production | `SITE` changed to www in `src/seo/routes.js`; `index.html`, `public/robots.txt`, the generated sitemap, feed and llms files follow; the host redirect added to `vercel.json` | `tests/unit/domain.test.mjs`; e2e canonical and `og:url` checks on all 50 pages; seo-check |
| BF-02 | **"Visit live site" went to an error page** for TripKoz, BazaarTop, President Hotel, Krishna Stone (402 paused) and Aapnu Kathiyawad (404). | curl and Chromium | Links moved to `offlineUrl`; the case study says the site is offline and offers a walkthrough | e2e "a project whose public site is down says so…"; unit test "offline projects have no liveUrl" |
| BF-03 | **Command palette missed obvious searches.** It matched only one phrase against the label, so "pharmacy desktop" or "kotlin" found nothing. | Manual test in the build | Every word must match label, hint, group or the project's topic, sector, categories and stack | e2e palette test: "kotlin" → TripKoz, "pharmacy desktop" → PharmaDesk, nonsense → 0 results |
| BF-04 | **Landscape phones: the overline ran across the wordmark.** "Welcome to my world" sat on the letters at 844×390 and similar (pre-existing). A first fix put it over the cream "A" panel, where cream text vanished. | Screenshots at 568×320, 667×375, 844×390, 932×430 | In landscape the name now hangs a fixed distance below the header, the overline sits above it and the panels' overshoot is short | Geometry check at four landscape sizes: overline ends at 84 px, panels start at about 96 px, the intro starts 30–68 px below the panels; screenshots in `screenshots/` |
| BF-05 | **Pages jumped when the headline font arrived.** Titles in Anton fell back to a much wider font, rewrapped on swap and pushed the page down: lab CLS /services 0.142, /pricing 0.188, /about 0.127 (one of two runs). | Lighthouse, then a layout-shift observer with a delayed font | Metric-matched fallback faces (`Anton Fallback`, `Oswald Fallback`) in `src/styles/fonts.css` | Lighthouse CLS 0.000–0.002 on those pages; observer: at most 0.011 on any page tested |
| BF-06 | **The hero figure downloaded twice** (once as the CSS mask, in CORS mode, once as a plain image), and every later scene's figure loaded before first paint. | Lighthouse network requests | `crossorigin` on the image, the preload and the warm-up loaders so all share one download; later scenes attach their figure only near the viewport | Request log: each file once; home weight 1,920 KB → 1,152 KB |
| BF-07 | **A dependency with known vulnerabilities**: `react-router` 6.30 (1 high, 1 moderate in `npm audit`: open-redirect bypasses, a ReDoS and an SSR deserialisation issue). | `npm audit` | `react-router-dom` 7.18.7; `src/entry-server.jsx` imports `StaticRouter` from the v7 package | `npm audit`: 0 vulnerabilities; full e2e suite passes |
| BF-08 | **Intermittent accessibility failure on /about**: in one run axe measured the AI tool group's heading at 4.46:1 against the 4.5:1 minimum. Its computed contrast at rest was 4.67:1, so it passed only by a hair and any overlay or blend at the moment of measurement tipped it under. | axe in the e2e suite | Lighter accent mix for that group: 5.73:1, a safe margin | e2e `axe: /about` passes |
| BF-09 | **Flaky e2e test** "landing pages link to the work that proves them": two "Pharmacy software" links exist for a moment during the page curtain. | Baseline e2e run (103 passed, 1 failed) | Exact-name locator | Passes in every later run |
| BF-10 | **A preload for a font no page uses.** Every page preloaded Instrument Serif (21 KB, high priority); the cinematic theme replaced it with Anton, which was not preloaded. | `document.fonts` on 10 pages | `scripts/prerender.mjs` preloads Anton instead | Lighthouse: /services 80 → 84–86, /pricing 73–77 → 86–87 |
| BF-11 | **The estimate showed an old price on phones.** `CountUp` ignored every change until the number had scrolled into view. On a phone the price sits below the choices, so after picking "Website, Small" the text still read ₹1,15,000 – ₹1,65,000 (the opening figure), for screen readers too through the live region, until the visitor scrolled down to it. | The enquiry-journey script (it reads the price after each choice without scrolling to it), then a scroll test | `src/components/ui/CountUp.jsx`: off screen the number follows the new value at once; the count-up still plays when it comes into view | New e2e test "on a phone the estimate is current before it is scrolled into view…": **fails on the old code** (received ₹1,15,000 – ₹1,65,000), passes on the fix; the script checks all 15 type × size combinations |
| BF-12 | **No way back to the starting estimate.** After a few choices, the only way to the opening draft was to undo each one or reload the page (the brief asks for a reset). | Phase 21 checklist | A "Reset choices" button (`Estimator.jsx`), disabled while nothing has changed | Same e2e test: enabled after a change, restores Web app / SaaS, Medium, login + admin and ₹1,15,000, then disables again |

## Checked and working (no change needed)

| Area | Result |
| --- | --- |
| Navigation, menu dialog (focus trap, Escape, focus return), skip link | e2e pass |
| Work filters (now with three groups: 16 client, 3 own, 7 team) | e2e pass |
| Case-study related/next/back links | e2e pass |
| Estimator recalculates and carries its draft to the contact form | e2e pass (after BF-11); its base prices match the advertised starting prices for every project type (checked against `src/lib/estimate.js` and the pricing page) |
| Contact form: explains what is missing, never claims success on its own, honeypot field, WhatsApp/email fallbacks | e2e pass |
| Accordions by keyboard | e2e pass |
| No JavaScript: content is in the HTML and visible | e2e pass |
| 404 for unknown URLs, `noindex` | live and e2e |
| Trailing slash → clean URL | e2e |
| Old one-page anchors | e2e |

## Not verifiable from here

| Item | Why | What to do |
| --- | --- | --- |
| Whether the production contact form delivers email | It needs `VITE_WEB3FORMS_KEY` in the Vercel project that serves production, and testing it means sending a real enquiry. Without the key the submit button reads "Send on WhatsApp" and opens WhatsApp with the brief written out, which is a working fallback. With a key, the success and failure paths were tested against mocked Web3Forms replies (CONVERSION-TEST-REPORT.md), but not against the real service. | MANUAL-ACTIONS-REQUIRED.md §3 |
| Firefox and WebKit | Only Chromium is installed in this environment. The suite supports both (`ALL_BROWSERS=1 npx playwright test`). | Run locally after `npx playwright install firefox webkit` |
| Real devices, real networks | Lab only | Check Search Console's Core Web Vitals report 28 days after deploy |
