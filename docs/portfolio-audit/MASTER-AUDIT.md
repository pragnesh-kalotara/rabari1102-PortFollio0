# Master audit: thepragnesh.in

Date: 2026-12-05. Site: https://www.thepragnesh.in (the bare domain redirects to it). Owner: Pragnesh Kalotara, independent full-stack developer and team lead, Ahmedabad, Gujarat, India.

This is the entry point. It lists every issue found, with its severity and status, and links to the report that holds the evidence. Results and scores are in [FINAL-REPORT.md](FINAL-REPORT.md).

## Scope and rules followed

- The existing site was audited, fixed and tested. **It was not redesigned**: the character figure, the PRAGNESH wordmark, the red/black/cream palette, the eight-scene home page and its animations are unchanged except for the fixes listed below.
- The whole codebase was read before any change. No page, component or SEO system was duplicated; no dependency was added (one was upgraded for security, see F-05).
- Nothing was fabricated: no testimonials, clients, rankings or metrics. Where a fact could not be checked, it is marked "confirm" or listed for the owner.
- No external account, DNS record, hosting setting or production deployment was changed. Those steps are in [MANUAL-ACTIONS-REQUIRED.md](MANUAL-ACTIONS-REQUIRED.md).
- Every "pass" in these reports comes from a test or measurement that was run.

## Method and environment

| What | How |
| --- | --- |
| Code | Every file in `src/`, `scripts/`, `tests/`, `public/`, `index.html`, `vercel.json`, `package.json` read |
| Production | curl (status codes, redirects, headers, HTML) and Chromium, 2026-12-05 |
| "Before" | The original commit `e4d4db0` (what production serves), built and served locally |
| "After" | This branch, built and served locally with the same headers as `vercel.json` |
| Browsers | Chromium (Playwright). **Firefox and WebKit are not installed here and were not run.** |
| Performance | Lighthouse 12.8.2, mobile, simulated slow 4G and 4× CPU, two runs per page |
| Accessibility | axe-core (WCAG 2.0–2.2 A/AA tags) on 14 pages; Lighthouse; keyboard tests. No screen reader. |
| Not reachable from here | Google's Rich Results Test, Search Console, Bing Webmaster Tools, the Vercel account that serves production |

## Issue register

Severity: **High** = wrong information, a broken path, a security advisory or a search-engine blocker; **Medium** = a visible defect or a measurable loss; **Low** = polish, maintainability or a small risk.

### Fixed in this branch (28)

| ID | Issue | Severity | Area | Evidence |
| --- | --- | --- | --- | --- |
| F-01 | Canonical, `og:url`, sitemap, robots and JSON-LD all pointed at the bare domain, which redirects to www | High | SEO | BROKEN-FUNCTIONALITY-REPORT.md BF-01 |
| F-02 | "Visit live site" sent visitors to error pages for five projects; a FAQ still called TripKoz "live" | High | Function | BF-02, ROUTE-TEST-REPORT.md |
| F-03 | The home page had no visible H1: only the letters P-R-A-G-N-E-S-H, with the description in `aria-label` | High | SEO, accessibility | TECHNICAL-SEO-REPORT.md |
| F-04 | Own products and experiments (BazaarTop, Velocity, Experiments) counted and labelled as client work (19 instead of 16); the projects scene said "real clients" for all | High | Content honesty | PROJECT-PORTFOLIO-AUDIT.md |
| F-05 | `react-router` 6.30 with known advisories (npm audit: 1 high, 1 moderate) | High | Security | SECURITY-AUDIT.md S-01, BF-07 |
| F-06 | No Content-Security-Policy | Medium | Security | SECURITY-AUDIT.md S-02, S-03 |
| F-07 | "26 shipped products" in the home answers, the /work title and llms.txt (not all are shipped); counts typed by hand | Medium | Content honesty | PROJECT-PORTFOLIO-AUDIT.md, TECHNICAL-SEO-REPORT.md items 14–15 |
| F-08 | Drawn interface previews were labelled only on the large cover; small covers could pass as screenshots | Medium | Content honesty | PROJECT-PORTFOLIO-AUDIT.md |
| F-09 | Titles rewrapped when the headline font arrived: CLS 0.127–0.188 on three pages | Medium | Performance | BF-05 |
| F-10 | The hero figure was downloaded twice; later scenes' figures loaded before first paint | Medium | Performance | BF-06 |
| F-11 | Landscape phones: "Welcome to my world" ran across the wordmark | Medium | Responsive | BF-04, MOBILE-RESPONSIVE-REPORT.md |
| F-12 | Estimator: on a phone the price kept the opening figure until scrolled into view, also for screen readers | Medium | Conversion | BF-11 |
| F-13 | Estimator: the lowest figure was below the advertised "from" price for 4 of 5 project types | Medium | Conversion | CONVERSION-TEST-REPORT.md |
| F-14 | ⌘K palette missed multi-word and tech searches ("pharmacy desktop", "kotlin") | Medium | Function | BF-03 |
| F-15 | Every page preloaded a font no page uses; the H1 font was not preloaded | Low | Performance | BF-10 |
| F-16 | A heading on /about passed contrast by a hair (4.67:1, once measured 4.46:1) | Low | Accessibility | BF-08 |
| F-17 | A flaky e2e test (two matching links during the page curtain) | Low | Testing | BF-09 |
| F-18 | No way to reset the estimator | Low | Conversion | BF-12 |
| F-19 | The hero's H1 and buttons appeared only at 3.3 s | Low | UX | UI-UX-AUDIT.md |
| F-20 | Phone hero text depended on the figure behind it for contrast | Low | Accessibility | ACCESSIBILITY-REPORT.md |
| F-21 | Role chips collided with the heading on short phones | Low | Responsive | MOBILE-RESPONSIVE-REPORT.md |
| F-22 | The availability line was too wide at 320–360 px | Low | Responsive | MOBILE-RESPONSIVE-REPORT.md |
| F-23 | The bare-domain redirect existed only in a hosting dashboard, not in the repository | Low | Operations | TECHNICAL-SEO-REPORT.md item 5 |
| F-24 | The estimator's agency figure was not labelled as his own estimate | Low | Content honesty | CONVERSION-TEST-REPORT.md |
| F-25 | Landing pages described agencies and other freelancers negatively | Low | Brand | COMPETITOR-ANALYSIS.md, GEO-AEO-STRATEGY.md |
| F-26 | Structured data had no `Occupation`; image captions did not say which images are drawings | Low | Structured data | STRUCTURED-DATA-REPORT.md |
| F-27 | The SEO brand docs counted BazaarTop as client work | Low | Docs | PERSONAL-BRAND-STRATEGY.md |
| F-28 | The Node version was not declared, and React Router 7 needs Node 20 | Low | Operations | MANUAL-ACTIONS-REQUIRED.md §1 |

### Open: needs the owner (14)

| ID | Issue | Severity | Next step |
| --- | --- | --- | --- |
| O-01 | Production does not serve this branch yet, and is hosted on a Vercel account or project this audit could not see | High | MANUAL-ACTIONS-REQUIRED.md §1 |
| O-02 | Five project sites are down (four paused with 402, one 404) | High | §2 |
| O-03 | thepragnesh.in did not appear for any of the 10 queries checked, including the owner's name | High | §4, §5; SEARCH-VISIBILITY-BASELINE.md |
| O-04 | Whether production has a Web3Forms key, and whether enquiries arrive by email, is unknown | Medium | §3 |
| O-05 | Home page lab LCP 4.5 s (target 2.5 s), held by the wordmark's entrance animation, kept by design | Medium | §7; PERFORMANCE-BEFORE-AFTER.md |
| O-06 | No testimonials and no photo | Medium | §5 |
| O-07 | Not tested in Firefox, Safari, real phones or with a screen reader | Medium | §8 |
| O-08 | 18 projects' status (finished, in use) not stated in the data | Low | §6 |
| O-09 | "Same app. Different receipt." speaks negatively of agencies | Low | §7 |
| O-10 | No analytics tool, so no conversion data | Low | §7 |
| O-11 | No CAPTCHA or rate limit on the form (honeypot only) | Low | §7 |
| O-12 | `thepragnesh.in` attached, unverified, to another Vercel project | Low | §1 step 5 |
| O-13 | "3.8 years" of experience goes stale | Low | §6 |
| O-14 | Three draft articles unpublished | Low | §6 |

**Totals: 42 issues.** Fixed 28 (High 5, Medium 9, Low 14). Open 14 (High 3, Medium 4, Low 7), all needing the owner's accounts, facts or decisions.

## Reports in this folder

| Report | Covers |
| --- | --- |
| [FINAL-REPORT.md](FINAL-REPORT.md) | Results, scores, tests, files changed, deployment, acceptance |
| [IMPLEMENTATION-TRACKER.md](IMPLEMENTATION-TRACKER.md) | Status of each of the 28 phases |
| [MANUAL-ACTIONS-REQUIRED.md](MANUAL-ACTIONS-REQUIRED.md) | What only the owner can do |
| [BROKEN-FUNCTIONALITY-REPORT.md](BROKEN-FUNCTIONALITY-REPORT.md) | Defects reproduced and fixed (BF-01 to BF-12) |
| [ROUTE-TEST-REPORT.md](ROUTE-TEST-REPORT.md) | 50 pages, 404, redirects, TripKoz and the other project links |
| [UI-UX-AUDIT.md](UI-UX-AUDIT.md) | The eight scenes and the inner pages |
| [MOBILE-RESPONSIVE-REPORT.md](MOBILE-RESPONSIVE-REPORT.md) | 19 sizes, landscape geometry, screenshots |
| [ANIMATION-PERFORMANCE-REPORT.md](ANIMATION-PERFORMANCE-REPORT.md) | Motion architecture, frame timing |
| [PERFORMANCE-BEFORE-AFTER.md](PERFORMANCE-BEFORE-AFTER.md) | Lighthouse before and after |
| [PROJECT-PORTFOLIO-AUDIT.md](PROJECT-PORTFOLIO-AUDIT.md) | All 26 projects, classification, live links |
| [TECHNICAL-SEO-REPORT.md](TECHNICAL-SEO-REPORT.md) | 16-point checklist, titles, H1, robots, sitemap |
| [STRUCTURED-DATA-REPORT.md](STRUCTURED-DATA-REPORT.md) | JSON-LD by page, what is deliberately not used |
| [AI-CRAWLER-AUDIT.md](AI-CRAWLER-AUDIT.md) | Crawler access, llms files, safety |
| [GEO-AEO-STRATEGY.md](GEO-AEO-STRATEGY.md) | The 12 questions and where they are answered |
| [KEYWORD-MAPPING.csv](KEYWORD-MAPPING.csv) | 18 keywords and 11 customer questions, one page each |
| [COMPETITOR-ANALYSIS.md](COMPETITOR-ANALYSIS.md) | Nine competitors |
| [PERSONAL-BRAND-STRATEGY.md](PERSONAL-BRAND-STRATEGY.md) | Bio, headline, profiles |
| [BACKLINK-STRATEGY.md](BACKLINK-STRATEGY.md) | Earned links only |
| [SECURITY-AUDIT.md](SECURITY-AUDIT.md) | Dependencies, CSP, headers |
| [ACCESSIBILITY-REPORT.md](ACCESSIBILITY-REPORT.md) | WCAG 2.2 AA results |
| [CONVERSION-TEST-REPORT.md](CONVERSION-TEST-REPORT.md) | Estimator, contact form, analytics |
| [SEARCH-VISIBILITY-BASELINE.md](SEARCH-VISIBILITY-BASELINE.md) | 50 queries, 10 checked |

The earlier SEO work's documents stay in [`docs/seo/`](../seo/README.md).
