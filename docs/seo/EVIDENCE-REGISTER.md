# Evidence register (Phase 19)

Every factual claim the site makes publicly, and where it comes from. If a claim cannot be traced, it should not be on the site.

## Claims about Pragnesh

| Claim on site | Source in repo | Originally from | Verified by |
| --- | --- | --- | --- |
| Name, city (Ahmedabad), languages, phone, email, LinkedIn, GitHub | `src/data/site.js` → `profile` | original site | owner (pre-existing) |
| Years of experience (3.8 in December 2026) | `src/data/experience.js` → `experienceYears()`, shown through `profile.yearsExperience` | the dates of each job | computed from the job dates on the day of the build, gaps left out, so every page and text file shows the same figure |
| Team lead roles | `src/data/experience.js` | original site | owner (pre-existing) |
| 26 portfolio entries: 16 solo client projects, 7 team contributions, 3 of my own | `src/data/projects.js` (`kind`) → `portfolioStats()` | original site | counts computed from data |
| Whether a client site can be opened today | `projects.js` → `liveUrl`, `liveStatus`, `liveChecked` | original site | checked by hand on 7 December 2026: four paused, one offline. They could not be reached from the build machine on 23 December. A link is shown only while the status is `live` |
| Typical duration per service | `src/data/services.js` → `weeks` | original site | pages and llms.txt read the same value. The site shows no prices; a unit test keeps it that way |
| Payment 30/40/30 by milestone, 30 days free fixes, optional care plan, code in client's GitHub, fixed quote in 48 h, free 30-min call | `services.js` (`payment`, `process`, `faqs`) | original site | pre-existing |
| Invoices in INR / USD / EUR | `site.js`, `services.js` FAQ | original site | pre-existing |

## Claims for the owner to confirm (see [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) §2)

| Claim | File |
| --- | --- |
| White-label work for agencies, done openly | `landing.js` (remote-developer-india) |
| Paid audit before taking over existing code | `faqs` in `src/data/services.js` (shown on `/faq` and `/services`), and `src/data/landing.js` (web applications, custom software) |
| First call via Google Meet or WhatsApp | `landing.js` (freelance-developer-ahmedabad) |
| Privacy-policy statements | `PrivacyPage.jsx` |
| "Built before" capability lists per landing | `landing.js`, derived from the `projects.js` features |

## Checked against the project data on 23 December 2026

| Claim | What the data says | Where it is written, once |
| --- | --- | --- |
| "Works offline" for all Windows software | Only GenzKRP keeps its working data on the PC. PharmaDesk requires internet for billing; offline billing would need a separate design | `projects.js` → `windowsStorage`, and the `Internet` row of each project |
| TripKoz has a driver app and a parent app | One Android app with driver and guardian roles. Not on the Play Store yet; the iPhone version is not released | `projects.js` → `status` of `tripkoz` |
| Vidyalay has an Android app | Still in development | `projects.js` → `status` of `vidyalay` |
| Aurra Green shows every flat | Sample availability; the site is not launched | `projects.js` → `status` of `aurra-green` |
| The client owns the code | True for software built for the client. Using an existing product (TripKoz, PharmaDesk, GenzKRP) is a separate agreement, and its terms are **not** on the site because the repository does not state them | `projects.js` → `existingProducts`, `usingIt()` |
| Public code: DataPilot, TelemetryOS, VoxDesk | The three repositories exist and are public | `projects.js` → `links` of `experiments` |
| "Every product is linked" | No client product has a working public address at the moment; I show software on a call | `portfolioStats().live` |

`tests/unit/proof.test.mjs` reads every text of the site and fails when one of these is said differently somewhere.

Three descriptions of the handoff's draft were corrected before use:

| Page | Draft | Used, and why |
| --- | --- | --- |
| `/work/krishna-stone` | buyers "compare materials, browse applications" | "browse materials and their uses": the site has no comparison |
| `/work/velocity` | "a pre-launch sponsorship platform" | "my own pre-launch sponsorship platform": it is not client work |
| `/work/bap-tool` | "a manufacturing project" | "a team project … for a manufacturer": it was built inside a company |

Pictures: only eight projects have a real screenshot (listed in `proof.test.mjs`). All others are drawn from the project's features and carry the label "Interface preview". The invented web addresses that stood in their browser bars were removed.

**Open questions for the owner:**
- The screenshot of TripKoz shows the product's own advertising text. The case study does not repeat it. Check that every line of it can be shown to be true, or replace the picture.
- The toolbox scene of the home page shows WordPress, Shopify, WooCommerce, Flutter and React Native, and `/technologies` lists them apart, as tools without a project. No project uses them, and the service pages say "so I do not quote for them". The scene was left as it is: tools you know and work you offer are two different things, but only you can say whether you know them.

## Claims deliberately removed while drafting

| Removed / softened | Reason |
| --- | --- |
| Vidyalay integrates with TripKoz | Not supported by project data |
| Bus location "every few seconds" | Frequency not in project data; now "continuously during a trip" |
| Appointment **reminders** in hospital software | Not in project data; now "appointments" |
| GPS hardware device integration | Not in project data; softened |
| An NDA question and answer | No evidence that NDAs are signed |
| "We speak…" | Pragnesh is one person; now "Calls in Gujarati, Hindi or English" |
| iOS app experience | Shipped apps are native Android. The mobile page says so, and that an iPhone app is scoped project by project. |

## Claims never made (guarded)

- **Ratings, reviews, awards, certifications, client counts and revenue figures:** none exist on the site. `scripts/seo-check.mjs` fails the build if `aggregateRating` or `Review` appears in JSON-LD.
- **"Best", "No. 1", "#1", "top-rated", "guaranteed ranking":** banned from the landing data by a unit test (`tests/unit/landing.test.mjs`).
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
