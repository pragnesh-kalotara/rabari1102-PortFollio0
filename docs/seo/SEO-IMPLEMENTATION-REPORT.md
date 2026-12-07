# SEO implementation report (2026-12-07)

This round covers the service-coverage, buyer-decision, structured-data, analytics, IndexNow and regression-test work. It builds on the earlier SEO round in [FINAL-IMPLEMENTATION-REPORT.md](FINAL-IMPLEMENTATION-REPORT.md). The starting state is in [SEO-BASELINE.md](SEO-BASELINE.md).

Nothing has been committed, pushed or deployed. DNS has not been touched and no external profile has been edited. Deployment is left to the owner.

## 1. Results at a glance

| Check | Result | Status |
| --- | --- | --- |
| `npm run build` (prerender plus the `seo-check` gate) | 52 pages, 0 warnings | PASS |
| `npm test` (unit) | 55 / 55 | PASS |
| `npx playwright test` (end to end, Chromium) | 114 / 114 | PASS |
| Local crawl, `node scripts/crawl-site.mjs http://127.0.0.1:4174` | 52 / 52 return 200, all indexable, every canonical points to itself, internal links and #fragments resolve, an unknown URL returns 404 | VERIFIED LOCALLY |
| Production crawl | Still the old build: non-www sitemap, 10 "undefined" titles | NEEDS POST-DEPLOYMENT VERIFICATION |
| Home LCP, mobile lab median | 7.51 s → 2.15 s | VERIFIED LOCALLY (lab only) |
| Field Core Web Vitals | No CrUX data for the origin | NEEDS POST-DEPLOYMENT VERIFICATION |

## 2. What changed

### Service coverage and buyer-decision content
| Change | Files | Status |
| --- | --- | --- |
| New `/services/frontend-development` (React and Next.js), with evidence from allmarc, aurra-green, vidyalay and besecure | `src/data/landing.js`, `src/data/landing-links.js` | IMPLEMENTED, VERIFIED LOCALLY |
| New `/services/android-app-development` (Kotlin, Jetpack Compose), with evidence from tripkoz and vidyalay | same | IMPLEMENTED, VERIFIED LOCALLY |
| Every service, solution and hire page (17) now carries: my exact role, a named example linking to its case study, extra decision sections where useful, a "What this does not include" list, and a CTA that prefills the service in the contact form | `src/data/landing.js` (`decisions` map), `src/pages/LandingPage.jsx`, `src/styles/seo-pages.css` | IMPLEMENTED, VERIFIED LOCALLY |
| Claims trimmed to the evidence: React Native removed from the mobile page; iOS described as Kotlin Multiplatform, in progress; AI page labels DataPilot and VoxDesk as personal, Velocity as pre-launch and Telep-AI as team work; RAG offered "starting with a small proof of concept"; voice and n8n described honestly | `src/data/landing.js`, `src/data/services.js`, `src/data/faq.js`, `src/data/projects.js` | IMPLEMENTED; enforced by a unit test |
| `/services` is now a browsable directory of every service, industry and hiring page | `src/pages/ServicesPage.jsx` | IMPLEMENTED, VERIFIED LOCALLY (e2e) |
| Contact form shows which service the enquiry is about, with a "Remove" button, and sends it with the message | `src/components/Contact.jsx`, `src/lib/brief.js` | IMPLEMENTED, VERIFIED LOCALLY (e2e) |

### Facts, entity and structured data
| Change | Files | Status |
| --- | --- | --- |
| Years of experience are computed from the employment records, with overlaps merged so no time is counted twice (3.8 years on 2026-12-07) | `src/data/experience.js`, `src/data/site.js` | IMPLEMENTED, unit tested |
| Availability note has an end date (`availableUntil: 2026-12-31`) and switches off by itself after that date | `src/data/site.js` (`isAvailable`), the hero components, the contact form, llms.txt | IMPLEMENTED, unit tested; the build warns once it expires |
| Person gains `jobTitle`, `worksFor` (current employer), `workLocation`, `image` (a real 600×600 headshot) and a stable `@id`. `sameAs` lists only LinkedIn (new URL) and GitHub. | `src/seo/routes.js`, `public/pragnesh-kalotara.jpg` | IMPLEMENTED, unit tested |
| CreativeWork credits `creator` for solo work and `contributor` for team work | `src/seo/routes.js` | IMPLEMENTED, unit tested |
| WebSite `alternateName`; PNG favicons at 48 and 192 px | `src/seo/routes.js`, `index.html`, `public/favicon-*.png` | IMPLEMENTED |
| llms.txt and llms-full.txt are generated from the same facts: employment, availability with its end date, "Facts last updated", and for each page my role, its extra sections and what is not included | `scripts/gen-sitemap.mjs` | IMPLEMENTED, unit tested (llms facts match page facts) |
| `lastmod` comes from each page's real `updated` date, never in the future | `src/seo/routes.js`, `scripts/seo-check.mjs` | IMPLEMENTED |
| Home H1 has real text, not just an `aria-label` | `src/components/cine/CineHero.jsx` | IMPLEMENTED, VERIFIED LOCALLY |
| Facts confirmed by the owner on 2026-12-07 and applied: Pelicans title "Team Lead & Senior Full-Stack Developer"; TripKoz not on the Play Store yet (release being prepared); BazaarTop and Velocity are own products, not client work (client count 18 → 16); the owner made the Aurra Green 3D assets | `src/data/experience.js`, `src/data/projects.js`, `src/data/landing.js`, `src/pages/WorkPage.jsx`, `src/seo/routes.js`, `scripts/gen-sitemap.mjs`, tests | IMPLEMENTED, unit and e2e tested |
| LinkedIn URL changed to `https://www.linkedin.com/in/pragnesh-kalotara/` (at the owner's request) | `src/data/site.js`, `docs/seo/DIRECTORY-SUBMISSION-PLAN.md` | IMPLEMENTED |

### Analytics (no personal data)
| Change | Files | Status |
| --- | --- | --- |
| Events: `service_view`, `case_study_view`, `pricing_view`, `estimate_started`, `estimate_completed`, `contact_started`, `contact_submitted`, `contact_success`, `whatsapp_click`, `email_click`, `resume_click`, `demo_link_click`, `consultation_click` | `src/lib/track.js`, `src/App.jsx`, `src/components/Estimator.jsx`, `src/components/Contact.jsx` | IMPLEMENTED; a unit test checks that no form field or contact detail is passed to `track()` |
| Attribution: landing page, source label (Google, Bing, ChatGPT, Perplexity, Claude, Gemini, Copilot, LinkedIn, GitHub and others) and UTM values, kept for the session only | `src/lib/track.js` | IMPLEMENTED, unit tested ("direct" is never labelled as AI) |
| Vercel Web Analytics loads only when `VITE_VERCEL_ANALYTICS=1`; the privacy page text follows the same switch | `src/lib/track.js`, `src/pages/PrivacyPage.jsx` | IMPLEMENTED; NEEDS OWNER INPUT to switch it on |

### Tooling
| Change | Files | Status |
| --- | --- | --- |
| Sitemap crawler (status, redirects, canonical, title, H1, robots, X-Robots-Tag, links, fragments, soft 404, case and query-parameter handling) | `scripts/crawl-site.mjs`, `npm run check:crawl` | IMPLEMENTED |
| Demo-link checker, informational only | `scripts/check-demos.mjs`, `npm run check:demos` | IMPLEMENTED |
| IndexNow: production-only guard, dry run by default, 5-minute gap, key-file check, submits only URLs whose production lastmod matches, retries, log file | `scripts/indexnow.mjs` | IMPLEMENTED; NEEDS POST-DEPLOYMENT VERIFICATION |
| Build gate additions: JSON-LD `@id` references resolve, H1 text present, local images exist, #fragments resolve, lastmod is accurate; warnings when availability has expired or a demo-link check is over 120 days old | `scripts/seo-check.mjs` | IMPLEMENTED |
| New unit tests `facts.test.mjs` and `track.test.mjs`; extra cases in `landing.test.mjs`; three new e2e tests | `tests/` | IMPLEMENTED, PASS |
| CI workflow running unit tests and the build gate on pushes and pull requests | `.github/workflows/seo-ci.yml` | IMPLEMENTED; runs only once pushed |

### Bug fixed during verification
- A quick Back right after opening a case study, with reduced motion on, could leave the old page on screen while the URL showed `/`. The page switcher compared against a state that could be one render old. Fixed in `src/App.jsx`. The e2e test "with reduced motion on a desktop › the home page project links still work" covers it.

## 3. Deliberately not done

| Item | Why | Status |
| --- | --- | --- |
| Pages for WordPress, Shopify, Flutter, React Native, Spring Boot, Blender, n8n or iOS | There is no project evidence. The logos appear only in the skills universe on the home page. A page would be a doorway page making an unsupported claim. | NOT APPLICABLE until evidence exists; see [SERVICE-COVERAGE-MAP.csv](SERVICE-COVERAGE-MAP.csv) |
| FAQ, Review, AggregateRating or LocalBusiness rich results | FAQ rich results stopped showing on 7 May 2026. There are no reviews. There is no customer-facing premises. | NOT APPLICABLE |
| hreflang | There is no translated version | NOT APPLICABLE |
| Blog or articles section | Kept off (`blogLive: false`) until the owner can write first-hand articles; see [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md) | NEEDS OWNER INPUT |
| Google Indexing API | Only for JobPosting and BroadcastEvent pages | NOT APPLICABLE |
| Training-crawler opt-out | The current robots.txt allows everything, and the opt-out lines are kept, commented, for the owner to choose. No preference was changed. | NEEDS OWNER INPUT |

## 4. Deploy

1. Review the diff: `git status`, `git diff`.
2. Commit on a branch and open a pull request. Vercel builds a preview.
3. On the preview URL, run `npm run check:crawl -- https://<preview-host>`. Expect redirects, because canonicals point to www. Then click through `/services`, an Android page CTA, and the contact form.
4. Merge. Vercel deploys production.
5. Follow [POST-DEPLOYMENT-CHECKLIST.md](POST-DEPLOYMENT-CHECKLIST.md): production crawl, Search Console sitemap resubmission, Bing, then `npm run indexnow -- --send`.

## 5. Roll back

- **Before committing:** `git stash` or `git checkout -- <file>` for individual files. The 112 entries that were uncommitted before this work are listed in [baseline/git-status-before.txt](baseline/git-status-before.txt). Don't discard those.
- **After deploying:** in the Vercel dashboard, use Deployments → the previous production deployment → "Promote to Production" (instant, no rebuild), or `git revert <merge-commit>` and push.
- **IndexNow cannot be undone**, but it only asks engines to recrawl. After a rollback, submitting again lets them see the restored pages. The submission log is `scripts/indexnow-log.jsonl`.
- **Analytics:** remove `VITE_VERCEL_ANALYTICS` in Vercel and redeploy. Tracking stops, and the privacy page reverts to "no analytics".
