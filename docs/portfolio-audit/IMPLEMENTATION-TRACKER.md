# Implementation tracker

Date: 2026-12-05. One row per phase of the brief. **Done** means implemented and verified by a test or a measurement that was run. **Owner** means it needs an account, a fact or a decision only the owner has (see MANUAL-ACTIONS-REQUIRED.md). **Not done** says why.

The tracker from the earlier SEO work is [`docs/seo/SEO-IMPLEMENTATION-TRACKER.md`](../seo/SEO-IMPLEMENTATION-TRACKER.md).

| # | Phase | Status | What was done | Verified by | Report |
| --- | --- | --- | --- | --- | --- |
| 1 | Codebase and live audit | Done | Every source file, script and config read before any change; production fetched with curl and Chromium | — | MASTER-AUDIT.md |
| 2 | Domain, DNS, canonical | Done in code, **owner to deploy** | Canonical host www everywhere (`SITE`), host redirect in `vercel.json`; DNS and hosting untouched | unit `domain.test.mjs`, e2e canonical on 50 pages, seo-check | TECHNICAL-SEO-REPORT.md, ROUTE-TEST-REPORT.md |
| 3 | Page-by-page testing, TripKoz | Done | 50 pages + 404 tested; TripKoz and four other project sites found down, dead links replaced by an offline note | e2e (107), sweep (342 loads), curl | ROUTE-TEST-REPORT.md |
| 4 | Home page, eight scenes | Done | Visible H1; foot sooner; phone contrast; landscape overlap fixed; project labels by group; design kept | e2e, screenshots | UI-UX-AUDIT.md |
| 5 | Animation and scroll performance | Done | No GSAP in the project (none added); figures attach near the viewport; hero image fetched once | frame timing, Lighthouse | ANIMATION-PERFORMANCE-REPORT.md |
| 6 | Responsive, 320 to 2560 px and landscape | Done in Chromium; **Firefox/WebKit not run** | Fixes for ≤ 360 px, short phones and landscape | sweep at 19 sizes, e2e, screenshots | MOBILE-RESPONSIVE-REPORT.md |
| 7 | Project portfolio | Done; **owner to confirm 18 statuses** | Three groups (16 client, 3 own, 7 team), counts from data, previews labelled, offline sites handled | unit and e2e | PROJECT-PORTFOLIO-AUDIT.md |
| 8 | Filters and ⌘K search | Done | Palette matches every word against label, hint, group, sector, categories and stack | e2e palette test | BROKEN-FUNCTIONALITY-REPORT.md (BF-03) |
| 9 | Home page SEO | Done | H1 "Freelance full-stack, web & app developer in Ahmedabad, Gujarat", visible; PRAGNESH typography kept; no hidden SEO text | e2e "home heading says who, what and where" | TECHNICAL-SEO-REPORT.md |
| 10 | Technical SEO | Done | Checklist 9/16 → 16/16 | seo-check (fails the build on regressions) | TECHNICAL-SEO-REPORT.md |
| 11 | robots.txt and sitemap | Done | www sitemap, generated from routes; robots points to it | e2e, seo-check | TECHNICAL-SEO-REPORT.md |
| 12 | Structured data | Done; **owner to validate after deploy** | www `@id`s, `Occupation`, `Person.image`, honest image captions; no fake reviews or address | unit, seo-check (JSON-LD parses) | STRUCTURED-DATA-REPORT.md |
| 13 | Crawler access | Done | Crawler user-agents get 200 live; content in HTML without JS; llms files corrected | curl, e2e | AI-CRAWLER-AUDIT.md |
| 14 | Keywords (18) and customer questions (11) | Done | Each mapped to one page; no duplicate targets | — | KEYWORD-MAPPING.csv |
| 15 | Service, industry and hire pages | Done | 15 existing pages checked, none duplicated; copy about agencies and other freelancers rewritten as positive statements; TripKoz FAQ no longer says "live" | e2e (all 50 pages), seo-check | COMPETITOR-ANALYSIS.md |
| 16 | Competitors | Done | Nine competitors compared; gaps listed | — | COMPETITOR-ANALYSIS.md |
| 17 | AEO / GEO (12 questions) | Done | Each question mapped to a page with a direct answer; no hidden AI instructions | read-through; seo-check | GEO-AEO-STRATEGY.md |
| 18 | Personal brand | Done (docs); **owner to act** | Bio, headline, profile plan; BazaarTop no longer counted as client work in the brand docs | — | PERSONAL-BRAND-STRATEGY.md, BACKLINK-STRATEGY.md |
| 19 | Search Console and Bing | **Owner** | Steps written; nothing submitted (needs the owner's accounts) | — | MANUAL-ACTIONS-REQUIRED.md §4 |
| 20 | Performance | Done; home LCP target **not met in the lab** | −768 KB on the home page; CLS 0 everywhere; Anton preloaded | Lighthouse, 2 runs per page | PERFORMANCE-BEFORE-AFTER.md |
| 21 | Estimator | Done | Stale price on phones fixed; Reset added; never below the advertised price; agency figure labelled as an estimate | unit, e2e, journey script (22/22) | CONVERSION-TEST-REPORT.md |
| 22 | Contact and conversion | Done in code; **owner to check the key in production** | All paths tested, including mocked Web3Forms success and failures | journey script (22/22), mocked form script (22/22), e2e | CONVERSION-TEST-REPORT.md |
| 23 | Analytics | Done in code; **owner to choose a tool** | Events fire once, carry no personal data; none sent today (no tool installed) | journey scripts | CONVERSION-TEST-REPORT.md |
| 24 | Accessibility, WCAG 2.2 AA | Done (automated); **screen-reader pass not done** | Visible H1, wordmark `aria-hidden`, contrast fix, no double announcements | axe on 14 pages: 0 violations; Lighthouse 100 | ACCESSIBILITY-REPORT.md |
| 25 | Security | Done | `react-router-dom` 7 (npm audit 2 → 0), CSP with hashed inline scripts, guard in the build | npm audit, e2e under the CSP | SECURITY-AUDIT.md |
| 26 | Automated tests | Done | New: 6 unit tests (canonical host, project groups, offline links, advertised prices), 3 e2e tests plus new checks inside existing ones (palette words, canonical on www), two journey scripts in `scripts/audit/` | unit 38 → 44, e2e 104 (1 failing) → 107 passing | FINAL-REPORT.md |
| 27 | Search visibility baseline (50 queries) | Partly done | 10 of 50 checked with the available search tool; Google, Bing and AI assistants not scraped (their terms forbid it) | — | SEARCH-VISIBILITY-BASELINE.md |
| 28 | Final documentation | Done | 23 documents in this folder | — | MASTER-AUDIT.md, FINAL-REPORT.md |

## Follow-ups

| Item | Owner | When |
| --- | --- | --- |
| Deploy, then the checks in MANUAL-ACTIONS-REQUIRED.md §1 | owner | day 1 |
| Restore or replace the five paused project sites | owner | week 1 |
| Search Console, Bing, IndexNow, Rich Results | owner | day of deploy |
| Firefox and WebKit run, a real-phone check, a screen-reader pass | owner or developer | week 1 |
| Core Web Vitals field data (INP) | owner | 28 days after deploy |
| Visibility re-check (50 queries) | owner | monthly |
