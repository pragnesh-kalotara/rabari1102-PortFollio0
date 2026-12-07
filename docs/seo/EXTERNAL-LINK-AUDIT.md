# External link audit (2026-12-07)

Checked with `curl` from this machine and with `npm run check:demos`, which compares each project's `liveUrl` with the `liveStatus` and `liveChecked` recorded in `src/data/projects.js`.

## 1. Demo and client sites

| Project | URL | Response | Recorded as | What the site does | Status |
| --- | --- | --- | --- | --- | --- |
| TripKoz | https://www.tripkoz.com | 402 (Vercel deployment paused) | paused | No "live" link; the case study says the deployment is paused | PASS (honest) / NEEDS OWNER INPUT to restore |
| BazaarTop (own product) | https://www.bazaartop.in | 402 | paused | same | NEEDS OWNER INPUT |
| President Hotel | https://presidenthotel.vercel.app | 402 | paused | same | NEEDS OWNER INPUT |
| Krishna Stone Suppliers | https://krishnastonesupplyers.in | 402. The `www.` host also fails TLS verification (curl error 60). | paused | same | NEEDS OWNER INPUT (the client's TLS certificate on `www`) |
| Aapnu Kathiyawad POS | https://aapnu-kathiyavadi.vercel.app | 404 | offline | same | NEEDS OWNER INPUT |
| Ganga Dairy Farm, Utkal Samaj backend | Vercel deployments | 402 | no `liveUrl` published | not linked | PASS |
| Dhara weds Pranjal, civil-hazel, vadwala-dham-digital-sanctuary, co-work-space-three, dudhrej-vadwala-app, bhawani-gold, photo-storage-ten | Vercel deployments | 404 | no `liveUrl` published | not linked | PASS |

Rules now enforced:
- Every `liveUrl` must have a `liveStatus` and a `liveChecked` date (unit test).
- Non-live demos are never presented as live, and never listed as live in llms-full.txt (unit test).
- The build warns when a check is more than 120 days old (`seo-check.mjs`).
- `demo_link_click` is recorded only for links that are actually shown.

**Recommendation for the owner:** resume the paused Vercel projects you're allowed to show. A working demo is the strongest evidence on the service pages. Then run `npm run check:demos` and set `liveStatus: 'live'` and today's `liveChecked`.

## 2. Profiles

| Profile | URL | Response to this machine | Status |
| --- | --- | --- | --- |
| LinkedIn | https://www.linkedin.com/in/pragnesh-kalotara/ (new URL, updated at the owner's request) | LinkedIn answers bots with 999 or a 301 to its auth wall, so it can't be verified automatically | NEEDS OWNER INPUT: open it signed out in a private window and confirm it shows your profile. The old URL is no longer used anywhere in the repo. |
| GitHub | https://github.com/pragnesh-kalotara | 200 | PASS |
| Résumé | `profile.resume`, a Google Drive file link (`drive.google.com/file/d/1_IHmO…/view`) | not checked automatically (Drive sharing depends on the owner's settings) | NEEDS OWNER INPUT: confirm it opens signed out and that its facts match the site (earlier differences are noted in OWNER-ACTION-REQUIRED.md) |

## 3. Outbound links in content

Every outbound link in the content comes from data files (`projects.js`, `site.js`), and the e2e suite checks that none is presented as a live product while its deployment is down ("Every deployment is paused or offline today, so no live link is offered"). No paid, sponsored or exchanged links exist, so no `rel="sponsored"` is needed. External links open with `rel="noopener noreferrer"`.
