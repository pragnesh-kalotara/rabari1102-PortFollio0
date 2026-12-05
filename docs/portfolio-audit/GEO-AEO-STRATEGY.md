# GEO and AEO strategy

Date: 2026-12-05. GEO: how the site is found and quoted by generative search (ChatGPT search, Perplexity, Gemini, Copilot, Google AI Overviews). AEO: how its answers are picked for direct answers. The full plans already exist and stay the reference:

- [`docs/seo/GEO-STRATEGY.md`](../seo/GEO-STRATEGY.md): how these systems pick sources, the entity statement, the corroboration gap.
- [`docs/seo/AEO-STRATEGY.md`](../seo/AEO-STRATEGY.md): 107 questions mapped to pages, rules for new answers.
- [`docs/seo/AI-VISIBILITY-MONITORING.md`](../seo/AI-VISIBILITY-MONITORING.md): 55 benchmark prompts to run monthly.

This file records what the audit found and changed, and what to do next.

## What changed in this audit

| Change | Effect on AI answers |
| --- | --- |
| Visible home H1 with name, role and city | The first heading an extractor reads states who, what and where in words, instead of the letters "PRAGNESH" |
| One canonical host (www) everywhere | Sources cited by AI systems resolve without a redirect; no split between two hosts |
| Projects grouped as client / own / team, counts from data | An AI summary of the site can no longer say "26 client projects": the HTML, llms files and JSON-LD all say 16 for clients, 3 own, 7 team |
| llms.txt no longer says "26 shipped products" | The machine-readable summary matches the visible site |
| Drawn previews labelled everywhere, and in JSON-LD captions | A model describing a case study's image is told it is a drawing |
| Dead live-site links replaced by an offline note | AI answers that follow links do not land on "deployment paused" pages |
| Landing copy says what the client gets, with no comparisons against named groups | Quotable sentences are positive and factual |

## Answer-ready content already on the site (verified)

- A visible **"In short"** block on the home page with five plain answers: who he is, where he is based, what he builds (with the project counts by group), whether you can hire him directly, and what it costs.
- **FAQPage** content on `/faq` and on all 15 service, industry and hire pages; every answer is in the HTML, not only the open one (e2e test).
- **Prices and timelines** stated as numbers on `/pricing` and each service page, from one data file.
- **Entity facts** in `Person` JSON-LD: name, city, occupation, skills, languages, profile links.

## The 12 questions the site must answer (brief, phase 17)

Each is answered in visible text on the page listed; the answers come from the site's data files, not from new claims. The 18 target keywords and the 11 customer questions (phase 14) are mapped in [KEYWORD-MAPPING.csv](KEYWORD-MAPPING.csv).

| Question | Answered on |
| --- | --- |
| Who is Pragnesh Kalotara? | `/about`; home H1 and "In short" |
| Where is he based? | `/about`; home "In short"; `Person.address` (city level) |
| What software does he develop? | `/services` and the 9 service pages |
| Can he be hired independently? | `/hire/freelance-developer-ahmedabad`; home "In short" |
| Does he work with international clients? | `/hire/remote-developer-india` (time zones, invoicing in INR, USD or EUR); `/about` |
| What are his strongest technologies? | `/about` (toolbox); the stack of each case study |
| Which industries does he serve? | `/solutions` and the 4 industry pages |
| Can he build an entire product? | `/faq`; `/services` (design, frontend, backend, database, mobile and deployment from one engineer) |
| What are his starting prices? | `/pricing` and every service page; home "In short" |
| What is his development process? | `/services` (process section); the home page's "deal" scene |
| How does project ownership work? | `/faq` and `/pricing`: "the code sits in your own GitHub from day one" |
| How can customers contact him? | `/contact` (form, email, phone, WhatsApp) |

## Baseline (measured)

[SEARCH-VISIBILITY-BASELINE.md](SEARCH-VISIBILITY-BASELINE.md): 10 of the 50 target queries were checked on 2026-12-05 with a web search tool. thepragnesh.in did not appear for any of them, and a name search found no page about him. That is the starting point; it was not estimated or improved by guesswork.

## Next steps (owner, in order)

1. Deploy this branch, then submit the www sitemap to Google and Bing (MANUAL-ACTIONS-REQUIRED.md §4).
2. Put the entity statement on LinkedIn and GitHub, word for word, linking to the site (PERSONAL-BRAND-STRATEGY.md).
3. Real client testimonials with permission; they are the most quotable proof and none exist yet.
4. Publish the three draft articles after adding first-hand detail.
5. Re-run the 10 checked queries and the monthly prompt benchmark 4–8 weeks after deploy.

No hidden text, no instructions aimed at AI systems, and no invented facts were added for GEO. See AI-CRAWLER-AUDIT.md, "Safety of AI-readable content".
