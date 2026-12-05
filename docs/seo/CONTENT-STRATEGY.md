# Content strategy (Phases 4, 6, 19, 20, 22)

## Information architecture (implemented)

```
/                                   home: H1 + tagline, work, services, quick answers, FAQ, contact
├── /work                           26 case studies (16 client, 3 own products and experiments, 7 team)
│   └── /work/<id>
├── /services                       overview and prices
│   └── /services/<slug>            9 service landing pages
├── /solutions                      industry hub
│   └── /solutions/<slug>           hospital, pharmacy, school, school-bus tracking
├── /hire/freelance-developer-ahmedabad
├── /hire/remote-developer-india
├── /pricing                        every price, engagement models, cost estimator, cost FAQ
├── /faq                            25 questions in 5 groups
├── /about  /contact  /privacy
└── /blog, /blog/<slug>             built only when an article is published
```

**Not created:**
- `/case-studies`: `/work` already serves this.
- Duplicate city pages.
- `/tools`: the cost estimator already lives at `/pricing#estimate`. A tool needs a real use, not a page.

## Landing page template

All 15 landing pages use `src/pages/LandingPage.jsx` with data from `src/data/landing.js`. The order of sections follows the visitor's questions:

1. **H1 + intro + CTAs:** what this page is.
2. **"In short":** a direct answer, plus facts (starting price, typical timeline, who builds it, who owns the code).
3. **"Sound familiar?"** (problems) and **"What you get"** (deliverables).
4. **Proof:** capabilities already shipped, plus case-study cards, with solo vs team labelled.
5. **Process, stack, price and payment.**
6. **FAQ:** the answers are in the HTML, with FAQPage JSON-LD.
7. **Related pages.**

**The unit tests enforce data quality** (`tests/unit/landing.test.mjs`):
- Every field is present.
- Every referenced project exists.
- Prices match the price list.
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

The owner should confirm the rest; see MANUAL-ACTIONS.

## Blog and editorial process (Phase 20)

- **Articles live in `src/data/posts.js`** as structured blocks (headings, paragraphs, lists, tables, code, notes, internal links).
- **Every article starts as `status: 'draft'`.** Drafts are **not built, not in the sitemap and not linked.** `SHOW_DRAFTS=1 npm run dev` previews them locally.
- **Publishing is a manual decision:**
  1. Pragnesh reads the draft.
  2. He adds first-hand detail: real numbers, screenshots, what went wrong.
  3. He fixes anything inaccurate.
  4. He sets `status: 'published'` and `published: 'YYYY-MM-DD'`.
  5. He sets `blogLive = true` in `src/data/landing-links.js` (this shows the footer link).

  The build then creates `/blog`, the post page, `feed.xml` and the sitemap entries, and the SEO check verifies them.
- **No automatic or bulk publishing.** The brief prohibits it, and so does Google's scaled-content-abuse policy.

**Drafts written (3):**
1. "How much do a website and an app cost in Ahmedabad? (2026)": ties to /pricing.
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
- Public prices, payment terms and code ownership
- A privacy policy
- A real name, location, phone, email, LinkedIn and GitHub
- Case studies that separate solo and team work

**Missing (owner action):**
- A photo
- Real testimonials with client permission
- Links to live client sites where clients agree (TripKoz, Krishna Stone and President Hotel were linked; all were offline on 2026-12-05, so the links are hidden until the sites return)
