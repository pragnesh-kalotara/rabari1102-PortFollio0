# SEO baseline (before this round of work)

Captured on 2026-12-07, before any of the changes in [SEO-IMPLEMENTATION-REPORT.md](SEO-IMPLEMENTATION-REPORT.md) were made. Nothing has been deployed. Production still serves the baseline state described here.

Status words used in every report in this folder: PASS, FAIL, IMPLEMENTED, VERIFIED LOCALLY, VERIFIED IN PRODUCTION, NEEDS OWNER INPUT, NEEDS POST-DEPLOYMENT VERIFICATION, NOT APPLICABLE.

## 1. Repository state

| Item | Value |
| --- | --- |
| Branch | `main` (last commit `e4d4db0`, the merge of PR #6 "cinematic-portfolio") |
| Uncommitted entries before this work | 112, all from the cinematic and earlier SEO work. The full list is in [baseline/git-status-before.txt](baseline/git-status-before.txt) |
| Handling | Those changes were kept. Nothing was reverted, stashed or committed. |

## 2. Production crawl (https://thepragnesh.in, 2026-12-07)

Raw output: [baseline/CRAWL-PRODUCTION-BEFORE.csv](baseline/CRAWL-PRODUCTION-BEFORE.csv), produced by `npm run check:crawl -- https://thepragnesh.in`.

| Check | Result | Status |
| --- | --- | --- |
| URLs in the production sitemap | 50 | n/a |
| Sitemap host | `https://thepragnesh.in`, without www. Every URL answers 308 and redirects to `https://www.thepragnesh.in`, so every entry in the sitemap is a redirect. | FAIL |
| Canonical host | non-www, so every canonical points at a URL that redirects | FAIL |
| Titles containing "undefined" | 10 case studies: aapnu-kathiyawad, velocity, aurra-green, vadwala-dham, rect, utkal-samaj, ganga-dairy, vedhasaya, business-websites, experiments | FAIL |
| Home page H1 text | "PRAGNESH", because the rest was only in an `aria-label` | FAIL |
| `/work?utm_source=test` canonical | `https://thepragnesh.in/work` (non-www) | FAIL |
| `/WORK` (wrong case) | 404 | PASS |
| `/work/` (trailing slash) | 308 to `/work` | PASS |
| Unknown URL | 404 | PASS |
| HTTPS headers | HSTS `max-age=63072000`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, Referrer-Policy and Permissions-Policy present. No `X-Robots-Tag`. | PASS |
| Pages that answer 200 | 50 of 50, each reached after one redirect | PASS, with the redirect noted above |

## 3. Content and evidence baseline

| Area | Finding before this work |
| --- | --- |
| Service pages | 10 under `/services/`, 4 under `/solutions/`, 2 under `/hire/`. There was no frontend page and no Android page. |
| Mobile page | Claimed React Native work. No React Native project exists in the portfolio or on GitHub. |
| AI page | Implied RAG and "voice agents" as delivered client work. The evidence: DataPilot and VoxDesk are personal builds, Velocity is the owner's own product and has not launched, and Qfact and Telep-AI are team work. BazaarTop and Velocity were counted as client projects (18); the owner confirmed both are their own products, so the count is 16. |
| Page decision content | Pages had no "my role", no named example, no "what is not included" section, and no contact prefill for the service. |
| `/services` | Listed the service groups but did not link to every service, solution and hire page. |
| Facts | Years of experience were hard-coded (a `CAREER_START` constant) and not derived from the employment records. The availability note had no end date. The Person had no image and no `worksFor`. |
| Live demo links | 6 answer 402 (the Vercel deployment is paused) and 8 answer 404. `www.krishnastonesupplyers.in` fails the TLS check. See [EXTERNAL-LINK-AUDIT.md](EXTERNAL-LINK-AUDIT.md). |
| Analytics | Only the click tracking from an earlier version: tel, mailto and WhatsApp. No page events and no attribution. |
| IndexNow | A submit script existed, with no production guard, no 5-minute guard, no log and no lastmod check. |
| Favicon | SVG and apple-touch-icon only. Google does not list SVG as a supported favicon format. |

## 4. Performance baseline (lab, Lighthouse mobile, simulated throttling, local production build)

| Metric (median of 3) | Before | Source |
| --- | --- | --- |
| LCP | 7.51 s (LCP element: one letter of the animated title) | [baseline/lighthouse-home-mobile-before.json](baseline/lighthouse-home-mobile-before.json) |
| Performance score | 74 | same |
| TBT | 43 ms | same |
| CLS | 0 | same |

There is no field data (CrUX) for this origin. PageSpeed Insights reports "no data" when traffic is too low, and that is expected for a personal site.

## 5. AI and search visibility baseline

See [AI-VISIBILITY-BASELINE.csv](AI-VISIBILITY-BASELINE.csv). Summary: in 12 web searches run on 2026-12-07 (branded and unbranded), no result was from thepragnesh.in or named Pragnesh Kalotara. Branded searches return other people named Pragnesh (Joshi, Shah, Prajapati, Mer, Gajera). This is a name-collision risk that the entity work in [STRUCTURED-DATA-AUDIT.md](STRUCTURED-DATA-AUDIT.md) addresses.
