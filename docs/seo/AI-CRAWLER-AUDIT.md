# AI crawler audit (Phase 15)

**Date:** 2026-12-04

## Current policy

`public/robots.txt` allows every user agent to crawl everything and lists the sitemap. It has **no `Disallow` lines.** A commented-out block shows exactly how to opt out of AI **training** without leaving AI **search**.

**The site is a public portfolio with no private pages, so nothing needs blocking.** robots.txt is a public request, not access control. Anything confidential must not be deployed at all.

## Crawler reference

Crawler names below come from each operator's documentation, found by web search on 2026-12-04. Operators change these; re-check them twice a year.

| Operator | Token | Purpose | Respects robots.txt | Current access |
| --- | --- | --- | --- | --- |
| Google | `Googlebot` | Search index (and AI Overviews / AI Mode, which use the search index) | yes | allowed |
| Google | `Google-Extended` | Not a crawler: a robots.txt token controlling use of content for Gemini training/grounding. Blocking it does **not** affect Search. | yes | allowed |
| Microsoft | `Bingbot` | Bing index, also used by Copilot and many other AI products | yes | allowed |
| OpenAI | `OAI-SearchBot` | Surfaces sites in ChatGPT search results | yes | allowed |
| OpenAI | `GPTBot` | Model training | yes | allowed (opt-out line prepared) |
| OpenAI | `ChatGPT-User` | Fetches a page because a user asked. OpenAI says robots.txt rules may not apply to it. | may not | allowed |
| OpenAI | `OAI-AdsBot` | Checks landing pages of ChatGPT ads | — | n/a (no ads) |
| Anthropic | `Claude-SearchBot`, `Claude-User` | Search indexing / user-initiated fetch | yes | allowed |
| Anthropic | `ClaudeBot` | Model training | yes | allowed (opt-out line prepared) |
| Perplexity | `PerplexityBot` | Perplexity search index | yes | allowed |
| Perplexity | `Perplexity-User` | User-initiated fetch; generally ignores robots.txt per Perplexity's docs | generally no | allowed |
| Common Crawl | `CCBot` | Open web corpus used by many model trainers | yes | allowed (opt-out line prepared) |
| Apple | `Applebot-Extended` | Controls use for Apple model training; `Applebot` handles Siri/Spotlight | yes | allowed (opt-out line prepared) |
| Meta | `meta-externalagent` | Training / AI features | yes | allowed (opt-out line prepared) |

**Sources:**
- OpenAI: https://platform.openai.com/docs/bots, plus coverage of the ChatGPT-User change (https://www.searchenginejournal.com/openai-says-robots-txt-may-not-apply-to-chatgpts-fetch-bot/585864/) and of OAI-AdsBot (https://www.searchenginejournal.com/openais-crawler-docs-now-list-oai-adsbot-for-chatgpt-ads/572861/)
- Perplexity: https://docs.perplexity.ai/guides/bots
- Google: https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers

## Recommendation (implemented)

For a freelancer whose goal is to be **found and recommended**, allow search and answer crawlers. Whether to allow **training** crawlers is a values choice for the owner. Allowing them is harmless to visibility, and blocking them does not remove the site from AI answers.

The site ships with everything allowed. To opt out of training, uncomment the block in `robots.txt`.

## What else helps AI crawlers here

- **Full content in static HTML.** Most AI fetchers do not run JavaScript, and every page here is prerendered.
- **Every FAQ answer is in the HTML,** not hidden behind JavaScript.
- **Fast, small pages:** about 145 KB of JavaScript, and the content does not depend on it.
- **Plain-text summaries.** `llms.txt` and `llms-full.txt` are generated from the same data as the pages. These are an informal convention; no major search engine has said it uses them for ranking. They cost nothing and cannot contradict the site.

## Not verifiable from here

- **Server logs.** Whether these bots actually visit is only visible in Vercel's logs.

  **Manual check:** Vercel → Project → Logs, filter by user agent, monthly. See [AI-VISIBILITY-MONITORING.md](AI-VISIBILITY-MONITORING.md).
- **Bot protection settings.** Vercel's firewall or Attack Challenge Mode could block bots regardless of robots.txt. Confirm they are off, or that verified bots are allowed.
