# Project portfolio audit

Audit date: 2026-12-05. Source of truth: `src/data/projects.js` (26 entries). Live links were tested over HTTPS with curl and in Chromium (Playwright) from this environment.

## What changed

| Before | After | Why |
| --- | --- | --- |
| The Work page had two groups: "Client work · designed and built solo" (19) and "Inside teams" (7). BazaarTop, Velocity and "Experiments & open source" sat under **Client work**, although their own labels call them a marketplace product, a pre-launch product and personal projects. | Three groups: **Client work (16)**, **Own products & experiments (3)**, **Inside teams (7)**. One field (`own: true`) and one helper (`groupOf`) decide the group. Every count on the site is computed from the same helper (`groupCounts`). | Experiments and own products must not count as client projects. |
| The home page "In short" answer said "26 shipped products across web, mobile and desktop". | "26 projects across web, mobile and desktop on this site: 16 built for clients, 3 of his own products and experiments, and 7 built inside product companies." | Velocity is pre-launch, Experiments are reference implementations, and the Vidyalay Android app is still being built. "Shipped" was not true for all 26. |
| `/work` page title: "Portfolio: 26 shipped software projects". | "Portfolio: 26 software projects & case studies". | Same reason. |
| Credibility strip: "26 projects built across web, mobile and desktop" (hard-coded). | "26 projects across web, mobile and desktop, 16 of them for clients" (computed). | Accurate, and it can no longer drift from the data. |
| Projects scene label: "Real projects, real clients". | "Real projects, real problems". | The 12 projects on the stage include 2 team projects and 2 own products. |
| Case-study label default: "Client project · built solo" for every solo entry. | Labels by group: "Client project · built solo", "Own product · built solo", "Built inside a team · as engineer / lead"; explicit `kindLabel`s are kept. | |
| 18 drawn interface previews were labelled "Interface preview" only on the large case-study cover. Smaller covers (Work list hover cards, home stage cards) showed no label. | Every drawn preview carries a visible "Preview" tag at every size. The alt text says "interface preview drawn from the project's features". Structured data captions say "not a screenshot". | Drawn images must never pass as screenshots of a real product. |
| 5 projects showed a "Live" badge and an "Open the live product" button. | Badge and button are held back while the site is down. The case study says "The public site is offline for the moment. Ask me for a walkthrough on a call." | See "Live links" below. |
| FAQ on the school-bus page: "TripKoz is a live product at tripkoz.com." | "TripKoz is a finished product (tripkoz.com), and I can walk you through it on a call." | It currently answers 402. |

## Live links (tested 2026-12-05)

| Project | URL | curl | Chromium | Meaning |
| --- | --- | --- | --- | --- |
| TripKoz | https://www.tripkoz.com (and https://tripkoz.com) | 402, `x-vercel-error: DEPLOYMENT_DISABLED` | "This deployment is temporarily paused" | The hosting account has paused the deployment (usually a plan or billing limit). Every visitor sees this, not only crawlers. |
| BazaarTop | https://www.bazaartop.in | 402 DEPLOYMENT_DISABLED | same | same |
| President Hotel & Resort | https://presidenthotel.vercel.app | 402 DEPLOYMENT_DISABLED | same | same |
| Krishna Stone Suppliers | https://krishnastonesupplyers.in | 402 DEPLOYMENT_DISABLED | same | same |
| Aapnu Kathiyawad | https://aapnu-kathiyavadi.vercel.app | 404 DEPLOYMENT_NOT_FOUND | "This page doesn't exist" | The deployment or project was removed. |

None of these hosts belongs to the Vercel team the connector can see ("PRAGNESH's projects"): its `president` project, for example, serves `president-eosin.vercel.app`, not `presidenthotel.vercel.app`. They are on another Vercel account. **Manual action:** restore the deployments (see MANUAL-ACTIONS-REQUIRED.md §2). Then remove each id from `OFFLINE` in `src/data/projects.js` and the Live badge, button and structured-data `sameAs` come back without any other change.

## Entry-by-entry classification

Status comes only from what the data itself states. "Not stated: confirm" means the repository does not say whether the project is finished, in use or delivered, so the owner should confirm before it is described as shipped anywhere new.

| # | Project | Group | Year | Platform | Categories | Status | Cover | Live link |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [TripKoz](https://www.thepragnesh.in/work/tripkoz) | Client work | 2026 | Web + Android | saas, mobile, iot | released; one part in progress (stated) | screenshot | **offline** (www.tripkoz.com) |
| 2 | [Vidyalay](https://www.thepragnesh.in/work/vidyalay) | Client work | 2026 | Web + Android | saas, mobile | released; one part in progress (stated) | screenshot | none |
| 3 | [PharmaDesk](https://www.thepragnesh.in/work/pharmadesk) | Client work | 2026 | Desktop | desktop, saas | not stated: confirm | drawn preview (labelled) | none |
| 4 | [Aarav Hospital](https://www.thepragnesh.in/work/aarav-hospital) | Client work | 2026 | Web app | saas | not stated: confirm | screenshot | none |
| 5 | [GenzKRP](https://www.thepragnesh.in/work/genzkrp) | Client work | 2026 | Desktop | desktop, saas | not stated: confirm | screenshot | none |
| 6 | [Allmarc Industries](https://www.thepragnesh.in/work/allmarc) | Client work | 2026 | Website | website | not stated: confirm | screenshot | none |
| 7 | [BazaarTop](https://www.thepragnesh.in/work/bazaartop) | Own product / experiment | 2026 | Web app | saas | was publicly live | drawn preview (labelled) | **offline** (www.bazaartop.in) |
| 8 | [President Hotel & Resort](https://www.thepragnesh.in/work/president-hotel) | Client work | 2026 | Website | website | was publicly live | screenshot | **offline** (presidenthotel.vercel.app) |
| 9 | [Krishna Stone Suppliers](https://www.thepragnesh.in/work/krishna-stone) | Client work | 2026 | Website | website | was publicly live | drawn preview (labelled) | **offline** (krishnastonesupplyers.in) |
| 10 | [Aapnu Kathiyawad POS](https://www.thepragnesh.in/work/aapnu-kathiyawad) | Client work | 2026 | Web app | saas | was publicly live | screenshot | **offline** (aapnu-kathiyavadi.vercel.app) |
| 11 | [Velocity](https://www.thepragnesh.in/work/velocity) | Own product / experiment | 2026 | Web app | saas, ai | pre-launch (stated) | drawn preview (labelled) | none |
| 12 | [Aurra Green](https://www.thepragnesh.in/work/aurra-green) | Client work | 2026 | Website | website | not stated: confirm | drawn preview (labelled) | none |
| 13 | [Vadwala Mandir, Dudhrej](https://www.thepragnesh.in/work/vadwala-dham) | Client work | 2026 | Web app | website | not stated: confirm | screenshot | none |
| 14 | [RECT](https://www.thepragnesh.in/work/rect) | Client work | 2026 | Web app | website, saas | not stated: confirm | drawn preview (labelled) | none |
| 15 | [Utkal Sanskritik Seva Samiti](https://www.thepragnesh.in/work/utkal-samaj) | Client work | 2026 | Web app | website, saas | not stated: confirm | drawn preview (labelled) | none |
| 16 | [Ganga Dairy Farm](https://www.thepragnesh.in/work/ganga-dairy) | Client work | 2026 | Web app | website, saas | not stated: confirm | drawn preview (labelled) | none |
| 17 | [Vedhasaya Pain & Spine Center](https://www.thepragnesh.in/work/vedhasaya) | Client work | 2026 | Web app | saas, website | not stated: confirm | drawn preview (labelled) | none |
| 18 | [More business websites](https://www.thepragnesh.in/work/business-websites) | Client work | 2026 | Website | website | not stated: confirm | drawn preview (labelled) | none |
| 19 | [Experiments & open source](https://www.thepragnesh.in/work/experiments) | Own product / experiment | 2026 | Web app | ai, iot, saas | reference implementations (stated) | drawn preview (labelled) | none |
| 20 | [BeSecure](https://www.thepragnesh.in/work/besecure) | Employer (team) | 2026 | Web app | saas | not stated: confirm | drawn preview (labelled) | none |
| 21 | [QFACT Platform](https://www.thepragnesh.in/work/qfact) | Employer (team) | 2025 | Web app | saas | not stated: confirm | drawn preview (labelled) | none |
| 22 | [Hospital Management System](https://www.thepragnesh.in/work/hms-enterprise) | Employer (team) | 2025 | Web app | saas | not stated: confirm | drawn preview (labelled) | none |
| 23 | [Telep-Eco](https://www.thepragnesh.in/work/telep-eco) | Employer (team) | 2024 | Web app | iot | not stated: confirm | drawn preview (labelled) | none |
| 24 | [Telep-AI](https://www.thepragnesh.in/work/telep-ai) | Employer (team) | 2024 | Desktop | ai, desktop | not stated: confirm | drawn preview (labelled) | none |
| 25 | [Helpdesk System](https://www.thepragnesh.in/work/helpdesk) | Employer (team) | 2024 | Web app | saas | not stated: confirm | drawn preview (labelled) | none |
| 26 | [BAP-Tool](https://www.thepragnesh.in/work/bap-tool) | Employer (team) | 2023 | Web app | saas | not stated: confirm | drawn preview (labelled) | none |

## Grouped entries

- **More business websites** (`business-websites`) is one entry covering six small sites (three jewellers, a maternity hospital, a salon, a wedding invitation). It counts once in "26 projects". Its note says some started from a generated design and were then customised by hand; keep that note.
- **Experiments & open source** (`experiments`) is one entry covering six reference projects. It is now counted as an own product/experiment, never as client work.

## Figures that need the owner's confirmation

| Figure | Where | Evidence in the repo | Status |
| --- | --- | --- | --- |
| 3.8 years of experience | `profile.yearsExperience`, About, In short, hire page | `experience.js`: Jan 2023 → present, about 47 months of employment with one gap of about a month | Consistent (slightly conservative). Goes stale: update it each quarter, or compute it from the first start date. |
| Team lead since 2025 | several pages | Qfact role from Mar 2025 is "Team Lead & Sr. Backend Developer" | Consistent |
| 6 developers led | credibility strip | `experience.js` (Qfact): "Led a cross-functional team of 6 backend, frontend, and mobile developers" | Consistent with the CV data |
| 5,000+ live IoT devices | credibility strip, API page | `experience.js` (Rapidise): "5,000+ concurrent device connections"; Telep-Eco case study | Consistent. It is a team project: the wording "on a platform I architected" matches the CV. |
| 689 backend tests, 30+ modules (TripKoz) | case study | project data only | Confirm |
| "Trusted by 50+ schools", client logos | TripKoz's own landing page (`/shots/tripkoz.webp` screenshot) | not on this site's data | That claim is on the TripKoz product site, which appears in the screenshot. If those names are placeholders, replace the screenshot. |

## Case-study structure (already in place)

Every case study (`src/pages/ProjectPage.jsx`) has an overview, the challenge, what I built / my part in it, key features, the stack layer by layer, numbers, related projects, related service pages and a contact call to action. Team projects say "My part in it" and leave confidential details out. No changes were needed to that structure; content depth per project is uneven (the employer projects are shorter), and real outcomes from clients (usage, time saved) would be the strongest addition. Do not invent them.
