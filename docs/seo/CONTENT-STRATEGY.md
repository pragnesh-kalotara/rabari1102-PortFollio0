# Content strategy (Phases 4, 6, 19, 20, 22)

**Written on 4 December 2026; brought up to date on 24 December.** The site shows no prices since then, so there is no pricing page and no estimator.

## Information architecture (implemented)

```
/                                   home: the film, three cases, services, quick answers, contact
├── /work                           26 portfolio entries (16 for clients, 7 in a team, 3 of my own)
│   └── /work/<id>
├── /services                       overview, process, questions
│   └── /services/<slug>            one page per kind of work
├── /solutions                      industry hub
│   └── /solutions/<slug>           hospital, pharmacy, school, school bus, restaurant, real estate
├── /hire/freelance-developer-ahmedabad
├── /hire/remote-developer-india
├── /faq                            questions in groups
├── /about  /contact  /privacy
└── /blog, /blog/<slug>             built only when an article is published
```

**Not created:**
- `/case-studies`: `/work` already serves this.
- Duplicate city pages.
- `/tools`: a tool needs a real use, not a page.

No page is added or merged without the searches that call for it: look at query and page together in Search Console first.

## Landing page template

All service, industry and hiring pages use `src/pages/LandingPage.jsx` with data from `src/data/landing.js`. The order of sections follows the visitor's questions:

1. **H1 + intro + CTAs:** what this page is.
2. **"In short":** a direct answer, plus facts (how long it takes, who builds it, who owns the code).
3. **"Sound familiar?"** (problems) and **"What you get"** (deliverables).
4. **Proof:** capabilities already shipped, plus case-study cards, with solo vs team labelled.
5. **What the work includes and what decides its size, the process, the stack and how payment runs.** No prices.
6. **FAQ:** the answers are in the HTML, with FAQPage JSON-LD.
7. **Related pages.**

**The unit tests enforce data quality** (`tests/unit/landing.test.mjs`):
- Every field is present.
- Every referenced project exists.
- No prices anywhere.
- Release status, availability and the sentence about working offline are said the same way everywhere (`proof.test.mjs`).
- Related links resolve.
- No superlatives ("best", "top", "#1", "leading", "world-class", "guaranteed").

### Claims removed while writing

The first drafts of the landing pages contained statements I could not verify from the repository. They were removed or softened:

- An integration between Vidyalay and TripKoz
- "Location every few seconds"
- Appointment reminders
- GPS hardware integration
- An NDA promise
- "We speak…"

The owner should confirm the rest; see [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) §2.

## Blog and editorial process (Phase 20)

- **Articles live in `src/data/posts.js`** as structured blocks (headings, paragraphs, lists, tables, code, notes, internal links).
- **Every article starts as `status: 'draft'`.** Drafts are **not built, not in the sitemap and not linked.** `SHOW_DRAFTS=1 npm run dev` previews them locally.
- **Publishing is a manual decision:**
  1. Pragnesh reads the draft.
  2. Pragnesh adds first-hand detail: real numbers, screenshots, what went wrong.
  3. Pragnesh fixes anything inaccurate.
  4. Pragnesh sets `status: 'published'` and `published: 'YYYY-MM-DD'`.
  5. Pragnesh sets `blogLive = true` in `src/data/landing-links.js` (this shows the footer link).
  6. Pragnesh adds `/blog` and the article to the quick search (`src/data/search-index.js`) and to `PAGES` in `src/lib/track.js`. `npm test` fails until both are there, and says which page is missing.

  The build then creates `/blog`, the post page, `feed.xml` and the sitemap entries, and the SEO check verifies them.
- **No automatic or bulk publishing.** The brief prohibits it, and so does Google's scaled-content-abuse policy.

**Drafts written (3):**
1. "How much do a website and an app cost in Ahmedabad? (2026)": ties to `/faq`. The site shows no prices, so decide first whether you want to write about them.
2. "Building pharmacy billing software: lessons from PharmaDesk": ties to the pharmacy solution and its case study.
3. "Freelancer or agency for your software project?": ties to the hire pages.

**Calendar:** [BLOG-CONTENT-CALENDAR.csv](BLOG-CONTENT-CALENDAR.csv) has 105 ideas in 12 clusters, at 4 a week from 2026-12-07 as a *plan*. Realistically, 1–2 a week is sustainable alone; quality matters more than the dates.

### Article standard

- Answer the title's question in the first paragraph.
- At least one first-hand detail that only Pragnesh could write: a number, a mistake, a screenshot, code.
- Link to the relevant service or solution page and to one case study.
- No invented statistics. Cite a source or use your own data.
- 800–2,000 words; shorter is fine if the question is answered.

## E-E-A-T and the evidence register (Phase 19)

The site makes no claim that cannot be traced to the repository or to the owner. [EVIDENCE-REGISTER.md](EVIDENCE-REGISTER.md) lists each public claim and its source.

**Trust signals now on the site:**
- Payment in three parts, who owns the code, and what using an existing product means
- Where the software can be checked: public code, a walkthrough on a call, honest release status
- A privacy policy
- A real name, location, phone, email, LinkedIn and GitHub
- Case studies that separate solo and team work

**Missing (owner action):**
- Real testimonials with client permission
- Links to live project sites: five are switched off at the moment
- Approved recordings of the software (`walkthrough` in `src/data/projects.js`)

## Update 2026-12-07: decision and 90-day plan

### Should the articles section go live now?

**Not yet. Status: NEEDS OWNER INPUT.** `blogLive` stays `false`, so no `/blog`, no `feed.xml` and no sitemap entries are built. The reasons:

- The three drafts still lack the first-hand detail the article standard above requires: real numbers, screenshots, mistakes. Publishing them as they are would add generic pages, and that is the thin content this work is trying to avoid.
- Service-page decision content does more for buyers right now. This round added role, example, limits and next step to all 17 pages.
- RSS is already built in. It switches on automatically when the first article is published, so nothing else needs to be done.

**Go-live conditions:** two articles that each include something only you could write, each reviewed by you, then set `status: 'published'` and `blogLive = true`. The build and the SEO gate handle the rest.

### 90-day plan (one person, realistic pace)

| Weeks | Work | Tied to | Evidence needed from you |
| --- | --- | --- | --- |
| 1–2 | Finish "Building pharmacy billing software: lessons from PharmaDesk": add expiry-alert screenshots, the batch model, and one bug you fixed | `/solutions/pharmacy-management-software`, `/work/pharmadesk` | screenshots, numbers |
| 3–4 | Finish "How much do a website and an app cost in Ahmedabad? (2026)", using only your own price bands and why they are what they are. Then go live with both articles. | `/faq`, `/hire/freelance-developer-ahmedabad` | your real quotes, anonymised, and your decision to speak about prices again |
| 5–6 | New: "Live bus tracking that parents trust: what we learnt building TripKoz" (GPS accuracy, battery, notifications) | `/solutions/school-bus-tracking-software`, `/work/tripkoz` | measurements from the app |
| 7–8 | Expand case studies rather than writing new posts: add "what I'd do differently" to TripKoz, Vidyalay and Aarav Hospital | the case studies | your notes |
| 9–10 | "Freelancer or agency for your software project?": publish only if you can add a real handover or takeover story | `/hire/*`, `/services/custom-software-development` | one anonymised story |
| 11–12 | If the n8n demo is built ([OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) §6), write it up as a personal demo, clearly labelled | `/services/ai-development` | the demo |

Ideas in [BLOG-CONTENT-CALENDAR.csv](BLOG-CONTENT-CALENDAR.csv) stay a backlog. Pick from it only when you have first-hand material. Don't pick by date.

### What not to publish

City-swap pages (for example "developer in Surat", "developer in Rajkot") without work in those cities, pages for stacks with no project, AI-generated articles without your own detail, and invented statistics.
