# AI crawler audit

Date: 2026-12-05. The crawler reference table (operators, tokens, what each controls) is in [`docs/seo/AI-CRAWLER-AUDIT.md`](../seo/AI-CRAWLER-AUDIT.md) and is not repeated here. This file records what was tested on production in this audit and what changed.

## Policy (unchanged, verified)

`public/robots.txt` allows every user agent everywhere and names the sitemap. Search crawlers (Googlebot, Bingbot) and AI search/answer crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User) are all allowed. A commented-out block shows how to opt out of AI **training** crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended, meta-externalagent) without leaving AI **search**. That is the owner's choice and was left as it was.

The site has no private pages, so nothing is protected by robots.txt; robots.txt is a public request, not access control.

## Production test (2026-12-05)

Each user-agent string requested `/`, `/work/tripkoz`, `/robots.txt`, `/sitemap.xml` and `/llms.txt` from `https://www.thepragnesh.in`:

| User-agent | `/` | `/work/tripkoz` | robots | sitemap | llms |
| --- | --- | --- | --- | --- | --- |
| Googlebot | 200 | 200 | 200 | 200 | 200 |
| bingbot | 200 | 200 | 200 | 200 | 200 |
| OAI-SearchBot | 200 | 200 | 200 | 200 | 200 |
| PerplexityBot | 200 | 200 | 200 | 200 | 200 |
| Claude-SearchBot | 200 | 200 | 200 | 200 | 200 |
| ChatGPT-User | 200 | 200 | 200 | 200 | 200 |
| GPTBot | 200 | 200 | 200 | 200 | 200 |

**What this proves:** Vercel's edge did not block or challenge any of these user-agent strings on the day of the test. **What it does not prove:** what the real crawlers receive from their own IP ranges. Use Search Console's URL Inspection (Googlebot) and Bing Webmaster Tools' URL Inspection after deploy. Bot protection was not changed.

## What crawlers read

- **The HTML**: every page is prerendered, so a crawler that does not run JavaScript still gets the full text, headings, links and JSON-LD (e2e: "the HTML itself carries the content and metadata, before any JavaScript").
- **The home H1** is now real words (who, what, where), not eight letters with an `aria-label`. Many crawlers and extractors ignore `aria-label`, so the old page told them only "PRAGNESH".
- **`/llms.txt` and `/llms-full.txt`**: plain-text summaries with canonical links, generated from the site's data at build time. They are an informal convention; no search engine is known to rank on them. Changes in this audit: www links, project groups labelled (client / own product or experiment / team), and the summary no longer says "26 shipped products" (see TECHNICAL-SEO-REPORT.md, item 15).

## Safety of AI-readable content

Checked in this audit:

- **No hidden instructions or prompt injection.** No text addressed to AI systems, no invisible text, no "ignore previous instructions"-style content in the HTML, the llms files or the JSON-LD.
- **Nothing confidential.** The llms files and JSON-LD contain only what the visible pages say: services, prices, public contact details, case-study summaries. No client contracts, internal URLs, credentials or private repository links.
- **No inflated claims.** Counts are derived from `src/data/projects.js`, and own products and experiments are not counted as client work.
