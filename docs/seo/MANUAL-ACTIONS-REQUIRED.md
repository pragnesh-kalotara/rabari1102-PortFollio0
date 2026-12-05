# Manual actions required

> **Newer list:** the 2026-12 portfolio audit's [MANUAL-ACTIONS-REQUIRED.md](../portfolio-audit/MANUAL-ACTIONS-REQUIRED.md) covers deployment, the paused project sites, the form key and search engines, and replaces this list where they overlap.

These need the owner's knowledge, accounts or decision. **None of them was done automatically.** They are ordered by impact.

## 1. Confirm facts before deploying (about 30 minutes)

The new pages were written from the repository's data. Confirm the items below, or edit the named file.

| # | Statement on the site | Where | Why it needs you |
| --- | --- | --- | --- |
| 1 | You work as a white-label partner for agencies (with the agency open with its client) | `src/data/landing.js` → remote-developer-india FAQ | New statement, not in the original site |
| 2 | "Paid audit, then a quote" for apps someone else started | `src/pages/PricingPage.jsx` → engagement models | New engagement model |
| 3 | First call on Google Meet or WhatsApp, in Gujarati, Hindi or English | hire page | The languages are in `site.js`; check the call channels |
| 4 | The privacy policy: Web3Forms, WhatsApp, the localStorage theme, Vercel hosting, no analytics cookies, data kept "only as long as needed" | `src/pages/PrivacyPage.jsx` | It is a legal page; you are responsible for it. Have it checked if you serve EU/UK clients. |
| 5 | The landing page capability lists ("Built before") and FAQ answers for each service and industry | `src/data/landing.js` | They are derived from the case studies; check each reads true |
| 6 | The three draft articles | `src/data/posts.js` | Drafts only; see §5 |
| 7 | Experience "3.8 years" | `src/data/site.js` | It goes stale; consider a start year |

**Do you meet clients in person in Ahmedabad?** If yes, say so on the hire page, and you may be eligible for Google Business Profile (§3). If not, leave it as it is.

**Do you sign NDAs?** The site does not mention NDAs. If you do, add a FAQ to `src/data/faq.js`.

## 2. Search engines (day of deploy)

- [ ] Deploy (see [DEPLOYMENT-CHECKLIST.md](DEPLOYMENT-CHECKLIST.md)).
- [ ] Google Search Console: verify, submit the sitemap, request indexing for the key pages. See [GOOGLE-SEARCH-CONSOLE-SETUP.md](GOOGLE-SEARCH-CONSOLE-SETUP.md).
- [ ] Bing Webmaster Tools: import from Search Console. See [BING-WEBMASTER-SETUP.md](BING-WEBMASTER-SETUP.md).
- [ ] Submit to IndexNow and commit `scripts/indexnow-state.json`:
  ```bash
  npm run indexnow -- --send
  ```
- [ ] Rich Results Test and PageSpeed Insights on production; record the results in the reports.
- [ ] Vercel: confirm that bot protection or Attack Challenge Mode is not blocking verified crawlers.

## 3. Entity and profiles (weeks 1–4)

- [ ] **Add a professional photo.** Set `profile.photo` in `site.js` and use the same photo on every profile. The photo can then be added to the Person JSON-LD as `image`; ask the developer, or add it in `routes.js`.
- [ ] **LinkedIn:** headline, About and Featured from [PERSONAL-BRAND-STRATEGY.md](PERSONAL-BRAND-STRATEGY.md). Consider the custom URL `/in/pragnesh-kalotara`; if you change it, update `site.js`.
- [ ] **GitHub:** profile README; pin real repositories.
- [ ] **Google Business Profile:** **only if eligible** (see [LOCAL-SEO-STRATEGY.md](LOCAL-SEO-STRATEGY.md)).
- [ ] **Twine and Contra profiles,** then Upwork, then Clutch / GoodFirms. See [DIRECTORY-SUBMISSION-PLAN.md](DIRECTORY-SUBMISSION-PLAN.md).
- [ ] **Add each new profile URL** to `sameAs` (Person in `src/seo/routes.js`) and to `profile` in `site.js`.

## 4. Proof from clients (ongoing)

- [ ] Ask clients for a **written testimonial** with permission to publish their name and company. Add them to `testimonials` in `src/data/site.js` exactly as given.

  **Do not add `Review` or `aggregateRating` markup.** The build check will fail if you do; that guard needs a deliberate code change.
- [ ] Ask clients whose live sites you built (Allmarc, President Hotel, Krishna Stone, TripKoz; BazaarTop is his own product, not a client's) for a "Website by Pragnesh Kalotara" credit link. Only with their agreement.

## 5. Content (weekly, from week 2)

- [ ] Review each draft article in `src/data/posts.js`:
  1. Preview it locally:
     ```bash
     SHOW_DRAFTS=1 npm run dev
     ```
  2. Add first-hand details and fix anything wrong.
  3. Set `status: 'published'` and `published: 'YYYY-MM-DD'`.
- [ ] When the first article is published, set `blogLive = true` in `src/data/landing-links.js`, so the footer links to `/blog`.
- [ ] Then write 1–2 articles a week from [BLOG-CONTENT-CALENDAR.csv](BLOG-CONTENT-CALENDAR.csv). Never bulk-publish.

## 6. Decisions

- [ ] **Analytics:** Vercel Web Analytics (cookie-less) or GA4 (update the privacy page and consent first). See [CONVERSION-TRACKING-REPORT.md](CONVERSION-TRACKING-REPORT.md).
- [ ] **AI training crawlers:** keep them allowed (default), or uncomment the opt-out in `public/robots.txt`. See [AI-CRAWLER-AUDIT.md](AI-CRAWLER-AUDIT.md).
- [x] **Security:** done in the 2026-12 audit: `react-router-dom` 7 (npm audit 0) and a Content-Security-Policy. See [../portfolio-audit/SECURITY-AUDIT.md](../portfolio-audit/SECURITY-AUDIT.md).

## 7. Monthly

- [ ] Run the benchmark in [AI-VISIBILITY-MONITORING.md](AI-VISIBILITY-MONITORING.md).
- [ ] Review Search Console and Bing; update [SEO-IMPLEMENTATION-TRACKER.md](SEO-IMPLEMENTATION-TRACKER.md).
