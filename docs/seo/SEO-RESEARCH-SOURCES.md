# Official documentation research

Verified on **7 December 2026** by fetching each page. "Date" is the last-updated or published date printed on the page; most Google pages print none. Recommendations are paraphrased. The decision column says what this repository does as a result.

Status key (used across docs/seo): PASS · FAIL · IMPLEMENTED · VERIFIED LOCALLY · VERIFIED IN PRODUCTION · NEEDS OWNER INPUT · NEEDS POST-DEPLOYMENT VERIFICATION · NOT APPLICABLE

## Google Search Central and Search Console

| Source | Date | What it says (paraphrased) | Decision here |
|---|---|---|---|
| [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | not shown | Descriptive URLs, unique titles and descriptions, one canonical per piece of content, original content, descriptive alt text. No keyword meta tag, no word-count targets. | IMPLEMENTED: unique title/description per URL enforced by `scripts/seo-check.mjs`. |
| [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | not shown | Clear authorship, first-hand experience, no mass-produced pages written for traffic. | IMPLEMENTED: no city/keyword doorway pages; new service pages only where a shipped project backs them (see SERVICE-COVERAGE-MAP.csv). |
| [Generative AI features / AI optimization guide](https://developers.google.com/search/docs/appearance/ai-features) (changelog of 2 Dec 2026 says it now redirects to `/fundamentals/ai-optimization-guide`) | not shown | No special optimisation for AI Overviews / AI Mode. Google Search ignores llms.txt. Structured data is not required for AI features. `nosnippet` also blocks use in AI Overviews/AI Mode. Search Console has generative-AI performance reporting. | IMPLEMENTED: llms.txt kept as a supplemental factual file only; no snippet restrictions added; documented in CRAWLER-ACCESS-AUDIT.md. |
| [Google common crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) and [Google-Extended](https://developers.google.com/crawling/docs/google-extended) | not shown | Blocking Googlebot removes a site from Search. Google-Extended is a robots.txt token (not a crawler) for training and non-Search grounding; it does not affect Search inclusion or ranking. | PASS: robots.txt allows Googlebot; the training opt-out lines (including Google-Extended) stay commented out as before — the owner's existing preference. |
| [General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) | not shown | Markup must describe visible content; don't misrepresent ownership; never noindex a marked-up page. | IMPLEMENTED: CreativeWork uses `creator` only for solo work and `contributor` for team work. |
| [ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page) | not shown | Valid on an About page, not on the home page. `mainEntity` Person with `name`; recommended `image`, `sameAs`, `description`, dates. | PASS: `/about` is the only ProfilePage. IMPLEMENTED: Person `image` now set (real photo cut-out). |
| [FAQPage](https://developers.google.com/search/docs/appearance/structured-data/faqpage) (fetch returned Google's documentation changelog) | changelog | FAQ rich results stopped showing on 7 May 2026; the documentation was removed in June 2026. | IMPLEMENTED: FAQ content stays visible; FAQPage markup kept only where the page is a real Q&A page and documented as **not** eligible for any Google rich result. |
| [Robots meta tag / X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) | not shown | `nosnippet`, `max-snippet`, `max-image-preview`; restrictive value wins; `data-nosnippet` only on span/div/section. | PASS: indexable pages send `index, follow, max-image-preview:large, max-snippet:-1`; 404 sends `noindex, follow`. |
| [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) | not shown | Google ignores `priority` and `changefreq`; uses `lastmod` only if consistently accurate; list canonical URLs only. | IMPLEMENTED: `lastmod` comes from per-page content dates, never the build date; a regression test fails if a date is in the future or missing. |
| [Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) | not shown | Redirects strongest, then rel=canonical, then sitemap. Self-canonicals with absolute URLs. Link internally to the canonical. | VERIFIED IN PRODUCTION: `thepragnesh.in` and `http://` both 308 to `https://www.thepragnesh.in/`. |
| [Site names](https://developers.google.com/search/docs/appearance/site-names) | not shown | WebSite structured data with `name`/`url` on the home page; optional `alternateName`. | IMPLEMENTED: WebSite node carries `alternateName`. |
| [Favicon in Search](https://developers.google.com/search/docs/appearance/favicon-in-search) | not shown | Square, ≥ 48×48 recommended; listed formats are BMP, GIF, ICO, PNG, JPEG, PPM, TIFF (SVG not listed). | IMPLEMENTED: added `favicon-48.png` and `favicon-192.png` next to the SVG. |
| [Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart) | not shown | Only for JobPosting / BroadcastEvent pages. | NOT APPLICABLE: not used. Sitemaps + Search Console only. |
| [Verifying Googlebot](https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot) | not shown | Reverse + forward DNS, or the published IP JSON; user agents can be spoofed. | Documented in CRAWLER-ACCESS-AUDIT.md. |
| [Image SEO](https://developers.google.com/search/docs/appearance/google-images) | not shown | `<img src>` with descriptive alt; CSS backgrounds not indexed; descriptive filenames; WebP/AVIF supported. | IMPLEMENTED earlier: srcset/sizes, explicit sizes, lazy below fold. |
| [Video structured data](https://developers.google.com/search/docs/appearance/structured-data/video) | not shown | VideoObject needs name, thumbnailUrl, uploadDate; only on pages where the video can be watched. | NOT APPLICABLE: no genuine product videos exist yet (`walkthrough` field ready). |
| [Search Console verification](https://support.google.com/webmasters/answer/9008080) | not shown | Domain property = DNS only, covers all protocols/subdomains. | NEEDS OWNER INPUT: DNS TXT record. |
| [Rich Results Test](https://support.google.com/webmasters/answer/7445569) | not shown | Fetches as Google-InspectionTool; reports eligible rich-result types. | NEEDS POST-DEPLOYMENT VERIFICATION. |
| [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) | not shown | ≥ 2 ListItems with position, name, item. | PASS (unit-tested). |

## Bing and IndexNow

| Source | Date | What it says | Decision |
|---|---|---|---|
| [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) | — | Page served an empty shell to the fetcher; not read. | Re-read in a browser after deploy. |
| [Verify Bingbot](https://www.bing.com/webmasters/help/how-to-verify-bingbot-3905dc26) | — | Same empty shell. | Bing's documented method is reverse DNS (search.msn.com); see CRAWLER-ACCESS-AUDIT.md. |
| [Bing Webmaster blog: AI Performance](https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/) | 13 Oct 2026 (Topics Portfolio beta); AI Performance preview 10/11 Feb 2026 | AI Performance report shows citation activity in Copilot/Bing AI answers; numbers are directional and small sites may not see topics. | Added to POST-DEPLOYMENT-CHECKLIST.md. |
| [IndexNow documentation](https://www.indexnow.org/documentation) | not shown | Key 8–128 chars, file contents equal the key; up to 10,000 URLs per POST; 200/202 ok, 400/403/422/429 errors. | IMPLEMENTED: `scripts/indexnow.mjs` (dry run default, changed-URL detection, retries, log). |
| [IndexNow FAQ](https://www.indexnow.org/faq) | not shown | Submit only added/updated/deleted URLs; wait ≥ 5 min before resubmitting the same URL; use alongside a sitemap. | IMPLEMENTED: state file prevents duplicates; 5-minute guard added. |

## AI search crawlers

| Source | Date | Agents | Decision |
|---|---|---|---|
| [OpenAI crawlers](https://developers.openai.com/api/docs/bots) | not shown | OAI-SearchBot (ChatGPT search, honours robots.txt), ChatGPT-User (user-initiated, robots.txt may not apply), GPTBot (training), OAI-AdsBot. IP lists at openai.com/searchbot.json, chatgpt-user.json, gptbot.json. | Allowed (robots `*`). Training preference unchanged. |
| [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | 4 Nov 2026 | ClaudeBot (training), Claude-User (user retrieval), Claude-SearchBot (search index). Honour robots.txt. IPs at claude.com/crawling/bots.json. | Allowed. Training preference unchanged. |
| [Perplexity crawlers](https://docs.perplexity.ai/guides/bots) | not shown | PerplexityBot (search, not training), Perplexity-User (user fetch, generally ignores robots.txt). IP JSON published. | Allowed. |
| [llms.txt proposal](https://llmstxt.org/) | 3 Sep 2024 | Community proposal, not a standard adopted by search engines. | Kept as a supplemental fact sheet generated from the same data as the pages. |

## Performance, accessibility and schema.org

| Source | Date | Key facts | Decision |
|---|---|---|---|
| [Web Vitals](https://web.dev/articles/vitals) | updated 31 Oct 2024 | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile, mobile and desktop separately. | Targets in PERFORMANCE-BEFORE-AFTER.md. |
| [Optimize LCP](https://web.dev/articles/optimize-lcp) | updated 31 Mar 2025 | Never lazy-load the LCP image; `fetchpriority="high"`; discoverable in initial HTML. | IMPLEMENTED (hero preload). |
| [INP](https://web.dev/articles/inp) | updated 2 Sep 2025 | Lab proxy is Total Blocking Time. | TBT reported from Lighthouse. |
| [CLS](https://web.dev/articles/cls) | not shown | Animate transform, not layout properties. | PASS (hero uses transform-only settle). |
| [CrUX](https://developer.chrome.com/docs/crux) | not shown | Needs enough real Chrome traffic; otherwise no field data. | Field data: NEEDS POST-DEPLOYMENT VERIFICATION. |
| [PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about) | not shown | Lab = Lighthouse; field = CrUX 28-day p75; falls back to origin data. | Local results labelled "lab". |
| [schema.org Person](https://schema.org/Person), [ProfilePage](https://schema.org/ProfilePage), [Service](https://schema.org/Service), [CreativeWork](https://schema.org/CreativeWork) | v30.1, 2026-09-16 | Confirms `sameAs`, `jobTitle`, `worksFor`, `knowsAbout`, `knowsLanguage`, `hasOccupation`, `workLocation`, `image`; Service `provider`, `areaServed`, `serviceType`, `offers`; CreativeWork `creator`/`contributor`. | All used as documented. |
| [Schema Markup Validator](https://validator.schema.org/) | — | Validates schema.org vocabulary (not Google eligibility). | NEEDS POST-DEPLOYMENT VERIFICATION. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | W3C Recommendation 12 Dec 2024 | New AA: 2.4.11 Focus Not Obscured, 2.5.7 Dragging Movements, 2.5.8 Target Size, 3.3.8 Accessible Authentication. | Target for the axe checks. |
| [Google Business Profile guidelines](https://support.google.com/business/answer/3038177) | not shown | Service-area businesses that serve customers at their location may list with a hidden address; no virtual offices; the business must make in-person contact. | See OWNER-ACTION-REQUIRED.md: eligibility depends on whether in-person client meetings really happen. |

## What was deliberately not done

- No "AI ranking" tricks: no hidden text, no chunked "AI-only" pages, no special markup for AI Overviews (Google says none is needed).
- No Review / AggregateRating / LocalBusiness markup: there are no published reviews and no public premises.
- No Google Indexing API (not allowed for these page types).
- No promises of rankings or AI citations anywhere on the site.
