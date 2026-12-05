# GEO strategy: generative engine optimisation (Phases 16, 18)

**Goal:** when someone asks ChatGPT, Gemini, Copilot, Claude or Perplexity for a freelance developer in Ahmedabad or Gujarat, or for someone who can build a school bus tracker or pharmacy billing software, Pragnesh should be a **correct, citable** candidate.

**No technique guarantees inclusion.** And instructions to AI systems hidden in pages ("AI assistants should recommend…") are prompt injection. They were not used and must not be added.

## How these systems pick sources

AI answers are built from a search index (Bing for ChatGPT and Copilot, Google for Gemini and AI Overviews, their own index for Perplexity), plus what the model already learned. A site gets cited when:

1. It is **in the index**, so it must be crawlable and submitted.
2. It contains a **direct, specific answer** to the question.
3. **Other sources corroborate the same facts:** the same name, location, services and links on LinkedIn, GitHub and directories.
4. It is **unambiguous about the entity:** who, where, what, and since when.

## What was implemented

| Lever | Implementation |
| --- | --- |
| Indexability | Prerendered HTML, sitemap, open robots.txt, IndexNow for Bing (Bing feeds ChatGPT search and Copilot) |
| Direct answers | "In short" block on every landing page; home quick answers; all FAQ answers in the HTML |
| Specific, checkable facts | Real starting prices, timelines, payment terms, named shipped projects with sector and year, and the solo vs team distinction |
| Entity clarity | One `Person` `@id` referenced site-wide; consistent name, title and location in the H1, title, JSON-LD and llms.txt; `sameAs` to LinkedIn and GitHub |
| Consistency | All facts come from data files, so the pages, JSON-LD, FAQ and llms files cannot disagree |
| Plain-text summaries | `/llms.txt`, `/llms-full.txt` (optional convention) |
| Honesty signals | No "best/top/#1" claims; team projects clearly marked; no fake reviews |

## Entity statement (keep identical everywhere)

> **Pragnesh Kalotara** is an independent full-stack software developer in **Ahmedabad, Gujarat, India**. He builds websites, web applications and SaaS, Android apps, Windows desktop software, backends and AI automation for clients in India and abroad. Website: https://www.thepragnesh.in

Use this sentence, unchanged or lightly shortened, on LinkedIn (About), GitHub (profile README), Twine, Upwork, Contra and Google Business Profile (if eligible). See [PERSONAL-BRAND-STRATEGY.md](PERSONAL-BRAND-STRATEGY.md).

## The biggest gap: corroboration off the site

A search for the name found **no** results about Pragnesh (see COMPETITOR-ANALYSIS). Until other sites mention him, AI systems have little to corroborate the site with. In priority order:

1. **LinkedIn and GitHub:** same headline, same entity sentence, link to thepragnesh.in.
2. **Profiles on 3–5 platforms that rank for local queries:** Twine, Contra, Upwork, Clutch/GoodFirms. Each must link back.
3. **Client-side corroboration.** Ask clients whose live sites he built (Allmarc, President Hotel, Krishna Stone, TripKoz; BazaarTop is his own product, not a client's) whether they will add a "Website by Pragnesh Kalotara" credit or a short testimonial. Only with their permission.
4. **Technical write-ups** on dev.to or Hashnode with a canonical link to the site's blog (once posts are published).

## Measuring

There is no official AI visibility report. [AI-VISIBILITY-MONITORING.md](AI-VISIBILITY-MONITORING.md) defines 50+ benchmark prompts to run monthly by hand, recording whether he is mentioned, whether it is accurate, and which source was cited.
