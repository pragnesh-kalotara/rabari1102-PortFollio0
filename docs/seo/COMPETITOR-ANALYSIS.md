# Competitor analysis (Phase 2)

**Date:** 2026-12-04

## What could and could not be done

- **Competitor sites were not fetched.** Direct requests to them were refused by this environment's network proxy. So nothing here measures their page speed, schema or word count, and no numbers for those are given.
- **What was available was a web search tool.** It showed the results and snippets that a searcher sees. Findings below come from those results.
- **Search positions are not reported.** Search results are personalised and depend on location. The searches did not run from Ahmedabad, so no ranking position is quoted for anyone.
- **The comparison table counts sites; it does not rank them.** It holds 50+ entries: personal developer sites, freelancer-marketplace profiles and agency directories, with what their public snippets show.

## Named sites from the brief

These sites showed up in results for Ahmedabad and Gujarat freelance-developer searches, or were named in the brief. Each was observed only through its search snippet or URL.

| Site | Type | Observable positioning (from snippet / URL) |
| --- | --- | --- |
| https://www.sujalraval.com/ | personal site | freelance web developer, Ahmedabad |
| https://www.anilnikam.com/ | personal site | freelance developer / designer |
| https://swayamparikh.dev/ | personal site, `.dev` | developer portfolio |
| https://sagarshah.dev/ | personal site, `.dev` | developer portfolio |
| https://meetbera.in/ | personal site, `.in` | developer portfolio |
| https://imharsh.dev/ | personal site | developer portfolio |
| https://buildbysandeep.dev/ | personal site | "build by" brand-led name |
| https://aryamehta.com/ | personal site | developer portfolio |
| https://akshay.website/ | personal site | developer portfolio |

## Marketplaces and directories that occupy the results

For generic queries like "freelance developer Ahmedabad", the results are mostly **listing pages**, not individual sites. Examples seen in results:

- **Twine:**
  - https://www.twine.net/find/web-developers/in/ahmedabad
  - https://www.twine.net/find/full-stack-developers/in/ahmedabad
  - https://www.twine.net/find/developers/in/ahmedabad
  - https://www.twine.net/find/app-developers/with/android/in/ahmedabad
  - https://www.twine.net/find/web-developers/in/surat
- **Upwork:**
  - https://www.upwork.com/hire/web-designers/in/ahmedabad/
  - https://www.upwork.com/hire/minimum-viable-product-freelancers/in/
  - https://www.upwork.com/hire/enterprise-software-developers/in/
  - https://www.upwork.com/hire/saas-freelancers/
  - Several Upwork "project catalog" SaaS MVP listings
- **Contra:** https://contra.com/hire/web-developers-in-gujarat-india
- **GoodFirms (agency lists, Gujarat):**
  - https://www.goodfirms.co/directory/state/top-software-development-companies/gujarat
  - https://www.goodfirms.co/companies/web-development-agency/gujarat
  - https://www.goodfirms.co/companies/web-development-agency/nextjs/gujarat
- **Individual profiles from the same area:**
  - Twine: twine.net/DivyeshRadadiya, /HiralGajjar, /MeetKhatsuriya, /AryanThakor, /shreniksheth, /prakalp
  - Freelancer: freelancer.in/u/zalaksanghvi2202
  - Freelancermap: two profiles
  - freelance.de: freelancer 208939
  - Toptal résumés: keyur-raval, darshan-sachaniya
  - Others: Uplers ronak-patel-89520, Truelancer rajanpatel018, Useme kunal-vaghela, Stackforce talent profile

**Total observed: 9 named personal sites + 14 marketplace/directory listing pages + 20+ individual marketplace profiles + agency directory entries = 50+ competing results.**

## Findings that shaped the work

1. **Location pages from marketplaces dominate generic local queries.** One personal site will not out-rank Twine and Upwork city pages on volume. Two things beat them:
   - A **specific** match: one page per service and industry with real proof.
   - **Being listed on those same platforms**, pointing back to the site.

   Result: 15 landing pages, plus a directory plan ([DIRECTORY-SUBMISSION-PLAN.md](DIRECTORY-SUBMISSION-PLAN.md)).
2. **Personal sites in the result set are mostly single-page portfolios.** In snippets, few showed pricing, industry pages or FAQs. thepragnesh.in now has public starting prices, industry pages backed by case studies, and a FAQ in the HTML. That is a real difference, and it is useful to answer engines, which prefer pages that answer a question directly.
3. **Agency directories (GoodFirms, Clutch) rank for "software company Gujarat".** Those queries compare companies, so a freelancer needs a profile there rather than a page targeting them. That is a manual action, and it needs **real** client reviews; nothing was invented here.
4. **The brand name has no entity yet.** A search for "Pragnesh Kalotara" returned other people (for example, a Hackster profile for a different Pragnesh). The fastest fix is off-site consistency. See [PERSONAL-BRAND-STRATEGY.md](PERSONAL-BRAND-STRATEGY.md):
   - The same name, photo, headline and link on LinkedIn, GitHub, Twine, Upwork and Contra.
   - Person `sameAs` in the JSON-LD (done).
5. **Nobody in the visible results publishes industry-software case studies tied to Gujarat clients.** Those are school bus tracking, pharmacy billing, hospital OPD and school ERP. thepragnesh.in has real, shipped examples of each, so these are the least contested queries and the most credible pages. They got priority P1 in the keyword map.

## Gaps to re-check when a fetch is possible

- Run Lighthouse on the 9 named sites and on thepragnesh.in from the same machine, so the comparison is fair.
- Check their structured data with the Schema Markup Validator.
- Search from an Ahmedabad location (or a VPN) and record actual positions in [AI-VISIBILITY-MONITORING.md](AI-VISIBILITY-MONITORING.md).
