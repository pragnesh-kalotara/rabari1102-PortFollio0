# SEO regression tests

These protect the SEO, entity and honesty work from silent regressions. **Local checks** run in CI (`.github/workflows/seo-ci.yml`) and need no network. **External checks** contact real sites and are run by hand after a deploy, so CI never depends on, or sends traffic to, production, search engines or IndexNow.

**Updated:** 2026-12-24.

## 1. Local checks (CI)

| Command | What it does |
| --- | --- |
| `npm test` | Unit tests, a second or two, no browser |
| `npm run build` | Builds and prerenders every page, then runs `scripts/seo-check.mjs` and `scripts/csp-check.mjs`. Any error stops it. |
| `node scripts/crawl-site.mjs http://127.0.0.1:4173`, while `npm run preview` runs | Opens every page over HTTP the way a visitor and a search engine get it |
| `npm run test:e2e` | Browser tests against the built site, about three minutes |

The results of the last complete run are in [HANDOFF-REPORT.md](HANDOFF-REPORT.md).

### Unit tests (`tests/unit/`)

| File | Guards |
| --- | --- |
| `routes.test.mjs` | An address for every page and project; titles and descriptions used once, complete and without placeholders; the www host; canonicals; unknown addresses not indexable; only supported structured data; breadcrumbs; drafts unpublished; dates. |
| `landing.test.mjs` | The short and the full list of service pages agree. Every page states my role, a real example and its limits. **Specialist claims stay within the evidence:** React Native, Flutter, Spring Boot, WordPress, Shopify and n8n claims fail the test. No prices. |
| `proof.test.mjs` | **One fact, said one way.** Reads every text of the site, the generated heads and the llms files for: working offline, what is released, who owns what, sample data, live links, and pictures that are drawn and not screenshots. |
| `facts.test.mjs` | Experience in years from the dates of the jobs. The availability line names no month unless it has an end date, and a dated one ends on its day, Indian time. Links that are not live stay out of the llms files. The Person in the structured data. |
| `content.test.mjs` | Project ids, counts, and the kinds of work kept apart: client, team, own. |
| `search.test.mjs` | The quick search: every question in the brief leads to the right page first; spelling, punctuation and scripts; every page can be found; unknown words. |
| `brief.test.mjs` | The text of the brief, the WhatsApp and email links it becomes, long and non-Latin text. |
| `track.test.mjs` | Events carry a name from a fixed list and addresses of this site's pages, and nothing else. No component talks to an analytics tool directly. |
| `headers.test.mjs` | The security headers stay, the two configurations agree, and the content policy is proposed and not enforced. |
| `share.test.mjs` | Each share card says what its page says, and its picture exists. |
| `styles.test.mjs` | Nothing waits hidden for a script that may never arrive. |

### The build's own check (`scripts/seo-check.mjs`)

It stops the build on: a missing or repeated title or description; a placeholder (`undefined`, `NaN`, `[object Object]`) in visible text; a canonical that is not the page's own address; not exactly one H1; invalid structured data, an `@id` that leads nowhere, or any rating; a missing picture; a link or #fragment without a target; an orphan page; a sitemap that differs from the pages, or a date that is in the future or not the page's own. It warns when the availability note has run out, or when a project link was last checked more than 120 days ago.

### Browser tests (`tests/e2e/`)

| File | Guards |
| --- | --- |
| `grid.spec.js` | **Every kind of page at every width:** home, local hiring, service, case study, contact and error page at 360, 390, 430, 768, 1363 and 1440 pixels, with the keyboard alone, with reduced motion, and with a script that comes late. |
| `plain.spec.js` | The same pages and widths, and also `/faq` and `/about`, with JavaScript off and with a script that fails: every word visible, no button that does nothing. |
| `contact.spec.js` | Contact links on the first screen; the form before, without and after its script; an empty brief, a wrong email, foreign numbers, non-Latin and very long text; the handoff to WhatsApp and email. `window.open` is replaced first, so no test opens a real chat. |
| `search.spec.js` | The quick search with the keyboard, a mouse and on a phone; focus; unknown words; what is typed goes nowhere. |
| `proof.spec.js` | The availability note at the turn of the year, seen from three time zones; a page opened by a click has the same head as a fresh one; the action at the end of every case study; the three public repositories; labels on drawn previews; share cards. |
| `pictures.spec.js` | Every picture is downloaded at about the size it is drawn, and none that is not shown. |
| `responsive.spec.js` | 15 widths without sideways scrolling; no word or button past the edge on any page at 320 and 390 pixels, with the site's fonts and with the phone's own; the main button of every service page on a phone's first screen; nothing printed over anything else in the film on 15 screens. |
| `start.spec.js` | A page can be used while a slow processor is still starting it: keyboard, scrolling, search and links, without anything being drawn a second time. |
| `csp.spec.js` | Every page with the security policy enforced: nothing is blocked. |
| `a11y.spec.js` | WCAG 2.2 AA, automated, on every kind of page and in the quick search. |
| `interactions.spec.js` | Navigation, menu, page changes, the film, the work filter, folding lists, the contact form's topic. |
| `routes.spec.js` | Every page answers 200 with its own head and text before any script; the 404; redirects; every internal link on the main pages. |

## 2. External checks (by hand, after a deployment)

| Command | Purpose | Expected |
| --- | --- | --- |
| `npm run check:crawl -- https://www.thepragnesh.in` | The same crawl, on the live site | "Crawl passed." |
| `npm run check:demos` | Compares the project sites with the recorded `liveStatus` | "All demo links match" |
| `npm run indexnow`, then `npm run indexnow -- --send` | Tells IndexNow engines what changed | The first lists the addresses, the second sends them |
| Rich Results Test | Structured data as Google reads it | No errors |
| PageSpeed Insights | Real visitors' numbers, once there are enough visitors | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile |

## 3. When a test fails

- **A specialist-claim test fails:** don't loosen the regex. Either remove the claim, or add the project that proves it to `src/data/projects.js` and reference it.
- **The availability warning appears:** update `availability` and `availableUntil` in `src/data/site.js`. Until then the pages say "Ask me for the next start date".
- **A test in `proof.test.mjs` fails:** a text says a fact differently from the others. Correct the text, or the one place in `projects.js` or `site.js` where the fact is kept.
- **"A page is missing from PAGES" or the search test names a page:** add the new page to `src/lib/track.js` and `src/data/search-index.js`.
- **The lastmod check fails:** set the page's `updated` date to the day its content really changed.
- **The crawl reports a soft 404:** an unknown URL returned 200. Check `error_page` in `deploy/nginx.conf`, and that `dist/404.html` was built.
