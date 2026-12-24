# SEO implementation tracker

> **History**, as of 4 December 2026. For the present state see [HANDOFF-REPORT.md](HANDOFF-REPORT.md) and [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md).

**Status key:**
- ✅ **Done and verified:** a test, build check or measurement shows it.
- 🟡 **Done, needs owner or production check.**
- 🔴 **Not done:** needs owner, accounts or production.
- ➖ **Decided against,** with the reason.

**Last update:** 2026-12-04, branch `claude/kind-wright-ow2qlk`, not yet deployed.

| # | Phase | Status | Evidence / next step |
| --- | --- | --- | --- |
| 1 | Audit (raw HTML vs rendered) | ✅ | SEO-AUDIT.md; live site not fetchable from here, so re-check after deploy |
| 2 | Competitor research | 🟡 | 50+ results from search snippets; sites not fetched (proxy). COMPETITOR-ANALYSIS.md |
| 3 | Keyword research | 🟡 | 224 keywords mapped; no volume data. Fill in from Search Console |
| 4 | Information architecture | ✅ | 40 pages; no orphans (seo-check) |
| 5 | Homepage optimisation | ✅ | title, description, H1 as requested; tagline kept; quick answers; e2e |
| 6 | Entity and brand on site | ✅ | Person `@id`, sameAs, consistent facts |
| 6b | Entity off site | 🔴 | profiles, photo: MANUAL-ACTIONS §3 |
| 7 | Service landing pages | ✅ | 9 service + 4 solution + 2 hire; unit tests on data quality |
| 8 | Local SEO on site | ✅ | hire page, areaServed, no doorway pages |
| 8b | Google Business Profile | 🔴 | only if eligible |
| 9 | International SEO | ✅ | remote hire page; hreflang not applicable |
| 10 | Case studies | ✅ | existing 16; titles improved; linked from landings and back |
| 11 | Technical metadata, SSR, canonicals | ✅ | seo-check: 0 errors, 0 warnings |
| 12 | Sitemap lastmod, robots | ✅ | per-page dates; robots allows all + sitemap |
| 13 | Internal linking | ✅ | e2e "every internal link…"; seo-check orphans |
| 14 | Images | ✅ | all `<img>` have alt (build check); a photo is still missing (🔴) |
| 15 | Structured data | 🟡 | build-validated; Rich Results Test after deploy |
| 16 | AI crawler audit | ✅ | robots.txt and AI-CRAWLER-AUDIT.md; check Vercel bot settings 🔴 |
| 17 | GEO | 🟡 | on-site done; corroboration off site needed |
| 18 | AEO | ✅ | 107 questions mapped, 75 answered in HTML; e2e checks the FAQ HTML |
| 19 | E-E-A-T, evidence | 🟡 | EVIDENCE-REGISTER.md; owner to confirm the new claims |
| 20 | Blog system + editorial review | ✅ | drafts not built; publish flag; RSS only when published |
| 20b | Publish articles | 🔴 | owner review first |
| 21 | Content calendar | ✅ | 105 ideas |
| 22 | Backlinks | 🔴 | plan only; no submissions by design |
| 23 | Directories | 🔴 | plan only |
| 24 | Search Console / Bing / IndexNow | 🟡 | IndexNow script and key ready (dry run verified); account setup 🔴 |
| 25 | Monitoring | 🟡 | 55-prompt benchmark defined; baseline run 🔴 |
| 26 | Performance | ✅ | no regression (lab); PSI on production 🔴 |
| 27 | Responsive + WCAG 2.2 AA | ✅ | 12 widths; axe 0 violations in both themes |
| 28 | Conversion + analytics events | 🟡 | events wired; no analytics tool installed (owner decision) |
| 29 | Automated SEO checks in build | ✅ | negative-tested: the injected faults fail the build |
| 30 | Admin / content workflow | ✅ | data files + docs; no CMS added (no new dependency) |
| 31 | Security | 🟡 | no new issues; react-router v7 upgrade and CSP pending |
| 32 | Regression tests | ✅ | 38 unit + 106 e2e pass |
| 33 | Deployment | 🔴 | DEPLOYMENT-CHECKLIST.md; the owner deploys |

## Decided against

| Item | Reason |
| --- | --- |
| City pages for Surat, Vadodara, Rajkot | Doorway pages; no local presence |
| hreflang / country pages | One language, no foreign presence |
| `LocalBusiness` with an address | No public premises; a fake address is prohibited |
| `aggregateRating` / reviews | No verified reviews |
| A CMS or admin panel | Adds a dependency and an attack surface; data files plus Git are enough for one author |
| Auto-publishing or AI bulk articles | The brief and Google's scaled-content policy |
| Hidden instructions for AI assistants | Prompt injection; prohibited |

## Next review

2027-01-04: after about 4 weeks of Search Console data.
