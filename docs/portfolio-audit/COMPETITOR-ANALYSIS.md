# Competitor analysis

Date: 2026-12-05. Method: each home page was fetched with curl (desktop Chrome user-agent) from this environment, and the raw HTML was parsed for title, meta description, canonical, H1, H2s, JSON-LD types, the number of words in the HTML, mentions of "Ahmedabad", the word "testimonial" and a blog link. That is **verified** below. Anything about rankings, traffic or authority is a **hypothesis** unless it says otherwise: no ranking tool or backlink index was available, and none was guessed.

The earlier analysis in [`docs/seo/COMPETITOR-ANALYSIS.md`](../seo/COMPETITOR-ANALYSIS.md) was written without access to these sites; this one replaces its observations with fetched facts.

## Verified observations (raw HTML, home page only)

| Site | Title | H1 | Location named | JSON-LD types | Words in HTML | Testimonials | Blog |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **thepragnesh.in (before)** | Freelance Developer in Ahmedabad, Gujarat \| Pragnesh Kalotara | `PRAGNESH` (letters only; aria-label held the description) | Ahmedabad ×9 | Person, WebSite, WebPage | 1,686 | none (by policy: no invented quotes) | drafts only, not published |
| **thepragnesh.in (after)** | same | "Pragnesh Kalotara Freelance full-stack, web & app developer in Ahmedabad, Gujarat" (visible) | Ahmedabad ×10 | Person (+Occupation, image), WebSite, WebPage | 1,721 | none | drafts only |
| swayamparikh.dev | Freelance Full-Stack & AI Developer for Hire \| Swayam Parikh | "Freelance full-stack, AI, mobile & e-commerce developer in Ahmedabad, India." | Ahmedabad ×3 | Person, ProfessionalService, WebSite | 885 | 0 | yes |
| sagarshah.dev | Sagar Shah — Full Stack AI Engineer (React & Node) in Ahmedabad, India | "Hi, I'm Sagar 👋 I build web products end to end." | Ahmedabad ×7 | Person, ProfilePage, FAQPage | 1,916 | 22 mentions | no link found |
| www.sujalraval.com | Sujal Raval | none | none | none | 3 (a 470-byte JavaScript shell) | 0 | no |
| www.vishalrabari.com | Vishal Rabari \| Website Developer in Ahmedabad | "Vishal Rabari" | Ahmedabad ×5 | Person, ProfilePage, Organization, WebSite | 424 | 0 | yes |
| imharsh.dev | Harsh Navadiya \| Freelance Full-Stack & AI Developer (Angular, React, Node.js) | "I build products across the entire stack." | Surat (Ahmedabad ×0) | Person, Occupation, OfferCatalog, FAQPage, Place | 948 | 0 | no |
| nareshchocha.com | Naresh Chocha — Senior Mobile Engineer (Android & Flutter) | "Naresh Chocha" | Ahmedabad ×7 | Person, ProfilePage, FAQPage, MobileApplication, SoftwareSourceCode | 2,249 | 0 | yes |
| kdpinfusion.com | Freelance Full Stack Developer India \| KDP Infusion | "Your website. Your business. Built to work better." | Ahmedabad ×1 | WebSite, WebPage, PostalAddress | 1,936 | 1 mention | yes |
| www.anilnikam.com | Anil Nikam — Flutter, SwiftUI, Firebase & AI Developer | "Good ideas. Great software." | Surat | Person, ProfilePage, Service, Offer | 685 | 0 | yes |
| meetbera.in | Meet Bera — Full Stack Developer from Ahmedabad | "MeetBera — Full Stack Developer" | Ahmedabad ×7 | Person, Organization, ContactPoint, WebSite | 591 | 0 | yes |

All nine URLs answered 200. sujalraval.com renders everything with JavaScript, so its raw HTML holds no content at all.

## What the comparison shows (verified)

1. **Only one other site puts the location and service in the H1** (swayamparikh.dev). Most H1s are a name or a slogan. thepragnesh.in now does both: a visible H1 with name, service and city, and the giant wordmark kept as artwork.
2. **Service pages: one competitor is broader, the rest are narrower.** kdpinfusion.com links from its home page to many dedicated service pages (Angular, API integration, app development and more) and a fixed-price "10-hour developer package"; swayamparikh.dev links to a few (for example `/ai-chatbot-development`). The other personal sites link mainly to project pages or nothing. thepragnesh.in has 15 service, industry and hire pages, pricing, an estimator, an FAQ page and 26 case studies, each prerendered with its own title, description, canonical and JSON-LD. Its distinct strength is **industry pages backed by its own case studies** (school, hospital, pharmacy, school-bus software); none of the nine home pages links to a page for a specific industry (the closest is an e-commerce website service page).
3. **Three competitors put FAQPage markup on the home page** (sagarshah.dev, imharsh.dev, nareshchocha.com). thepragnesh.in uses FAQPage on `/faq` and on every service page, and its home page has a visible "quick answers" section. The home page does not carry FAQPage markup, deliberately: Google limits FAQ rich results to authoritative government and health sites, so markup on more pages adds nothing visible in Google.
4. **sagarshah.dev shows client testimonials.** That is the clearest gap on thepragnesh.in. It cannot be closed by writing: it needs real, attributable quotes from clients (see PERSONAL-BRAND-STRATEGY.md).
5. **Six of nine competitors have a blog.** thepragnesh.in has three draft articles that are not published.
6. **Several use `ProfilePage`.** thepragnesh.in uses `ProfilePage` on `/about`, which is the page about the person, and `WebPage` with `about: Person` on the home page. That matches Google's guidance for profile pages.

## Hypotheses (not measured)

- Competitors with older domains and more external mentions likely outrank thepragnesh.in for "freelance developer Ahmedabad" today. In the baseline search check (SEARCH-VISIBILITY-BASELINE.md) the first results were dominated by marketplaces (Twine, Upwork, Truelancer, Arc, Clutch), not personal sites, and none of the nine appeared either.
- A personal name search ("Pragnesh Kalotara") returned no page about Pragnesh Kalotara in the search tool used. Entity signals (profiles that link to the site, consistent name and photo) are likely the fastest win, ahead of more on-site content.

## Opportunities for thepragnesh.in (actionable, no copying)

| Opportunity | Type | Who |
| --- | --- | --- |
| Real client testimonials with name, company and permission | Trust, conversion | Owner (MANUAL-ACTIONS-REQUIRED.md §5) |
| Publish the three draft articles after adding first-hand detail | Content, AI citation | Owner, then `status: 'published'` |
| Restore the five paused live project sites | Proof of work | Owner (§1) |
| A real photo on the site and on every profile, the same one | Entity | Owner |
| Profiles on Contra and Twine (they rank for the target queries) linking to the site | Discovery, entity | Owner |
| Keep the visible, specific H1 and the service/industry pages; do not create thin city pages | On-site | Done |

Lighthouse was not run against the competitors: the comparison would mix network conditions from this environment with lab scores, and the brief asks for actionable findings rather than a league table.
