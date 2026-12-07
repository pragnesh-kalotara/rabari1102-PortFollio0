# SEO regression tests

These protect the SEO, entity and honesty work from silent regressions. **Local checks** run in CI (`.github/workflows/seo-ci.yml`) and need no network. **External checks** contact real sites and are run by hand after a deploy, so CI never depends on, or sends traffic to, production, search engines or IndexNow.

## 1. Local checks (CI)

| Command | What fails it | Last result (2026-12-07) |
| --- | --- | --- |
| `npm test` (55 unit tests, `tests/unit/*.test.mjs`) | see below | PASS 55/55 |
| `npm run build` (prerender plus `scripts/seo-check.mjs`) | see below | PASS: 52 pages, 0 warnings |
| `node scripts/crawl-site.mjs http://127.0.0.1:4173` (after `node scripts/serve-dist.mjs 4173`) | a sitemap URL not returning 200, a redirect, a canonical that differs from its URL, a missing title or H1, noindex, a broken internal link or #fragment, an unknown URL returning 200 (soft 404), a query-parameter URL without the clean canonical | PASS: 52/52 indexable |
| `npx playwright test` (39 tests in 4 files, 114 runs counting per-route cases) | see below | PASS 114/114 |

### Unit tests that matter for SEO

| File | Guards |
| --- | --- |
| `routes.test.mjs` | A URL for every page, landing page and project; unique titles and descriptions of a sensible length; no placeholder ("undefined") in any title or description; the production address is the www host; absolute canonicals without trailing slash; unknown URLs are noindex with no canonical; only supported structured-data types; breadcrumbs through the hub pages; drafts unpublished; every indexable page has a lastmod. |
| `landing.test.mjs` | The light index and the full landing data agree. Every page has a role (> 40 chars), a real example project, limits, a valid contact type and an `updated` date. **Specialist claims stay within the evidence:** React Native, Flutter, Spring Boot, WordPress, Shopify and n8n claims fail the test; personal, pre-launch and team labels are required on the AI page. |
| `facts.test.mjs` | Experience merges overlapping jobs (3.8 years on 2026-12-07). Exactly one current job. Availability expires. Every `liveUrl` has `liveStatus` and `liveChecked`, and non-live demos are absent from llms-full. llms.txt matches the page facts. Person `@id`, `sameAs`, `image`, `worksFor`. CreativeWork `creator` vs `contributor`. |
| `track.test.mjs` | Source labels (AI referrers, search, social). "Direct" is never labelled as AI. **No personal data reaches `track()`** from the contact form. |
| `content.test.mjs` | Project ids are unique and URL-safe; a public link is shown only while marked live; portfolio counts add up and separate client, team and personal work; the headline entry count matches the project list; services point at real projects. |

### Build gate (`scripts/seo-check.mjs`)

It fails the build on any of these:
- a missing or duplicate title or description, or duplicate sitemap URLs;
- a placeholder value (`undefined`, `NaN`, `[object Object]`) in visible text;
- invalid JSON-LD, or an `@id` reference that does not resolve;
- an H1 shorter than 3 characters;
- a local image file that is missing;
- a #fragment link without a target;
- a sitemap `lastmod` that is in the future or differs from the page's `updated` date.

It warns (without failing) when the availability note has expired, or when a demo-link check is more than 120 days old.

### End-to-end tests added or changed in this round

- "a service page states my role, a real example and its limits, and carries the service into the contact form" (Android page)
- "/services lists every service, industry and hiring page as plain links"
- "the AI page separates telephony, voice summaries and automation honestly"
- "the HTML itself carries the content and metadata, before any JavaScript": now reads the H1 text, including the visually hidden span on the home page
- "landing pages link to the work that proves them": now checks the link back from the case study to `/solutions/pharmacy-management-software`
- "with reduced motion on a desktop › the home page project links still work": now asserts the URL after Back, and covers the page-switch race fixed in `src/App.jsx`

## 2. External checks (manual, after deploy)

| Command | Purpose | Expected |
| --- | --- | --- |
| `npm run check:crawl -- https://www.thepragnesh.in --report docs/seo/CRAWL-PRODUCTION-AFTER.csv` | Crawl production from its sitemap | same as local, plus HTTPS headers |
| `npm run check:demos` | Compare demo URLs with the recorded `liveStatus` | "All demo links match" (it never fails the build) |
| `npm run indexnow` then `npm run indexnow -- --send` | Notify IndexNow engines of changed URLs | dry run lists the URLs; send logs to `scripts/indexnow-log.jsonl` |
| Rich Results Test / Schema validator | Structured data as Google and Schema.org read it | no errors |
| PageSpeed Insights | Field Core Web Vitals once there is enough traffic | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75 |

## 3. When a test fails

- **A specialist-claim test fails:** don't loosen the regex. Either remove the claim, or add the project that proves it to `src/data/projects.js` and reference it.
- **The availability warning appears:** update `availableUntil` in `src/data/site.js`, or let the note disappear.
- **The lastmod check fails:** set the page's `updated` date to the day its content really changed.
- **The crawl reports a soft 404:** an unknown URL returned 200. Check that `vercel.json` and `dist/404.html` are still deployed.
