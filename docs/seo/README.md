# SEO, AEO and GEO documentation: thepragnesh.in

Written 2026-12-04 alongside the code changes on branch `claude/kind-wright-ow2qlk`. Everything here describes what is in the repository and what was measured in this environment. If something could not be checked, the document says so.

## Start here

| If you want to… | Read |
| --- | --- |
| Know what changed and what is still open | [FINAL-IMPLEMENTATION-REPORT.md](FINAL-IMPLEMENTATION-REPORT.md) |
| Do the steps only the site owner can do (Search Console, Bing, profiles, publishing) | [MANUAL-ACTIONS-REQUIRED.md](MANUAL-ACTIONS-REQUIRED.md) |
| Deploy safely | [DEPLOYMENT-CHECKLIST.md](DEPLOYMENT-CHECKLIST.md) |
| Track status phase by phase | [SEO-IMPLEMENTATION-TRACKER.md](SEO-IMPLEMENTATION-TRACKER.md) |
| See the evidence behind each claim | [EVIDENCE-REGISTER.md](EVIDENCE-REGISTER.md) |

## All documents

**Research**
- [SEO-AUDIT.md](SEO-AUDIT.md)
- [COMPETITOR-ANALYSIS.md](COMPETITOR-ANALYSIS.md)
- [KEYWORD-STRATEGY.md](KEYWORD-STRATEGY.md) and [KEYWORD-MAPPING.csv](KEYWORD-MAPPING.csv) (224 rows)

**Technical**
- [TECHNICAL-SEO-REPORT.md](TECHNICAL-SEO-REPORT.md)
- [STRUCTURED-DATA-REPORT.md](STRUCTURED-DATA-REPORT.md)
- [AI-CRAWLER-AUDIT.md](AI-CRAWLER-AUDIT.md)
- [PERFORMANCE-REPORT.md](PERFORMANCE-REPORT.md)
- [SECURITY-TEST-REPORT.md](SECURITY-TEST-REPORT.md)
- [RESPONSIVE-TEST-REPORT.md](RESPONSIVE-TEST-REPORT.md)
- [CONVERSION-TRACKING-REPORT.md](CONVERSION-TRACKING-REPORT.md)

**Visibility strategy**
- [GEO-STRATEGY.md](GEO-STRATEGY.md)
- [AEO-STRATEGY.md](AEO-STRATEGY.md)
- [LOCAL-SEO-STRATEGY.md](LOCAL-SEO-STRATEGY.md)
- [INTERNATIONAL-SEO-STRATEGY.md](INTERNATIONAL-SEO-STRATEGY.md)
- [PERSONAL-BRAND-STRATEGY.md](PERSONAL-BRAND-STRATEGY.md)

**Content**
- [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md)
- [BLOG-CONTENT-CALENDAR.csv](BLOG-CONTENT-CALENDAR.csv) (105 ideas)

**Off-site**
- [BACKLINK-STRATEGY.md](BACKLINK-STRATEGY.md)
- [DIRECTORY-SUBMISSION-PLAN.md](DIRECTORY-SUBMISSION-PLAN.md)

**Operations**
- [GOOGLE-SEARCH-CONSOLE-SETUP.md](GOOGLE-SEARCH-CONSOLE-SETUP.md)
- [BING-WEBMASTER-SETUP.md](BING-WEBMASTER-SETUP.md)
- [AI-VISIBILITY-MONITORING.md](AI-VISIBILITY-MONITORING.md)
- [DEPLOYMENT-CHECKLIST.md](DEPLOYMENT-CHECKLIST.md)

**Regenerating:** `python3 scripts/gen-seo-docs.py` rewrites both CSV files.

**Earlier reports:** the earlier reports in `docs/` (`seo-audit.md`, `performance-report.md`, `qa-report.md`) describe the 2026-11-12 work that added prerendering. They are kept as history.

## Round 2 (2026-12-07): service evidence, entity, analytics, regression tests

| Report | What it holds |
| --- | --- |
| [SEO-BASELINE.md](SEO-BASELINE.md) | State before this round: git status, production crawl, Lighthouse, visibility ([baseline/](baseline/) has the raw files) |
| [SEO-IMPLEMENTATION-REPORT.md](SEO-IMPLEMENTATION-REPORT.md) | What changed, results, deploy and rollback |
| [SEO-RESEARCH-SOURCES.md](SEO-RESEARCH-SOURCES.md) | Official documentation used, with dates and the decision each led to |
| [SEO-COMPETITOR-ANALYSIS.md](SEO-COMPETITOR-ANALYSIS.md) | 36 competitors, SERP observations, gap report |
| [SEO-KEYWORD-MAP.csv](SEO-KEYWORD-MAP.csv) | 64 queries by intent, location, target page and priority; volumes not measured |
| [SERVICE-COVERAGE-MAP.csv](SERVICE-COVERAGE-MAP.csv) | Each service area: buyer search, URL, evidence type, action, what is missing |
| [AI-VISIBILITY-BASELINE.csv](AI-VISIBILITY-BASELINE.csv) | 55 questions × 7 platforms; tested rows and NOT TESTED rows kept apart |
| [STRUCTURED-DATA-AUDIT.md](STRUCTURED-DATA-AUDIT.md) | JSON-LD by page type, Person entity, rich results not used and why |
| [CRAWLER-ACCESS-AUDIT.md](CRAWLER-ACCESS-AUDIT.md) | Search, user and training agents; robots.txt policy |
| [EXTERNAL-LINK-AUDIT.md](EXTERNAL-LINK-AUDIT.md) | Demo sites, profiles, outbound links |
| [PERFORMANCE-BEFORE-AFTER.md](PERFORMANCE-BEFORE-AFTER.md) | Lighthouse medians (lab), accessibility |
| [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) | Facts to confirm, env vars, Google Business Profile eligibility, bios, n8n demo brief |
| [POST-DEPLOYMENT-CHECKLIST.md](POST-DEPLOYMENT-CHECKLIST.md) | Day 0, 7, 30, 60 and 90 checks and a monthly report template |
| [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md) | Updated with the articles decision and a 90-day plan |
| [SEO-REGRESSION-TESTS.md](SEO-REGRESSION-TESTS.md) | What each test guards; local vs external checks |
| [CRAWL-LOCAL.csv](CRAWL-LOCAL.csv) | Latest local crawl of the built site |
