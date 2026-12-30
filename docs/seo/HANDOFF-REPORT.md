# Report on the developer handoff of 23 December 2026

**Finished:** 24 December 2026, on the branch `claude/admiring-curie-6nd043`, and written before publishing. The live site changes only when that branch is merged into `main`.

Nothing outside this repository was touched: no profile, no account, no message, no search engine. No position in Google or in an AI answer is promised, and none can be.

## What changed

**1. Contact**
- WhatsApp, phone, email and "Jump to brief" are on the first screen of `/contact` as ordinary links, in the HTML itself.
- The form is switched off until its script runs. Without the script it points to the direct links. The browser can no longer put a brief into the address.
- "Continue to WhatsApp" opens a draft, and the page says so before the visitor leaves. "Copy brief", "Copy and open WhatsApp" (for long or private messages), "Email instead" and a privacy link stand beside it.
- The older security headers stay. A Content Security Policy is proposed and blocks nothing yet: [CSP-PROPOSAL.md](CSP-PROPOSAL.md).

**2. A purpose for each page**
- The six pages named in the handoff were rewritten around their own question, with the suggested title where there was one. The previous titles and descriptions are kept beside the new ones: [TITLE-TEST-VARIANTS.md](TITLE-TEST-VARIANTS.md).
- No address changed. No page was added or merged.

**3. Consistent proof**
- PharmaDesk needs internet for billing, and every page, the structured data and the text files now say so.
- Release status, availability and project facts are each written in one place. From 1 January 2027, Indian time, a neutral sentence replaces the December availability by itself. (Since 30 December 2026 the line has no month and no end date.)
- Every case study says what is finished, what can be seen today and what the next step is. Owning software built for you and using an existing product are kept apart.
- DataPilot, TelemetryOS and VoxDesk are linked. Fifteen pages have their own share card.
- The drawn previews showed invented web addresses in their browser bars. Those were removed.

**4. Quick search**
- It knows every page by the words people use for it, puts the best page first, and offers WhatsApp and email when it finds nothing. What is typed goes nowhere.

**5. The build**
- All 26 case studies have a complete description. 23 drafts were used word for word. Three were corrected, because the project data says something else: Krishna Stone, Velocity and BAP-Tool ([EVIDENCE-REGISTER.md](EVIDENCE-REGISTER.md)).
- Phones download less: the home page's pictures went from 1,528 to 1,119 KB on a 3x phone, `/work` from 1,296 to 528 KB ([measurements](PERFORMANCE-BEFORE-AFTER.md), in the lab).
- Faults found while testing, and fixed: [RESPONSIVE-TEST-REPORT.md](RESPONSIVE-TEST-REPORT.md).

## Results

| Check | Result |
| --- | --- |
| Unit tests, `npm test` | 91 of 91 |
| Build with its own checks, `npm run build` | 56 pages, 0 errors, 0 warnings |
| Every page over HTTP, `scripts/crawl-site.mjs` | 56 of 56 indexable; 56 link targets and 147 files checked; an unknown address answers 404 |
| Browser tests, `npm run test:e2e` | 266 of 266 |
| Among them: six widths × six kinds of page | with the keyboard, reduced motion, a late script, a failed script and JavaScript off |
| Security policy, tried as if it were enforced | nothing blocked on any page |
| Accessibility, automated (WCAG 2.2 AA) | no violations on any of the 57 pages, on a phone and on a desktop |

**Not tested:** real phones, Safari and Firefox, a person using a screen reader, and the live site itself.

## Files

| Area | Where |
| --- | --- |
| Contact | `src/components/contact/`, `src/components/Contact.jsx`, `src/lib/brief.js`, `src/lib/copy.js`, `src/pages/ContactPage.jsx`, `src/pages/PrivacyPage.jsx` |
| Texts and facts | `src/data/` (`projects.js`, `landing.js`, `landing-links.js`, `site.js`, `services.js`, `faq.js`, `posts.js`, `cinema.js`) |
| Titles, structured data, share cards | `src/seo/routes.js`, `src/seo/share.js`, `src/components/Seo.jsx`, `public/share/`, `scripts/gen-share.mjs`, `scripts/gen-sitemap.mjs` |
| Pages | `src/pages/`, `src/components/CaseAction.jsx`, `src/components/landing/`, `src/components/cine/` |
| Quick search | `src/components/CommandPalette.jsx`, `src/lib/search.js`, `src/data/search-index.js` |
| Without a script | `index.html`, `src/main.jsx`, `src/App.jsx`, `src/components/Crash.jsx`, `src/styles/plain.css` |
| Pictures | `src/lib/images.js`, `src/components/cine/Figure.jsx`, `public/cine/`, `public/shots/`, `scripts/gen-images.py` |
| Folding lists, reduced motion, dates | `src/lib/hold.js`, `src/lib/cine.js`, `src/lib/today.js`, `src/lib/hooks.js` |
| Events, with analytics off | `src/lib/track.js` |
| Security headers | `deploy/nginx.conf`, `vercel.json`, `scripts/headers.mjs`, `scripts/csp-check.mjs` |
| Checks and tests | `scripts/crawl-site.mjs`, `scripts/seo-check.mjs`, `scripts/serve-dist.mjs`, `tests/` |
| Documents | `README.md`, `docs/seo/` |

`git diff --stat 265bef8` lists every file.

## Open

Only the owner can answer these. [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) says where each answer goes.

1. **Terms for using TripKoz, PharmaDesk and GenzKRP.** The site says that using an existing product is a separate agreement, and names no charge and no right.
2. **The TripKoz screenshot** shows the product's own advertising text. The owner checks it or replaces the picture.
3. **WordPress, Shopify, WooCommerce, Flutter and React Native** appear among the tools on the home page, while the service pages say that none of them is in the portfolio.
4. **Five project sites** were switched off when they were last checked, on 7 December, and could not be reached from here.
5. **Which client systems may be shown on a call.**
6. **The security policy** is proposed. Enforcing it is a separate decision.

## Only the owner

GitHub's location, time zone and name; LinkedIn and the CV; consent from clients; the monthly look at Search Console; the availability after 31 December; one real test message; and publishing. All of it is in [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) and [POST-DEPLOYMENT-CHECKLIST.md](POST-DEPLOYMENT-CHECKLIST.md).
