# SEO audit (Phase 1)

**Date:** 2026-12-04
**Baseline:** the `HEAD` commit before this branch's changes. It was built locally in a separate git worktree and compared with the new build.

## Method and its limits

**The live site could not be fetched.** Requests from this environment to `thepragnesh.in` were refused by the network proxy (`ENOTFOUND` / 403). So "live" behaviour was not observed directly. Every finding below comes from one of two sources:

- **Built `dist/` output:** what Vercel serves, because `vercel.json` builds with the same `npm run build`.
- **Rendered DOM:** read in Chromium through Playwright.

Do one thing after deploying: run the checks in [DEPLOYMENT-CHECKLIST.md](DEPLOYMENT-CHECKLIST.md) against production.

## Raw HTML vs rendered DOM

The earlier work (`docs/seo-audit.md`, 2026-11-12) had already moved the site from an empty `<div id="root">` shell to build-time prerendering. That was confirmed here:

- **Raw HTML of every route already has its content.** This was tested for `/`, `/work/tripkoz` and `/services`: the `<main>` text is in the HTML file before any JavaScript runs.
- **Per-page head elements are in the raw HTML.** Title, description, canonical and JSON-LD all differ per page.

## Findings at baseline (before this branch)

| # | Finding | Severity | Evidence | Status |
| --- | --- | --- | --- | --- |
| 1 | **Home page had no `<h1>` text naming the service or location.** The visible H1 was the tagline only; "freelance", "developer", "Ahmedabad" and "Gujarat" did not appear in the H1. | High | baseline `dist/index.html` | Fixed: new H1 above the kept tagline |
| 2 | **Home title led with the name.** It was "Pragnesh Kalotara \| Freelance Full-Stack & Backend Developer" and did not mention the location. | High | baseline `<title>` | Fixed: the title requested in the brief |
| 3 | **FAQ answers were not in the HTML until clicked.** `AnimatePresence` only mounted the open answer, so 1 of N answers was in the HTML. | High (AEO) | baseline HTML of `/services` | Fixed: every answer is rendered and collapsed with CSS. An e2e test checks this. |
| 4 | **Experience accordion had the same problem.** | Medium | baseline `/about` | Fixed |
| 5 | **Kinetic headings split into letter `<span>`s** with `aria-hidden` and no accessible name, so screen readers and parsers read fragments or nothing. | Medium | `Kinetic.jsx` | Fixed: `aria-label` on headings, an `sr-only` copy otherwise |
| 6 | **Only 21 indexable URLs.** None targeted a service, industry, pricing or hire query. "Mobile app developer" and "pharmacy billing software" had no page to rank. | High | baseline sitemap | Fixed: 15 landing pages plus /pricing, /faq, /solutions and /privacy, for 40 URLs |
| 7 | **No privacy policy** while a contact form sends personal data to Web3Forms. | Medium (trust) | route list | Fixed: `/privacy`, factual. The owner must still confirm it (see MANUAL-ACTIONS). |
| 8 | **Sitemap `lastmod` was the build date** for every URL. That tells search engines nothing. | Low | baseline `gen-sitemap.mjs` | Fixed: per-page `updated` dates |
| 9 | **No automated SEO regression check.** | Medium | `package.json` | Fixed: `scripts/seo-check.mjs` runs in `npm run build` and fails the build |
| 10 | **No IndexNow.** | Low | — | Added `scripts/indexnow.mjs` and the key file. It is dry-run by default. |
| 11 | **No conversion events.** | Medium | — | `src/lib/track.js`, which sends nothing until an analytics tool is installed |
| 12 | **The name has no search entity.** A web search for "Pragnesh Kalotara" returned nothing about him; results were about other people named Pragnesh. | High (brand) | WebSearch results | Off-site work: see PERSONAL-BRAND-STRATEGY and MANUAL-ACTIONS |
| 13 | **No `llms.txt`.** It is optional and an informal convention. | Low | — | Added, generated from data |
| 14 | **react-router 6 advisories (npm audit).** This existed before the branch. | Medium (security) | `npm audit` | Documented in SECURITY-TEST-REPORT. Needs a v7 upgrade. |

## Already good, so kept

- Prerendered HTML, a real 404 (`noindex`, no canonical) and clean URLs without a trailing slash.
- One canonical per page, Open Graph and Twitter cards, and a 1200×630 share image.
- Real `<a href>` links and breadcrumbs.
- Security headers in `vercel.json`, and `lang="en"`.
- Images: the site uses almost no raster images. Projects are illustrated with CSS and SVG, so image SEO is a small issue here.

## Current state (after)

- **Pages:** 40 indexable pages and 1 noindex 404.
- **SEO check:** `scripts/seo-check.mjs` passes with **0 errors and 0 warnings**. Every title is ≤70 characters and every description is 103–165 characters.
- **Uniqueness:** no duplicate titles or descriptions.
- **Headings:** exactly one H1 per page.
- **Links:** no orphan pages and no broken internal links.
- **Sitemap:** matches the pages exactly.

Full metadata table: [TECHNICAL-SEO-REPORT.md](TECHNICAL-SEO-REPORT.md#page-inventory).
