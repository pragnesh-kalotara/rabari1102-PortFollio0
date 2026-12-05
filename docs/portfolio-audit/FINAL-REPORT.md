# Final report

Date: 2026-12-05. Branch: `claude/nifty-tesla-04gjyo`, compared with `e4d4db0` (the commit production serves). The full issue register is in [MASTER-AUDIT.md](MASTER-AUDIT.md); this report gives the results.

## In one paragraph

The site's design is unchanged. The audit found **42 issues** and **fixed 28** in code: 5 High, 9 Medium, 14 Low. The 14 still open all need the owner's accounts, facts or decisions. The most important fixes: the canonical host (every canonical pointed at a redirect), five "live site" buttons that led to error pages, a home page with no readable H1, own products counted as client work, a router with security advisories, layout shift on three pages, and two estimator bugs that showed visitors the wrong price. Every test passes: 44 unit tests, 107 browser tests, 342 responsive page loads and 44 enquiry-journey checks. **Nothing reaches visitors until this branch is deployed**, and production is hosted on a Vercel account this audit could not see (MANUAL-ACTIONS-REQUIRED.md §1).

## Issue totals

| | High | Medium | Low | Total |
| --- | --- | --- | --- | --- |
| Found | 8 | 13 | 21 | **42** |
| Fixed in this branch | 5 | 9 | 14 | **28** |
| Open, needs the owner | 3 | 4 | 7 | **14** |

## Scores, before and after

Each score has a stated method, so it can be measured again the same way.

| Score | Method | Before | After |
| --- | --- | --- | --- |
| Technical SEO checklist | 16 checks, pass or fail, listed in TECHNICAL-SEO-REPORT.md | 9 / 16 | **16 / 16** |
| Lighthouse Performance | Mobile, 5 pages (`/`, `/services`, `/pricing`, `/about`, `/work/tripkoz`), mean of 2 runs per page, then the mean of the 5 pages | 79.9 | **85.9** |
| Lighthouse Accessibility, Best Practices, SEO | Same runs | 100 / 100 / 100 | 100 / 100 / 100 |
| Pages with CLS over 0.1 | Same 5 pages, worst run | 3 of 5 (0.127–0.188) | **0 of 5** (all 0) |
| Home page weight | Lighthouse total bytes | 1,920 KB | **1,152 KB** |
| Known vulnerabilities | `npm audit` | 2 (1 high, 1 moderate) | **0** |
| Security headers | Of HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, CSP | 5 / 6 | **6 / 6** |
| Projects in the right group | 26 projects in `src/data/projects.js` | 23 / 26 | **26 / 26** |
| Project links that lead to an error page | Links shown on case studies, tested with curl and Chromium | 5 | **0** |
| Estimator price types consistent with the advertised "from" prices | 5 project types | 1 / 5 | **5 / 5** |
| Browser tests | `npm run test:e2e` | 103 of 104 pass | **107 of 107** |
| Unit tests | `npm test` | 38 of 38 | **44 of 44** |
| axe violations (WCAG 2.2 AA tags) | 14 pages | intermittent on `/about` (BF-08) | **0** |

## Before and after metrics (Lighthouse, mobile)

| Page | Performance | Simulated LCP | Observed LCP | CLS |
| --- | --- | --- | --- | --- |
| `/` | 69 / 68 → **76 / 77** | 8.1 / 7.5 s → **4.5 s** | 2.06 → **1.76 s** | 0.001 → **0** |
| `/services` | 80 / 80 → **87 / 85** | 3.5 → 3.3 s | 0.28 → 0.19 s | **0.142 → 0** |
| `/pricing` | 77 / 73 → **87 / 87** | 3.3 → 3.2 s | 0.26 → 0.24 s | **0.188 → 0** |
| `/about` | 85 / 91 → **91 / 91** | 3.0 → 2.8 s | 0.23 → 0.20 s | **0.127 → 0** |
| `/work/tripkoz` | 88 / 88 → **88 / 90** | 3.3 → 3.2 s | 0.17 → 0.23 s | 0.001 → **0** |

Full tables, method and caveats: [PERFORMANCE-BEFORE-AFTER.md](PERFORMANCE-BEFORE-AFTER.md). Against the targets: **CLS met** everywhere; **LCP met when observed** (unthrottled) but **not met in the simulated slow-4G lab** (2.8–4.5 s; on the home page it is held by the wordmark's entrance animation, which the brief says to keep); **INP cannot be measured in the lab** (Total Blocking Time, its proxy, 50–214 ms). Field data comes from Search Console 28 days after deploy.

## Test results (final build)

| Suite | Command | Result |
| --- | --- | --- |
| Build, prerender and SEO check | `npm run build` | "SEO check passed: 50 pages, 0 warning(s)." |
| Unit | `npm test` | **44 pass, 0 fail** |
| Browser (Chromium) | `npx playwright test --trace off` | **107 passed** (1.9 min), under the production CSP |
| Responsive sweep | 12 main pages × 19 sizes + 38 pages × 3 sizes | **342 page loads, no problems** (status, sideways scroll, one H1, alt text, console and network errors) |
| Enquiry journey | `node scripts/audit/conversion-journey.mjs` | **22 / 22 pass** |
| Contact form with a key, mocked replies | `node scripts/audit/contact-form-mocked.mjs` | **22 / 22 pass** |
| CSP violations | 8 pages with scrolling | **none**; the app starts |
| Dependencies | `npm audit` | **0 vulnerabilities** |
| Firefox, WebKit | `ALL_BROWSERS=1 npx playwright test` | **not run** (not installed here) |

Two of the new tests were checked against the old code to make sure they catch what they guard: the phone estimator test fails on the old `CountUp` (it reads ₹1,15,000 – ₹1,65,000 instead of ₹35,000 – ₹50,000), and the price-consistency unit test fails on the old formula ("web/s: lowest figure 50000 must not be under from 60000").

## What was fixed

By area; IDs are from MASTER-AUDIT.md, details in the linked reports.

- **Search:** canonical host www everywhere and the host redirect kept in `vercel.json` (F-01, F-23); a visible H1 that says who, what and where, with the PRAGNESH wordmark kept as artwork (F-03); counts and claims computed from the data (F-07); `Occupation` and honest image captions in JSON-LD (F-26).
- **Portfolio:** three groups, 16 client, 3 own, 7 team (F-04); every drawn preview labelled (F-08); offline note instead of dead live links (F-02).
- **Function:** ⌘K palette matches every word (F-14); estimator price current on phones (F-12), never below the advertised price (F-13), Reset (F-18), agency figure labelled (F-24).
- **Performance:** metric-matched fallback fonts (F-09), the hero image fetched once and later figures attached near the viewport (F-10), Anton preloaded (F-15).
- **Layout and accessibility:** landscape phones (F-11), short and narrow phones (F-21, F-22), phone hero contrast (F-20), the hero's H1 and buttons sooner (F-19), a safe contrast margin on /about (F-16).
- **Security:** React Router 7 (F-05), a Content-Security-Policy with a build check for its hashes (F-06), Node 20 declared (F-28).
- **Copy and docs:** positive statements about other ways to hire (F-25); BazaarTop as his own product in the brand docs (F-27); a flaky test fixed (F-17).

## Files changed

42 files outside `docs/`, 1,012 lines added and 326 removed (`git diff --stat e4d4db0`). Generated files are marked.

| Area | Files |
| --- | --- |
| Components | `src/components/CommandPalette.jsx`, `Estimator.jsx`, `ProjectCover.jsx`, `cine/CineHero.jsx`, `cine/CineProjects.jsx`, `cine/Figure.jsx`, `home/InShort.jsx`, `ui/CountUp.jsx` |
| Pages and data | `src/pages/ProjectPage.jsx`, `src/pages/WorkPage.jsx`, `src/data/landing.js`, `src/data/projects.js`, `src/data/site.js`, `src/lib/estimate.js`, `src/seo/routes.js`, `src/entry-server.jsx` |
| Styles | `src/styles/cinema.css`, `cine-scenes.css`, `cine-pages.css`, `fonts.css`, `project.css`, `sections.css` |
| Build and hosting | `index.html`, `vercel.json`, `package.json`, `package-lock.json`, `scripts/prerender.mjs`, `scripts/seo-check.mjs`, `scripts/serve-dist.mjs`, `scripts/gen-sitemap.mjs`, `scripts/indexnow.mjs` |
| Generated by the build | `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`; `public/robots.txt` (hand-edited host) |
| Tests | `tests/unit/domain.test.mjs` (new), `tests/unit/estimate.test.mjs`, `tests/e2e/interactions.spec.js`, `tests/e2e/routes.spec.js`, `scripts/audit/conversion-journey.mjs` (new), `scripts/audit/contact-form-mocked.mjs` (new) |
| Docs | `README.md`; 23 documents and 15 screenshots in `docs/portfolio-audit/`; 12 documents in `docs/seo/` corrected or pointed to this folder |

## Screenshots

In [`screenshots/`](screenshots/), taken from the before and after builds at 2× pixel density.

| View | Before | After |
| --- | --- | --- |
| Home, 1440×900 | `home-1440x900-before.jpg` | `home-1440x900-after.jpg` |
| Home, 390×844 | `home-390x844-before.jpg` | `home-390x844-after.jpg` |
| Home, 320×568 | `home-320x568-before.jpg` | `home-320x568-after.jpg` |
| Home, 844×390 landscape | `home-844x390-before.jpg` | `home-844x390-after.jpg` |
| Home, 667×375 landscape | `home-667x375-before.jpg` | `home-667x375-after.jpg` |
| Home, 932×430 landscape | | `home-932x430-after.jpg` |
| Work, 1440×900 | `work-1440x900-before.jpg` | `work-1440x900-after.jpg` |
| TripKoz case study, 390×844 | | `work-tripkoz-390x844-after.jpg` |
| Services, 390×844 | | `services-390x844-after.jpg` |

## Deployment

Full steps and checks: [MANUAL-ACTIONS-REQUIRED.md §1](MANUAL-ACTIONS-REQUIRED.md). In short:

1. Find the Vercel project that serves `www.thepragnesh.in` (it is not in the account this audit could see), and confirm it builds this repository's `main` with Node.js 20 or newer.
2. Merge this branch into `main` through a pull request, or deploy it as a preview first.
3. After deploy: the bare domain answers 308 to www; the canonical is `https://www.thepragnesh.in/`; the CSP header is present; the browser console shows no CSP errors.
4. Then: the form key (§3), Search Console and Bing with the www sitemap (§4).

Rollback: in the Vercel dashboard, use Instant Rollback (or promote the previous production deployment). No data or schema change is involved.

## Acceptance status

| Criterion | Status |
| --- | --- |
| Design preserved: figure, wordmark, palette, eight scenes, animations | **Met** (screenshots) |
| Every page loads with its own title, description, canonical and one H1 | **Met** (50 / 50) |
| Canonical on the final host | **Met in code**; live after deploy |
| Visible, descriptive home H1; no hidden SEO text | **Met** |
| Projects classified honestly; experiments not counted as client work; drawings labelled | **Met** |
| No link leads to an error page | **Met** (internal links tested; dead external links replaced) |
| Filters and ⌘K search work | **Met** |
| 320 to 2560 px and landscape, no sideways scroll | **Met in Chromium**; Firefox and WebKit not verified |
| LCP ≤ 2.5 s | **Met observed; not met in the slow-4G lab** (2.8–4.5 s) |
| CLS ≤ 0.1 | **Met** (0 on every page tested) |
| INP ≤ 200 ms | **Not verifiable in the lab**; check field data after deploy |
| WCAG 2.2 AA | **Met for automated checks** (axe 0, Lighthouse 100); screen-reader pass not done |
| Estimator: correct, consistent with prices, not binding, reset, mobile, handoff | **Met** |
| Contact: validation, no false success, failure states, spam protection, accessible feedback | **Met** (the key path against mocked replies); no rate limit (owner decision) |
| Analytics: meaningful events, no personal data, consent | **Met in code**; no tool installed (owner decision) |
| Structured data valid and honest | **Met** (parses, honest); Google's Rich Results Test not run (no access) |
| Security: no known vulnerabilities, CSP | **Met** |
| No fabricated testimonials, clients, rankings or metrics | **Met** |
| Search Console and Bing | **Owner** |
| Automated tests pass | **Met** |
| Documentation | **Met**: 23 documents in this folder |
