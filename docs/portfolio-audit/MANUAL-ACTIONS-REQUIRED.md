# Manual actions required

Date: 2026-12-05. These need the owner's accounts, knowledge or decision. **None of them was done from this audit**: no DNS record, hosting setting, account, profile or published content was changed. Ordered by impact.

The earlier list from the SEO work, [`docs/seo/MANUAL-ACTIONS-REQUIRED.md`](../seo/MANUAL-ACTIONS-REQUIRED.md), still holds for content, profiles and directories. This list replaces it where they overlap.

## 1. Deploy this branch (day 1)

Nothing in this audit reaches visitors until production serves this build.

**Where production is hosted.** The Vercel account this audit could see (team "PRAGNESH's projects") has a project `portfollio` with `thepragnesh.in` attached but **not verified**, and its latest production deployment is older than what the live site serves. So production is served from **another** Vercel account or project.

1. In the Vercel dashboard of the account that serves the site, open **Domains** and find the project that has `www.thepragnesh.in`. Confirm it is connected to the GitHub repository `rabari1102/rabari1102-PortFollio0` and builds from `main`.
2. Merge `claude/nifty-tesla-04gjyo` into `main` (through a pull request, so you can read the diff), or deploy the branch as a preview first and check it (step 4).
3. Build settings stay as they are: `npm run build`, output `dist`. **Node.js 20 or newer is now required** (React Router 7, upgraded for its security fixes, needs it). `package.json` now says `"engines": { "node": ">=20" }`, which Vercel follows; if the build still runs on 18, set Settings → General → Node.js Version.
4. After deploy, check:
   ```bash
   curl -sI https://thepragnesh.in/ | grep -i -E "^(HTTP|location)"
   ```
   Expect `308` to `https://www.thepragnesh.in/`.
   ```bash
   curl -s https://www.thepragnesh.in/ | grep -o '<link rel="canonical"[^>]*>'
   ```
   Expect `https://www.thepragnesh.in/`.
   ```bash
   curl -sI https://www.thepragnesh.in/ | grep -i content-security-policy
   ```
   Expect the policy. Then open the home page and `/work/tripkoz` with the browser console open: no "Refused to execute" or "Refused to load" messages.
5. **The unverified domain on the other project:** if `portfollio` in "PRAGNESH's projects" is an old copy, remove `thepragnesh.in` from it (Settings → Domains). **Do not add the TXT verification record Vercel suggests there** unless you mean to move the site to that project: verifying it would move the domain away from the project that serves production today.

## 2. Restore the paused project sites (week 1)

Five case studies link to sites that are down (tested 2026-12-05):

| Project | Site | Answer |
| --- | --- | --- |
| TripKoz | www.tripkoz.com | 402, deployment paused |
| BazaarTop | www.bazaartop.in | 402, paused |
| President Hotel | presidenthotel.vercel.app | 402, paused |
| Krishna Stone | krishnastonesupplyers.in | 402, paused |
| Aapnu Kathiyawad | aapnu-kathiyavadi.vercel.app | 404, deployment not found |

"Deployment paused" (402) usually means a plan or billing limit on the Vercel account that hosts them, which is not the one this audit could see. For client sites, check with the client who pays for hosting.

When a site answers 200 again, remove its id from `OFFLINE` in `src/data/projects.js`; its "Live" badge and button come back on the next build.

## 3. Contact form key (day 1)

- In the Vercel project that serves production, check whether `VITE_WEB3FORMS_KEY` is set (Settings → Environment Variables, Production).
  - **Not set:** the form hands the brief to WhatsApp ("Send on WhatsApp"). That works, but the enquiry depends on the visitor pressing send in WhatsApp. To receive it by email, create a free access key at web3forms.com with your email address, add it as `VITE_WEB3FORMS_KEY`, and redeploy (it is read at build time).
  - **Set:** send one real test enquiry from the live site and check it arrives. The success and failure messages were tested here only against mocked replies (CONVERSION-TEST-REPORT.md).

## 4. Search engines (day of deploy, then weekly for a month)

- [ ] **Google Search Console:** add the **Domain** property `thepragnesh.in` (DNS TXT verification covers both hosts). Submit `https://www.thepragnesh.in/sitemap.xml`. In URL Inspection, request indexing for `/`, `/work`, `/services`, `/hire/freelance-developer-ahmedabad` and `/work/tripkoz`. Step-by-step: [`docs/seo/GOOGLE-SEARCH-CONSOLE-SETUP.md`](../seo/GOOGLE-SEARCH-CONSOLE-SETUP.md).
- [ ] **Bing Webmaster Tools:** import from Search Console, and submit the same www sitemap ([`docs/seo/BING-WEBMASTER-SETUP.md`](../seo/BING-WEBMASTER-SETUP.md)).
- [ ] **IndexNow** (Bing, Yandex and others):
  ```bash
  npm run indexnow -- --send
  ```
  Then commit `scripts/indexnow-state.json`.
- [ ] **Rich Results Test and Schema Markup Validator** on `/`, `/about`, `/services/web-application-development` and `/work/tripkoz` (this environment could not reach them).
- [ ] **URL Inspection, "Test live URL"** on the home page: confirms that Googlebot, from Google's own addresses, gets the page (the user-agent test here could not prove that).
- [ ] **Vercel firewall:** check that no bot-protection or challenge rule blocks verified crawlers. None was changed from here.
- [ ] **PageSpeed Insights** on `/` and `/services`, to compare with PERFORMANCE-BEFORE-AFTER.md. After 28 days, read Core Web Vitals (field data, including INP) in Search Console.

## 5. Proof and profiles (weeks 1–4)

- [ ] **A professional photo**, the same one on the site (`profile.photo` in `src/data/site.js`) and every profile.
- [ ] **Written testimonials** from clients, with permission to publish their name and company. Add them exactly as given. Do not add `Review` or `AggregateRating` markup: the build check rejects it, on purpose.
- [ ] **Profiles:** LinkedIn headline and About, GitHub profile README, then Twine and Contra ([PERSONAL-BRAND-STRATEGY.md](PERSONAL-BRAND-STRATEGY.md), [BACKLINK-STRATEGY.md](BACKLINK-STRATEGY.md)). Add each new profile URL to `sameAs` in `src/seo/routes.js` and to `profile` in `site.js`.
- [ ] **Credit links** from clients whose live sites you built, only with their agreement.

## 6. Facts only you can confirm

| What | Where | Why |
| --- | --- | --- |
| The status of 18 projects whose data does not say whether they are finished, delivered or in use (PharmaDesk, Aarav Hospital, GenzKRP, Allmarc, Aurra Green, Vadwala Mandir, RECT, Utkal Samaj, Ganga Dairy, Vedhasaya, More business websites, BeSecure, QFACT, Hospital Management System, Telep-Eco, Telep-AI, Helpdesk System, BAP-Tool) | `src/data/projects.js` | The site does not call them "shipped"; confirm before anyone does ([PROJECT-PORTFOLIO-AUDIT.md](PROJECT-PORTFOLIO-AUDIT.md)) |
| BazaarTop is your own product, not a client's | `own: true` in `src/data/projects.js` | It was counted as client work before; now it is under "Own products & experiments" |
| Names of employers and clients shown on case studies are all cleared for publication | `src/data/projects.js` | Confidentiality is your call; nothing was added beyond what the data already said |
| "3.8 years" of experience | `yearsExperience` and two sentences in `src/data/site.js` | It goes stale; update it every few months, or switch to a start year |
| The three draft articles | `src/data/posts.js` | Drafts are not published or in the sitemap; review, add first-hand detail, then set `status: 'published'` |

## 7. Decisions

- [ ] **"Same app. Different receipt."** (`src/components/WhyCheaper.jsx`, on /services and /pricing): keep the "OVERHEAD" stamp and "Most of an agency quote pays for the agency", or soften it. The brief prefers positive statements about competitors. A suggestion is in CONVERSION-TEST-REPORT.md.
- [ ] **Analytics:** none is installed. Vercel Web Analytics (cookie-less) is the simplest choice; GA4 needs a privacy-page update and consent first. The events are already in the code ([`docs/seo/CONVERSION-TRACKING-REPORT.md`](../seo/CONVERSION-TRACKING-REPORT.md)).
- [ ] **Form spam:** there is a honeypot and a one-request-per-submit guard, but no CAPTCHA and no rate limit. Add one only if spam arrives (a CAPTCHA also needs a privacy-page line).
- [ ] **AI training crawlers:** allowed today; the opt-out lines are ready, commented out, in `public/robots.txt` ([AI-CRAWLER-AUDIT.md](AI-CRAWLER-AUDIT.md)).
- [ ] **Home page LCP:** the wordmark's staggered entrance holds the LCP at 4.5 s (lab, slow 4G). Three options, none applied, are in [PERFORMANCE-BEFORE-AFTER.md](PERFORMANCE-BEFORE-AFTER.md).

## 8. Tests that need your machine or devices

- [ ] Firefox and Safari (WebKit):
  ```bash
  npx playwright install firefox webkit
  ```
  ```bash
  ALL_BROWSERS=1 npx playwright test
  ```
- [ ] A real mid-range Android phone: scroll the home page and open the estimator (Chrome remote debugging for a performance trace).
- [ ] A screen reader pass: NVDA with Firefox, or VoiceOver with Safari, through the home page and the contact form.

## 9. Every month

- [ ] Re-run the 50 queries in [SEARCH-VISIBILITY-BASELINE.md](SEARCH-VISIBILITY-BASELINE.md), by hand for Google, Bing and the AI assistants, and add a dated column.
- [ ] Search Console and Bing: indexing, queries, Core Web Vitals. Update [IMPLEMENTATION-TRACKER.md](IMPLEMENTATION-TRACKER.md).
