# Evidence register (Phase 19)

Every factual claim the site makes publicly, and where it comes from. If a claim cannot be traced, it should not be on the site.

## Claims about Pragnesh

| Claim on site | Source in repo | Originally from | Verified by |
| --- | --- | --- | --- |
| Name, city (Ahmedabad), languages, phone, email, LinkedIn, GitHub | `src/data/site.js` → `profile` | original site | owner (pre-existing) |
| 3.8 years of experience | `site.js` → `yearsExperience` | original site | owner; goes stale |
| Team lead roles | `src/data/experience.js` | original site | owner (pre-existing) |
| 26 projects: 16 solo client projects, 3 own products and experiments, 7 team (was "16 shipped products" before 2026-12-05) | `src/data/projects.js` (`kind`, `own`; `groupCounts`) | original site, regrouped in the 2026-12-05 audit | count computed from data |
| Live client sites (tripkoz.com, bazaartop.in, krishnastonesupplyers.in, presidenthotel.vercel.app, aapnu-kathiyavadi.vercel.app) | `projects.js` → `liveUrl` / `offlineUrl` | original site | checked 2026-12-05: all five down (402 paused, one 404), so the site no longer links to them; see `docs/portfolio-audit/ROUTE-TEST-REPORT.md` |
| Starting prices and timelines per service | `src/data/services.js` → `from`, `weeks` | original site | landing, pricing, FAQ, JSON-LD and llms.txt all read the same values; unit test checks the landing prices |
| Payment 30/40/30 by milestone, 30 days free fixes, optional care plan, code in client's GitHub, fixed quote in 48 h, free 30-min call | `services.js` (`payment`, `process`, `faqs`) | original site | pre-existing |
| Invoices in INR / USD / EUR | `site.js`, `services.js` FAQ | original site | pre-existing |

## Claims added in this branch (owner to confirm; see MANUAL-ACTIONS §1)

| Claim | File |
| --- | --- |
| White-label work for agencies, done openly | `landing.js` (remote-developer-india) |
| Paid audit engagement model | `PricingPage.jsx` |
| First call via Google Meet or WhatsApp | `landing.js` (freelance-developer-ahmedabad) |
| Privacy-policy statements | `PrivacyPage.jsx` |
| "Built before" capability lists per landing | `landing.js`, derived from the `projects.js` features |

## Claims deliberately removed while drafting

| Removed / softened | Reason |
| --- | --- |
| Vidyalay integrates with TripKoz | Not supported by project data |
| Bus location "every few seconds" | Frequency not in project data; now "continuously during a trip" |
| Appointment **reminders** in hospital software | Not in project data; now "appointments" |
| GPS hardware device integration | Not in project data; softened |
| An NDA question and answer | No evidence that NDAs are signed |
| "We speak…" | Pragnesh is one person; now "Calls in Gujarati, Hindi or English" |
| iOS app experience | Shipped apps are native Android. The mobile page says so and offers React Native for iOS. |

## Claims never made (guarded)

- **Ratings, reviews, awards, certifications, client counts and revenue figures:** none exist on the site. `scripts/seo-check.mjs` fails the build if `aggregateRating` or `Review` appears in JSON-LD.
- **"Best", "top", "#1", "leading", "world-class", "guaranteed":** banned from the landing data by a unit test (`tests/unit/landing.test.mjs`).
- **Physical offices or addresses outside Ahmedabad:** the remote page says "No office abroad".

## Research claims in these documents

| Claim | Evidence |
| --- | --- |
| Marketplaces dominate generic local queries | Web search results, 2026-12-04 (URLs listed in COMPETITOR-ANALYSIS) |
| The name returned no matching entity | Web search, 2026-12-04 |
| Crawler names and robots.txt behaviour | Operator documentation (links in AI-CRAWLER-AUDIT) |
| IndexNow behaviour | indexnow.org documentation and FAQ |
| Performance numbers | Local Playwright lab runs (PERFORMANCE-REPORT); not field data |
| Test results | `npm run build`, `npm test`, `npx playwright test` on 2026-12-04 |
