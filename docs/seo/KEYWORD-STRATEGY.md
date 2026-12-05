# Keyword strategy (Phase 3)

The mapping lives in [KEYWORD-MAPPING.csv](KEYWORD-MAPPING.csv): 224 rows, each with a landing page, intent, audience, location and priority. To regenerate it, run `python3 scripts/gen-seo-docs.py`.

## No search volumes, on purpose

No keyword tool (Google Keyword Planner, Ahrefs, Semrush) was available, and their numbers for small Indian local queries are rough estimates anyway. The `verified_search_volume` and `competition` columns say **"not measured"**, not a guessed number.

Replace them with real data from **Search Console → Performance → Queries** after about 28 days of indexing. Those are actual impressions for this site.

## Principles

1. **One primary topic per page, no overlap.** Each landing page owns a service or an industry. Close variants ("website developer", "business website developer", "website redesign freelancer") point to the same page, not to separate thin pages.
2. **No city doorway pages.**
   - **Ahmedabad and Gujarat:** one hire page covers both, because that is where Pragnesh actually is.
   - **Surat, Vadodara and Rajkot:** mapped to the same page with a note. They are served remotely, and separate pages would be near-duplicates. That is against the brief and against Google's doorway-page policy.
3. **Answer-shaped queries get a direct answer.** Conversational queries ("Who can build pharmacy billing software?") map to pages that open with an "In short" answer block and have a FAQ in the HTML.
4. **"Best" queries are answered with evidence, not the word.** The site never says "best freelance developer". The pages for those queries carry proof: case studies, prices and process.

## Clusters and their owner pages

| Cluster | Owner page | Priority |
| --- | --- | --- |
| Freelance / hire developer, Ahmedabad + Gujarat | `/hire/freelance-developer-ahmedabad` | P1 |
| Home / brand ("freelance developer Ahmedabad Gujarat", name) | `/` | P1 |
| Website development | `/services/website-development` | P1 |
| 3D / interactive websites | `/services/3d-website-development` | P2 |
| Web apps, dashboards, CRM, React | `/services/web-application-development` | P1 |
| SaaS / MVP | `/services/saas-development` | P1 |
| Mobile apps (Android, React Native) | `/services/mobile-app-development` | P1 |
| Desktop / billing / POS | `/services/desktop-software-development` | P2 |
| Custom software / ERP for SMEs | `/services/custom-software-development` | P1 |
| API / backend / Node.js | `/services/api-development` | P2 |
| AI automation / chatbots | `/services/ai-development` | P2 |
| Hospital / clinic software | `/solutions/hospital-management-software` | P1 |
| Pharmacy billing | `/solutions/pharmacy-management-software` | P1 |
| School ERP | `/solutions/school-management-software` | P1 |
| School bus / fleet tracking | `/solutions/school-bus-tracking-software` | P1 |
| International / remote hire | `/hire/remote-developer-india` | P2 |
| Cost / pricing | `/pricing` (+ blog draft) | P1 |
| Questions (AEO) | `/faq` + each page's FAQ | P2 |

## How the keywords were placed on each page

- **Title:** primary topic first, then the differentiator, then the name, if it fits in 65 characters.
- **H1:** written for the reader. It contains the topic once.
- **"In short" answer:** written so it can be quoted alone.
- **FAQ:** the conversational variants, answered in 1–3 sentences each.
- **Internal links:** descriptive anchors from the home "In short" block, the footer index, service cards, case studies and related pages.

**Keyword density was not tuned.** Copy was written for people, and the SEO check enforces no density target.

## What to do with real data

After 4–8 weeks of Search Console data:

1. Queries with impressions but position >20 on a page that targets them: strengthen that page with proof, a FAQ and internal links.
2. Queries that land on the wrong page: tighten the titles and internal anchors.
3. Queries with no page: if they are commercially relevant and not a near-duplicate, write a blog article (see the calendar) before creating a new landing page.
