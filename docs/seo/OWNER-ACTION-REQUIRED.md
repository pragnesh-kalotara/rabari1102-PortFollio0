# Owner action required (2026-12-07)

Only you can do these: they need your knowledge, your accounts or your decision. **Nothing here was done for you.** No profile was edited, nothing was published, nothing was submitted, DNS was not touched. The earlier list, [MANUAL-ACTIONS-REQUIRED.md](MANUAL-ACTIONS-REQUIRED.md), still applies. This file adds what came out of this round, ordered by impact.

## 1. Confirm facts before you deploy

| # | Question | Where it is used | File to edit | Status |
| --- | --- | --- | --- | --- |
| 1 | Your job title at Pelicans Technologies | About page, llms.txt, Person `worksFor` | `src/data/experience.js` | IMPLEMENTED: "Team Lead & Senior Full-Stack Developer" (confirmed 2026-12-07) |
| 2 | Your Binstellar title ("Team Lead & Full-Stack Developer (NestJS / React)") | About page | `src/data/experience.js` | NEEDS OWNER INPUT |
| 3 | Does the new LinkedIn URL open your profile when signed out? | Person `sameAs`, footer, About | `src/data/site.js` | NEEDS OWNER INPUT |
| 4 | Is TripKoz on the Play Store? | Android and mobile pages, TripKoz case study | `src/data/projects.js` | IMPLEMENTED: not yet, release being prepared (confirmed 2026-12-07); the pages now say so. NEEDS OWNER INPUT: send the link once it is public |
| 5 | Are BazaarTop and Velocity client work? | Project labels, /work, the AI, SaaS, API and remote-hire pages, llms.txt | `src/data/projects.js`, `src/data/landing.js` | IMPLEMENTED: your own products, not client work (confirmed 2026-12-07). Client count is now 16, own work 3. |
| 6 | Who made the Aurra Green 3D assets? | Aurra Green case study, 3D page | `src/data/projects.js`, `src/data/landing.js` | IMPLEMENTED: you did (confirmed 2026-12-07). The 3D page now offers modelling as part of a website; no tool is named. Tell me if it was Blender and it can be said. |
| 7 | The estimator's "Android + iOS" add-on: keep it, given iOS is still in progress? | `/pricing` estimator | `src/components/Estimator.jsx` | NEEDS OWNER INPUT |
| 8 | React Native is still in the skills universe on the home page, but no project uses it. Keep it as a skill you know, or remove it? | Home "universe" scene | `src/data/cinema.js` | NEEDS OWNER INPUT |
| 9 | Availability ends **2026-12-31** and the note disappears by itself after that date. Extend it if you are still taking work. | Hero, contact, llms.txt | `availableUntil` in `src/data/site.js` | NEEDS OWNER INPUT |
| 10 | Does your résumé (Google Drive) match the site's dates, titles and years? Earlier review found differences. The site counts 3.8 years from the employment records. | Résumé link | the Drive file | NEEDS OWNER INPUT |

## 2. Configuration (Vercel → Project → Settings → Environment Variables)

| Variable | What it does | Status |
| --- | --- | --- |
| `VITE_WEB3FORMS_KEY` | Lets the contact form send email. Without it, the form hands off to WhatsApp or email. | NEEDS OWNER INPUT |
| `VITE_VERCEL_ANALYTICS=1` | Turns on Vercel Web Analytics and the custom events. The privacy page text changes to match. Enable Web Analytics in the Vercel dashboard first. No measurement ID is invented or needed. | NEEDS OWNER INPUT |

No email, phone number, name or message text is ever sent to analytics. A unit test checks this.

## 3. Search engines and verification (on deploy day)

See [POST-DEPLOYMENT-CHECKLIST.md](POST-DEPLOYMENT-CHECKLIST.md): Search Console (Domain property, verified by a DNS TXT record you add yourself), Bing Webmaster Tools (import from Search Console), resubmitting the sitemap, and IndexNow.

## 4. Google Business Profile: are you eligible?

Google requires in-person contact with customers during stated hours: either customers visit you, or you visit them. A business that operates only online is not eligible.

- **If you meet clients in person in Ahmedabad** (at their premises): you can create a *service-area business* profile, hide your home address, and set Ahmedabad as the service area. Then add one sentence about it to `/hire/freelance-developer-ahmedabad`.
- **If you work only remotely:** don't create one. A virtual office or a fake address breaks the guidelines and risks suspension.

Status: NEEDS OWNER INPUT. No profile was created.

## 5. Profiles: checklist and bios (ready to paste; nothing was posted)

Use exactly the same name, city and role everywhere. That consistency is what separates you from the other people named Pragnesh in search results.

| Profile | Action | Link to |
| --- | --- | --- |
| LinkedIn | Headline and About from the bios below. Website field: `https://www.thepragnesh.in`. Add the TripKoz, PharmaDesk and Vidyalay case studies under Featured. | www |
| GitHub (pragnesh-kalotara) | Profile README with the short bio and the site link. Pin repositories you are allowed to show. | www |
| Upwork / Contra / Twine (optional) | Only if you will answer leads there. An empty profile does more harm than good. | www |
| Clutch / GoodFirms | Only once you have at least two clients willing to give a verified review. Don't write reviews yourself. | www |

**Short bio (≈160 characters):**
> Pragnesh Kalotara: freelance full-stack developer in Ahmedabad. I build web apps, SaaS, Android apps and desktop billing software end to end. thepragnesh.in

**Medium bio (≈60 words):**
> I'm Pragnesh Kalotara, a full-stack developer in Ahmedabad, India. As a freelancer I design and build complete products on my own: school bus tracking (TripKoz), pharmacy billing (PharmaDesk), school management (Vidyalay) and hospital software. I work in Node.js, NestJS, React and Kotlin, and I quote fixed scopes. Portfolio and prices: https://www.thepragnesh.in

**Long bio (About page / LinkedIn About):** use the first two paragraphs of `/about`, so the wording matches the site exactly.

## 6. Evidence you could add (this unlocks pages that were deliberately not created)

| Gap | What would count as evidence | Unlocks |
| --- | --- | --- |
| Restored demos | Resume the paused Vercel projects, run `npm run check:demos`, then set `liveStatus: 'live'` | Live links on every service page |
| Client testimonials | A quote with the client's name and permission, plus a link to their site or their LinkedIn | A testimonial block. Review markup stays off (self-serving). |
| iOS | A shipped app or a public TestFlight link | An iOS section that is no longer "in progress" |
| n8n | The demo below | An n8n section with a real example |
| Spring Boot, Flutter, WordPress, Shopify, Blender | One real project each | A page each. Until then, the unit test keeps these claims off the site. |

### n8n demo brief (if you want to offer automation)

- **Goal:** one honest, reproducible example that a small business would recognise.
- **Workflow:** a website enquiry comes in through a webhook. n8n validates it, creates a row in Google Sheets or a CRM record, sends a WhatsApp or email confirmation through a template, and posts a Slack or Telegram alert to you. If the enquiry is a pricing question, it attaches the matching price band from your pricing page.
- **Must show:** retries, an error branch, secrets kept in n8n credentials (not in the workflow JSON), and a log.
- **Deliverables:** the exported workflow JSON (without credentials) in a public GitHub repo, a 60–90 second screen recording, and a short write-up. Add it as an `experiments` entry labelled "personal demo". Don't present it as client work.
- **Time:** about one day.

## 7. Outreach (manual, no paid or exchanged links)

1. Ask past clients whether their site can carry a "Website by Pragnesh Kalotara" credit linking to the matching case study. It's their choice, so ask; don't insist.
2. Answer genuine questions in communities you already use, such as the Three.js forum or Kotlin Slack, and link only when it helps.
3. Give a talk or write a post about something you actually built (for example PharmaDesk's expiry alerts), and link to the case study.

Not to be done: buying links, link exchanges, directory spam, fake reviews, or profiles in someone else's name.
