# Route test report

Date: 2026-12-05. Every result below comes from a command or test that was actually run. "Live" means production (`https://www.thepragnesh.in`), fetched with curl from this environment. "Build" means `npm run build` served by `scripts/serve-dist.mjs`, which applies the same clean URLs, redirects and headers as `vercel.json`.

## The routes

The site has **50 indexable pages and one 404 page**, all prerendered to static HTML:

| Group | Count | Paths |
| --- | --- | --- |
| Main | 9 | `/`, `/work`, `/services`, `/solutions`, `/pricing`, `/faq`, `/about`, `/contact`, `/privacy` |
| Services | 9 | `/services/website-development`, `/services/3d-website-development`, `/services/web-application-development`, `/services/saas-development`, `/services/mobile-app-development`, `/services/desktop-software-development`, `/services/custom-software-development`, `/services/api-development`, `/services/ai-development` |
| Industries | 4 | `/solutions/hospital-management-software`, `/solutions/pharmacy-management-software`, `/solutions/school-management-software`, `/solutions/school-bus-tracking-software` |
| Hiring | 2 | `/hire/freelance-developer-ahmedabad`, `/hire/remote-developer-india` |
| Case studies | 26 | `/work/<id>` for every entry in `src/data/projects.js` |
| Not found | 1 | `404.html`, served with status 404 for any unknown path |

The blog (`/blog`) exists in code, but its three articles are drafts. It is not in the sitemap and not prerendered until they are published.

## Live checks (production, 2026-12-05)

| Request | Result |
| --- | --- |
| `https://thepragnesh.in/` | **308** → `https://www.thepragnesh.in/` |
| `https://thepragnesh.in/work/tripkoz?x=1` | **308** → `https://www.thepragnesh.in/work/tripkoz?x=1` (path and query kept) |
| `https://www.thepragnesh.in/` | 200 |
| `https://www.thepragnesh.in/robots.txt`, `/sitemap.xml`, `/llms.txt` | 200 each |
| `https://www.thepragnesh.in/nope-404` | **404**, HTML 404 page |
| `http://` on either host | not testable here (the proxy resolves only HTTPS); Vercel upgrades HTTP to HTTPS by default |
| All 50 sitemap URLs | listed on the **bare** domain, so each one was a 308 hop (fixed in code, see below) |

**Main finding:** production already sends the bare domain to www, but every canonical tag, `og:url`, sitemap `<loc>`, the robots `Sitemap:` line and every JSON-LD `@id` pointed at the bare domain. Every canonical therefore pointed at a URL that redirects. This is fixed in code: `SITE` in `src/seo/routes.js` is now `https://www.thepragnesh.in`, and `vercel.json` also carries the same host redirect, so it survives a change of hosting account. `tests/unit/domain.test.mjs` guards it. **It reaches production only once this branch is deployed.**

## TripKoz and the other external project links

The brief asks for the TripKoz live URL to be tested. Results (curl and a real Chromium, 2026-12-05):

| Project | Link on the site (before) | Answer |
| --- | --- | --- |
| TripKoz | https://www.tripkoz.com (and https://tripkoz.com) | **402**, `x-vercel-error: DEPLOYMENT_DISABLED`, page text "This deployment is temporarily paused" |
| BazaarTop | https://www.bazaartop.in | **402**, paused |
| President Hotel | https://presidenthotel.vercel.app | **402**, paused |
| Krishna Stone | https://krishnastonesupplyers.in | **402**, paused |
| Aapnu Kathiyawad | https://aapnu-kathiyavadi.vercel.app | **404**, `DEPLOYMENT_NOT_FOUND` |

All five public project sites are down, so a "Visit live site" button sent visitors to an error page. Fix: `src/data/projects.js` moves these links to `offlineUrl`, and the case study shows "The public site is offline for the moment. Ask me for a walkthrough on a call." instead of a dead link. Restoring the sites is a manual action (MANUAL-ACTIONS-REQUIRED.md §2); once a site answers 200 again, remove its id from the `OFFLINE` list and the button returns.

The TripKoz case study page itself (`/work/tripkoz`) loads with status 200 live and in the build, with its own title, description, canonical and `CreativeWork` JSON-LD.

## Automated route tests (build)

`tests/e2e/routes.spec.js`, run with Playwright (Chromium) on the final build:

| Test | Result |
| --- | --- |
| `<path> loads with its own metadata`: all 50 paths (status 200, title, description, canonical on www, exactly one H1, no console errors) | 50/50 pass |
| The HTML carries the content and metadata before any JavaScript | pass |
| An unknown URL answers 404 and is `noindex` | pass |
| A trailing slash redirects to the clean URL | pass |
| robots.txt and the sitemap list the real pages | pass |
| Old one-page anchors (`/#work` and others) land on the right section | pass |
| Every internal link on every main page points at a page that exists | pass |
| Every FAQ answer is in the HTML, not only the open one | pass |
| Landing pages link to the work that proves them | pass (was the 1 failure in the baseline run: a strict-mode locator matched two links during the page curtain; the locator now uses the exact name) |
| A page in its own chunk opens by in-app navigation and updates the head | pass |
| The home heading says who, what and where in visible words (new) | pass |
| A project whose public site is down says so instead of linking to an error page (new) | pass |

The build also runs `scripts/seo-check.mjs`, which fails the build on: a missing or duplicate title or description, a canonical that is not `SITE + path`, an accidental `noindex`, anything other than one H1, invalid JSON-LD, a broken internal link, an image without alt, a sitemap out of step with the pages, a robots.txt that blocks the site, an indexable 404, orphan pages and (new) an inline script whose hash is missing from the Content-Security-Policy. Final result: **"SEO check passed: 50 pages, 0 warning(s)."**

## Search and AI crawler user-agents (live)

Requests to `/`, `/work/tripkoz`, `/robots.txt`, `/sitemap.xml` and `/llms.txt` with the user-agents of Googlebot, bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, ChatGPT-User and GPTBot all answered **200**. This shows that production does not block by user-agent string. It does not prove what the real crawlers receive from their own IP ranges; Search Console's URL inspection and Bing's URL inspection are the way to confirm that (MANUAL-ACTIONS-REQUIRED.md §4).
