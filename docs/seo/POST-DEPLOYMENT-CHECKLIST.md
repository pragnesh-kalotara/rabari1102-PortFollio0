# After a deployment

For the owner, once a change is on `main` and Coolify has finished building it (two or three minutes). It takes about 15 minutes the first time.

Nothing here makes a search engine index or rank a page. A sitemap or an IndexNow message only asks it to look.

## The same day

| # | Check | How | You should see |
| --- | --- | --- | --- |
| 1 | Every page | `npm run check:crawl -- https://www.thepragnesh.in` | "Indexable: 56/56" and "Crawl passed." It opens every page of the sitemap and checks the status, title, description, canonical, share card, structured data, dates, links, pictures and the text files. A made-up address must answer 404. |
| 2 | Security headers | `curl -sI https://www.thepragnesh.in/` | `strict-transport-security`, `x-content-type-options`, `x-frame-options`, `referrer-policy`, `permissions-policy` and `content-security-policy-report-only`. No `x-robots-tag`. |
| 3 | Addresses that lead on | Open `https://thepragnesh.in/work/` | `https://www.thepragnesh.in/work` |
| 4 | Security policy | Open the home page, `/contact` and one case study in Chrome with the developer tools open (F12 → Console) | No line that mentions "Content Security Policy" |
| 5 | Contact, on your phone | Open `/contact`, fill in made-up details and choose **Continue to WhatsApp** | WhatsApp opens with the text as a draft. **Nothing is sent until you press Send there.** Send yourself one, once. |
| 6 | Service → contact | A service page → its contact button | The form names the service, the address stays `/contact`, and Remove clears the topic |
| 7 | Quick search | Ctrl K (⌘ K on a Mac), type `clinic` | Appointment booking and Vedhasaya on top |
| 8 | Share card | Send yourself the link of the home page and of `/work/tripkoz` on WhatsApp | A picture with the right words. WhatsApp keeps old cards for a while. |
| 9 | Structured data | Google's Rich Results Test on `/about`, one service page and one case study | No errors |

If something is wrong: Coolify → the application → **Rollback** → the previous image. No code change is needed.

## The same day: search engines

| # | Step | How |
| --- | --- | --- |
| 10 | Search Console | If you have not set it up: [GOOGLE-SEARCH-CONSOLE-SETUP.md](GOOGLE-SEARCH-CONSOLE-SETUP.md). If you have: Sitemaps should say "Success, 56 discovered". |
| 11 | Ask for a few pages to be looked at again | URL Inspection → Request indexing for `/`, `/hire/freelance-developer-ahmedabad` and the service pages whose title changed. The daily quota is small. |
| 12 | Bing | [BING-WEBMASTER-SETUP.md](BING-WEBMASTER-SETUP.md): import from Search Console |
| 13 | IndexNow (Bing, Yandex, Seznam and others, not Google) | `npm run indexnow` lists what it would send. `npm run indexnow -- --send` sends it. Commit `scripts/indexnow-state.json` afterwards. |
| 14 | Start the clock for the new titles | Write today's date at the top of [TITLE-TEST-VARIANTS.md](TITLE-TEST-VARIANTS.md). Judge them after 28 complete days. |

`scripts/indexnow.mjs` sends only addresses on `https://www.thepragnesh.in`, checks that its key file is live, sends only pages whose date on the live site matches the local build, and waits at least five minutes before repeating an address. The Google Indexing API is **not** used: it is only for job postings and live streams.

## After 7 days

- [ ] Search Console → Pages: no new errors. Old addresses without `www` move to "Page with redirect".
- [ ] Run check 1 again, and `npm run check:demos` if you brought a project site back.

## After 28 complete days, then every month

- [ ] Search Console, as described in [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) §5: India, mobile and desktop separately, 28 days against the 28 before, without the searches for your name.
- [ ] PageSpeed Insights on `/`, the Ahmedabad hiring page and one service page. Note the field data if there is any. The test score alone says little about real visitors.
- [ ] Your own three lists: enquiries received, qualified calls, proposals sent.
- [ ] Availability in `src/data/site.js`: still true?
- [ ] If a search keeps coming back that no page answers, and you have real work to show for it, add a section to the closest page. Don't add a thin page.

| Month | Clicks, without your name | Impressions, without your name | Five most frequent searches | Enquiries received | Qualified calls | Proposals sent | Where they found you | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | |

The columns are three different things: interest, enquiries, and good enquiries. Don't add them up.

## Every three months

- [ ] The questions in [AI-VISIBILITY-MONITORING.md](AI-VISIBILITY-MONITORING.md), signed out, on at least three assistants. Keep searches with your name apart from those without.
- [ ] Decide on the articles, using the conditions in [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md).
