# Structured data audit (2026-12-07)

All JSON-LD is generated from one place, `src/seo/routes.js` (`jsonLd()`), using the same data files that render the visible page (`src/data/site.js`, `experience.js`, `projects.js`, `landing.js`, `faq.js`). Nothing is typed by hand into HTML.

## 1. What each page type carries (read from the built HTML in `dist/`)

| Page | Types | Status |
| --- | --- | --- |
| `/` | Person `/#pragnesh`, WebSite `/#website`, WebPage `/#page` | VERIFIED LOCALLY |
| `/about` | Person, WebSite, BreadcrumbList, **ProfilePage** `/about#page` (mainEntity → `/#pragnesh`) | VERIFIED LOCALLY |
| `/services` | Person, WebSite, BreadcrumbList, CollectionPage, OfferCatalog with Service items | VERIFIED LOCALLY |
| `/services/*`, `/solutions/*`, `/hire/*` | Person, WebSite, BreadcrumbList, WebPage, Service (`provider` → `/#pragnesh`), FAQPage for the visible questions | VERIFIED LOCALLY |
| `/work/*` | Person, WebSite, BreadcrumbList, WebPage, CreativeWork `#project` | VERIFIED LOCALLY |
| `/pricing` | Person, WebSite, BreadcrumbList, WebPage, OfferCatalog | VERIFIED LOCALLY |
| `/faq` | Person, WebSite, BreadcrumbList, FAQPage | VERIFIED LOCALLY |

The build gate (`scripts/seo-check.mjs`) fails if any `@id` reference does not resolve to a node on the same page, if a page has no JSON-LD, or if the JSON does not parse.

## 2. Person entity

| Property | Value | Source | Status |
| --- | --- | --- | --- |
| `@id` | `https://www.thepragnesh.in/#pragnesh`, the same on every page | `SITE_URL` | IMPLEMENTED, unit tested |
| `name` | Pragnesh Kalotara | `profile.name` | IMPLEMENTED |
| `jobTitle` | Freelance Full-Stack Developer and Software Engineer | `profile.jobTitle` | IMPLEMENTED |
| `worksFor` | Organization: Pelicans Technologies (the current job, `current: true` in `experience.js`); job title "Team Lead & Senior Full-Stack Developer", confirmed by the owner on 2026-12-07 | `experience.js` | IMPLEMENTED |
| Freelance vs employment | Employment goes in `worksFor`. Freelance work is the Service `provider` and the CreativeWork `creator`. Team projects credit the owner as `contributor`, not `creator`. BazaarTop and Velocity are the owner's own products (`kind: 'personal'`), never described as client work. | `routes.js` | IMPLEMENTED, unit tested |
| `image` | ImageObject `/pragnesh-kalotara.jpg`, 600×600, a real photo of the owner | `profile.portrait` | IMPLEMENTED |
| `address` | PostalAddress: Ahmedabad, Gujarat, IN. No street, because there is no public office. | `site.js` | IMPLEMENTED |
| `sameAs` | `https://www.linkedin.com/in/pragnesh-kalotara/`, `https://github.com/pragnesh-kalotara` | `profile` | IMPLEMENTED. LinkedIn returns 301/999 to bots, so it NEEDS OWNER INPUT: confirm in a browser that the URL opens your profile |
| `knowsAbout` | Only stacks with project evidence (Frontend development, Jetpack Compose added; React Native, Flutter, WordPress, Shopify and Spring Boot are not listed) | `routes.js` | IMPLEMENTED |

**Similar-name risk.** Searches for "Pragnesh Kalotara" return other people named Pragnesh: Joshi (a surgeon), Shah (Vadodara Stock Exchange), Mer (a Fiverr Android developer), Gajera (an Android developer in Canada) and Prajapati (Hackster). The stable `@id`, a real photo, LinkedIn and GitHub in `sameAs`, and consistent name, city and role across llms.txt, the About page and the profiles are what separate this entity. Use exactly "Pragnesh Kalotara" on every external profile. See [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md).

## 3. Decisions against fake or ineligible rich results

| Type | Decision | Status |
| --- | --- | --- |
| FAQPage | Kept only where the same questions and answers are visible on the page. Google stopped showing FAQ rich results on 7 May 2026, so no rich result is expected. The markup stays because it describes the visible content accurately. | IMPLEMENTED |
| Review / AggregateRating | Not used. There are no collected reviews, and self-serving reviews are not eligible anyway. | NOT APPLICABLE |
| LocalBusiness | Not used. There are no premises that customers visit. Person plus Service with `areaServed` is the accurate model. | NOT APPLICABLE |
| VideoObject | Not used. No page has a video as its main content. The cinematic hero is CSS and images, not a video file. | NOT APPLICABLE |
| JobPosting / Indexing API | Not applicable to a portfolio | NOT APPLICABLE |
| Offer prices | Each page states "from" price bands that match the visible pricing page (`src/data/landing.js` `price()`). The frontend page has `priceFrom: null` and a written note instead of a made-up number. | IMPLEMENTED |

## 4. After deploying

1. Run three URLs through the Rich Results Test (https://search.google.com/test/rich-results): `/about`, `/services/android-app-development` and `/work/tripkoz`. Expect valid Breadcrumb items. ProfilePage should be detected on `/about`. (NEEDS POST-DEPLOYMENT VERIFICATION)
2. Run the Schema Markup Validator (https://validator.schema.org/) on `/` and check that it reports no errors. (NEEDS POST-DEPLOYMENT VERIFICATION)
3. Open Search Console → Enhancements once data appears, which takes days to weeks.
