# Bing Webmaster Tools and IndexNow setup (Phase 24)

**Bing matters beyond Bing.** Microsoft Copilot uses Bing's index, and ChatGPT search draws heavily on Bing results.

**Status: not done.** It needs the owner's Microsoft account. Nothing was submitted from this environment.

## 1. Add the site

1. Go to https://www.bing.com/webmasters.
2. **Easiest route:** if Google Search Console is verified first, choose **Import from Google Search Console**. Bing then verifies the site and imports the sitemap.
3. **Otherwise:** add `https://www.thepragnesh.in` and verify with a DNS `CNAME`/`TXT` record or a meta tag. The meta-tag rule is the same as for Google: put it in `index.html` outside the `<!--seo-->` block.
4. **Sitemaps** → submit `https://www.thepragnesh.in/sitemap.xml`.

## 2. IndexNow (already built into the repository)

IndexNow tells participating engines that a URL changed: Bing, Yandex, Seznam, Naver and others. Google does not use it. Sources: https://www.indexnow.org/documentation and https://www.indexnow.org/faq.

**Already in place:**
- **Key file:** `public/87bd93ecde097dc3da81501612bc9aa3.txt`. It is served at `https://www.thepragnesh.in/87bd93ecde097dc3da81501612bc9aa3.txt` and contains the key. It is public by design.
- **Script:** `scripts/indexnow.mjs`.

**After each production deploy:**

Dry run first. It lists URLs that are new or whose `lastmod` changed since the last submission, and sends nothing:
```bash
npm run indexnow
```

When the deploy is live, submit:
```bash
npm run indexnow -- --send
```

**What `--send` does:**
1. Checks that the key file is live on production, and refuses to send if it is not.
2. POSTs the changed URLs to `https://api.indexnow.org/indexnow`, retrying with backoff.
3. Treats HTTP 200 and 202 as success.
4. Records what it sent in `scripts/indexnow-state.json`. **Commit that file** so the next run only sends real changes.

**First run:** all 40 URLs are "new". That is fine once. After that, only changed pages are sent.

**Do not:**
- submit unchanged URLs repeatedly,
- run `--send` against a preview deployment, or
- put the IndexNow key anywhere else.

**Status here:** only the dry run was executed. Production could not be reached from this environment, and sending is a production action for the owner.

**Optional automation:** a GitHub Action on `deployment_status` (success, production) can run `npm run indexnow -- --send`. That is not set up, because it needs the owner's decision.

## 3. What to look at

- **Site Explorer / URL Inspection:** whether pages are indexed.
- **Search Performance:** queries and pages. Bing reports are often useful for B2B queries.
- **IndexNow (in Bing Webmaster):** the submitted URL count and any errors.
- **Backlinks:** new referring domains.
- **Bing Places:** only if a Google Business Profile exists (see LOCAL-SEO-STRATEGY).
