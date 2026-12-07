# Post-deployment checklist

For the owner, after the pull request is merged and Vercel has deployed production. Each step says how to verify it. Mark each step VERIFIED IN PRODUCTION once it passes.

Nothing in this file asks for any search engine to guarantee indexing or ranking. Submitting a sitemap or an IndexNow ping only asks engines to crawl. They decide what to index and how to rank it.

## Day 0: within an hour of deploy

| # | Step | Command / place | Expected | Status |
| --- | --- | --- | --- | --- |
| 1 | Production crawl | `npm run check:crawl -- https://www.thepragnesh.in --report docs/seo/CRAWL-PRODUCTION-AFTER.csv` | 52 URLs, 200, no redirects, canonical = URL, no "undefined", every page indexable, unknown URL → 404 | NEEDS POST-DEPLOYMENT VERIFICATION |
| 2 | Sitemap host | open https://www.thepragnesh.in/sitemap.xml | every `<loc>` starts with `https://www.` | NEEDS POST-DEPLOYMENT VERIFICATION |
| 3 | robots.txt | open https://www.thepragnesh.in/robots.txt | `Allow: /` and the www sitemap line | NEEDS POST-DEPLOYMENT VERIFICATION |
| 4 | Headers | `curl -sI https://www.thepragnesh.in/ ` | HSTS, nosniff, X-Frame-Options; **no** `X-Robots-Tag: noindex` | NEEDS POST-DEPLOYMENT VERIFICATION |
| 5 | Non-www and slash redirects | `curl -sI https://thepragnesh.in/work/` | one 308 to `https://www.thepragnesh.in/work`, or two at most | NEEDS POST-DEPLOYMENT VERIFICATION |
| 6 | Click-through | `/services` → Android page → "Ask about Android app development" → the contact form shows the service → Remove clears it | works on a phone and a desktop | NEEDS POST-DEPLOYMENT VERIFICATION |
| 7 | Contact delivery | send one real test enquiry to yourself | arrives (Web3Forms or the WhatsApp / email handoff) | NEEDS POST-DEPLOYMENT VERIFICATION |
| 8 | Analytics (if enabled) | Vercel → Analytics → Events | `service_view` and `contact_started` appear; no personal data in any property | NEEDS POST-DEPLOYMENT VERIFICATION |
| 9 | Structured data | Rich Results Test on `/about`, `/services/android-app-development`, `/work/tripkoz` | no errors; Breadcrumb and ProfilePage detected | NEEDS POST-DEPLOYMENT VERIFICATION |

## Day 0: search engines

| # | Step | How | Status |
| --- | --- | --- | --- |
| 10 | Search Console | Add a **Domain** property for `thepragnesh.in`, verify it with the DNS TXT record (you add the record at your registrar), submit `https://www.thepragnesh.in/sitemap.xml` and remove any old non-www sitemap | NEEDS OWNER INPUT |
| 11 | URL Inspection | Inspect `/`, `/services`, `/services/android-app-development` and `/services/frontend-development`, and request indexing for the two new pages only. The daily quota is small. | NEEDS OWNER INPUT |
| 12 | Bing Webmaster Tools | Import the site from Search Console and confirm the sitemap. Then check Bing's AI Performance report as it fills. | NEEDS OWNER INPUT |
| 13 | IndexNow (Bing, Yandex, Seznam and others) | `npm run indexnow` (a dry run: it lists the URLs it would send), then `npm run indexnow -- --send` | NEEDS POST-DEPLOYMENT VERIFICATION |

IndexNow safeguards built into `scripts/indexnow.mjs`:
- It refuses any host other than `https://www.thepragnesh.in`, so preview and staging URLs are never sent.
- It checks that the key file is live.
- It sends only URLs whose `lastmod` in production matches the local build, so deploys that haven't finished are not sent.
- It waits at least 5 minutes before resending the same URL.
- It retries on network errors.
- It appends each run to `scripts/indexnow-log.jsonl`.

The Google Indexing API is **not** used. It is only for JobPosting and BroadcastEvent pages.

## Day 7

- [ ] Search Console → Pages: the old non-www URLs move to "Page with redirect". The www URLs appear as discovered or indexed.
- [ ] Search Console → Sitemaps: "Success", 52 discovered.
- [ ] Rerun the crawl (step 1). Rerun `npm run check:demos`.
- [ ] Manually run the 55 questions in [AI-VISIBILITY-BASELINE.csv](AI-VISIBILITY-BASELINE.csv) on at least ChatGPT (search on), Perplexity and Google, signed out, and fill in the rows marked "NOT TESTED". Record branded and unbranded results separately. Note the date and location. Don't change any row that has already been tested.

## Day 30

- [ ] Search Console → Performance: impressions by page for the 17 service, solution and hire pages. Compare each page's queries with [SEO-KEYWORD-MAP.csv](SEO-KEYWORD-MAP.csv). If two pages share a query, see the cannibalisation note there.
- [ ] PageSpeed Insights on `/`, `/services/android-app-development` and `/services/frontend-development`. Record the field data if it is shown, or "no field data".
- [ ] Analytics: count `contact_started` → `contact_submitted` → `contact_success` by `source` (Google, Bing, ChatGPT, Perplexity, direct). Template in §"Monthly report" below.
- [ ] Availability: extend `availableUntil` if needed (§1 #9 in [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md)).

## Day 60

- [ ] Profiles are updated with the same bio and the site link ([OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) §5).
- [ ] At least one restored demo, or one testimonial, added and redeployed.
- [ ] Rerun the AI visibility questions.
- [ ] Review queries in Search Console that are reaching no page. If a recurring query is backed by real evidence, add a section to the matching page. Do not create a new thin page.

## Day 90

- [ ] Full rerun: crawl, Lighthouse (three runs each, mobile and desktop), AI visibility.
- [ ] Decide on the articles section using the conditions in [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md).
- [ ] Update [SEO-BASELINE.md](SEO-BASELINE.md) with a "90-day" column. Don't overwrite the original baseline.

## Monthly report (copy into a sheet)

| Month | GSC clicks | GSC impressions | Top 5 queries | Pages with impressions / 52 | Bing clicks | `service_view` | `estimate_completed` | `contact_started` | `contact_success` | Leads by source (google / bing / chatgpt / perplexity / claude / linkedin / direct / other) | AI answers that cite the site (of 55 questions) | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | | | |
