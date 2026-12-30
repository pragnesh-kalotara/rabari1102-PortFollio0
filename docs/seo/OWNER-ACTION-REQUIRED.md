# What only you can do

**Updated:** 2026-12-24. This is the one current list. It replaces the version of 7 December and [MANUAL-ACTIONS-REQUIRED.md](MANUAL-ACTIONS-REQUIRED.md), which is kept as history.

These points need your knowledge, your accounts or your decision. **None of them was done for you:** no profile was edited, no message was sent, nothing was submitted to a search engine.

## 1. Soon

| # | What | Where | Until then |
| --- | --- | --- | --- |
| 1 | Nothing to do now: since 30 December 2026 the availability line has no month and no end date. If you stop taking work, set `available` to `false`; to name a month again, fill in `availableUntil` too. | `availability`, `available` and `availableUntil` in `src/data/site.js` | The line stays as it is. |
| 2 | **Terms for using your own products.** What does it cost to use TripKoz, PharmaDesk or GenzKRP? Who holds the data? What does support include? What happens when someone stops paying? | You, in writing, before the first call about one of them | The site says: "Using it is a separate agreement from having software built: ask me for its terms." It names no charge and no right. |
| 3 | **Check the TripKoz screenshot.** It shows the product's own advertising text. Can every line of it be shown to be true? If not, replace the picture. The case study does not repeat it. | `public/shots/tripkoz.webp`, then `python scripts/gen-images.py tripkoz` | The picture stays as it is. |
| 4 | **Five project sites do not open:** tripkoz.com, bazaartop.in, the President Hotel site, the Krishna Stone site and the Aapnu Kathiyawad site. Four were paused at Vercel and one was gone when they were last checked, on 7 December. They cannot be reached from where this work was done. | Bring them back, run `npm run check:demos`, then set `liveStatus: 'live'` and `liveChecked` in `src/data/projects.js` | The case studies say so and offer a walkthrough instead of a link. |
| 5 | **Which client systems may you show on a call?** Eighteen case studies offer "Request a walkthrough". | You, and the clients | Client work carries the sentence "If I cannot show this one, for example because of a client's data, I say so and show you something else I built." |

## 2. Statements to confirm

| # | Question | Where it is used |
| --- | --- | --- |
| 6 | The home page's toolbox scene shows WordPress, WooCommerce, Flutter and React Native among your tools, and /about lists React Native. The service pages say that none of them is in the portfolio, "so I do not quote for them". Keep them as tools you know, or take them out? | `universeTools` and `toolbelt` in `src/data/cinema.js`, `toolbox` in `src/data/services.js` |
| 7 | Your title at Binstellar: "Team Lead & Full-Stack Developer (NestJS / React)". Its first line still says "Serving as…", and that job ended on 30 September 2026. | `src/data/experience.js` |
| 8 | Do you work for agencies under their name, with their client knowing it? | The FAQ of `/hire/remote-developer-india` |
| 9 | Do you start with a short paid audit before you take over someone else's code? | `/faq`, `/services`, `/services/web-application-development`, `/services/custom-software-development` |
| 10 | Is TripKoz on the Play Store? The site says not yet. | `status` of `tripkoz` in `src/data/projects.js` |
| 11 | The privacy page is a legal text, and you answer for it. Read it once. It now explains the WhatsApp draft. | `src/pages/PrivacyPage.jsx` |

## 3. Your profiles

- [ ] **GitHub** showed the location "Ahemdabad" and the time zone UTC−12:00. Correct both under Settings → Public profile: **Ahmedabad, India** and **(GMT+05:30)**. Write your name as **Pragnesh Kalotara**.
- [ ] **LinkedIn:** open https://www.linkedin.com/in/pragnesh-kalotara/ while signed out. Does it open, and are the current job and the dates right? The site sends people there to check you.
- [ ] **CV** (Google Drive): same dates, titles and years as `/about`. The site counts 3.8 years from the dates of your jobs, and that figure grows by itself.
- [ ] **Everywhere:** the same name, city and role. That is what separates you from others called Pragnesh.

**Short text (about 160 characters):**
> Pragnesh Kalotara: freelance full-stack developer in Ahmedabad. I build web apps, Android apps and business software, from the first call to launch. thepragnesh.in

**Longer text (about 60 words):**
> I'm Pragnesh Kalotara, a full-stack developer in Ahmedabad, India. As a freelancer I design and build complete products on my own: school bus tracking (TripKoz), pharmacy billing (PharmaDesk), school management (Vidyalay) and hospital software. I work in Node.js, NestJS, React and Kotlin, and I quote a fixed scope in writing. Portfolio: https://www.thepragnesh.in

Upwork, Contra, Clutch or a directory: only if you will answer the messages there. See [DIRECTORY-SUBMISSION-PLAN.md](DIRECTORY-SUBMISSION-PLAN.md).

## 4. Your clients' consent

- [ ] Ask each client before you use their **words, their data or their logo**. The site names 16 client projects and shows real screenshots of eight: TripKoz, Vidyalay, Aarav Hospital, GenzKRP, Allmarc, President Hotel, Aapnu Kathiyawad and Vadwala Dham. Make sure that no real person's data can be read in them.
- [ ] A quote goes into `testimonials` in `src/data/site.js` exactly as the client wrote it, with their name and their permission. The section then appears by itself. Never write one yourself, and don't add rating markup: the build refuses it.
- [ ] You may ask for a "Website by Pragnesh Kalotara" line on a client's site. It is their choice.

## 5. Google Search Console

Set it up first if you have not: [GOOGLE-SEARCH-CONSOLE-SETUP.md](GOOGLE-SEARCH-CONSOLE-SETUP.md). Then, once a month:

1. **Performance → Search results.** Country: India. Look at mobile and desktop separately. Compare the last 28 complete days with the 28 before.
2. Read the **Queries** and **Pages** tabs together: click a page first, then see which searches it was shown for.
3. To look at one kind of search, use Query → Custom (regex) and paste one of these lines. In this order: your name, local hiring, technology, industry work.

   ```text
   (?i)(pragnesh|kalotara|thepragnesh)
   (?i)(ahmedabad|amdavad|gujarat|gandhinagar)
   (?i)(node[ .-]?js|nest[ .-]?js|react|full[ -]?stack|mern)
   (?i)(school bus|fleet tracking|clinic|appointment|pharmacy|medical store)
   ```

4. For searches by people who don't know you yet, use your name's filter with "Doesn't match regex", or export the list and sort it yourself. The other groups overlap, so **never add their numbers up**.
5. If your account shows a report on generative AI features, look at it too.
6. Judge the new titles only after 28 complete days: [TITLE-TEST-VARIANTS.md](TITLE-TEST-VARIANTS.md) has the previous text of every page beside the new one.

**Keep three lists of your own:** enquiries received, qualified calls, proposals sent. None of them can be read from the website or from Google. An opened WhatsApp draft is not an enquiry.

## 6. After the next deployment

- [ ] The checks in [POST-DEPLOYMENT-CHECKLIST.md](POST-DEPLOYMENT-CHECKLIST.md): about 15 minutes, once.
- [ ] Send yourself **one** real test message through the form. All testing here used made-up details and never opened a real chat.

## 7. Decisions that can wait

| Decision | What to know |
| --- | --- |
| **Security policy** | The browser rules are proposed and block nothing. Enforce them after you have looked at them: [CSP-PROPOSAL.md](CSP-PROPOSAL.md), stages 2 and 3. |
| **Size of the large headings** | On a laptop, the heading of 14 of the 22 service pages fills the first screen and the red button starts below it. It was like that before, and "Start a project" at the top right is on the first screen of every page. Phones show the red button on every service page. Smaller headings would bring it up on laptops too, and would change the look. |
| **Counting visitors** | Off, and the privacy page says so. If you want it, change the privacy page first: [CONVERSION-TRACKING-REPORT.md](CONVERSION-TRACKING-REPORT.md). |
| **The form by email** | Optional: `VITE_WEB3FORMS_KEY` as a build variable in Coolify. See "Contact form" in the main [README](../../README.md). |
| **React Router 7** | `npm audit` reports known weaknesses in version 6. This site does not use the parts they are in, so the risk is low. The fix is a major version and deserves its own change: [SECURITY-TEST-REPORT.md](SECURITY-TEST-REPORT.md). |
| **AI training crawlers** | Allowed today. The lines that would refuse them are in `public/robots.txt`, switched off: [AI-CRAWLER-AUDIT.md](AI-CRAWLER-AUDIT.md). |
| **Articles** | Three drafts wait in `src/data/posts.js`. Publish one only after adding something that only you could write: [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md). |

## 8. Google Business Profile: are you eligible?

Google requires in-person contact with customers during stated hours: either customers visit you, or you visit them. A business that operates only online is not eligible.

- **If you meet clients in person in Ahmedabad** (at their premises): you can create a *service-area business* profile, hide your home address, and set Ahmedabad as the service area. Then add one sentence about it to `/hire/freelance-developer-ahmedabad`.
- **If you work only remotely:** don't create one. A virtual office or an invented address breaks the rules and risks suspension.

## 9. Proof you could add

| Gap | What would count | What it unlocks |
| --- | --- | --- |
| Working project sites | Point 4 above | Live links on the case studies and service pages |
| Recordings | A short screen recording of a product, approved by the client: put the file in `public/walkthroughs/` and set `walkthrough` in `src/data/projects.js` | A video on the case study |
| Client quotes | A quote with name and permission | A section on the home page |
| iPhone | A released app or a public TestFlight link | An iPhone section that is no longer "in progress" |
| Flutter, WordPress, Shopify, Spring Boot | One real project each | Until then the unit tests keep these claims off the service pages |
| Automation with n8n | The demo below | A real example on the AI page |

### A demo for n8n, if you want to offer automation

- **Goal:** one honest example that a small business would recognise.
- **Workflow:** a website enquiry comes in through a webhook. n8n checks it, adds a row to Google Sheets or a CRM, sends a confirmation from a template and alerts you.
- **Must show:** retries, an error branch, secrets kept in n8n's credentials and not in the workflow file, and a log.
- **Result:** the exported workflow (without credentials) in a public repository, a 60–90 second recording and a short write-up. Add it to `experiments`, labelled as a personal demo, never as client work.

## 10. Reaching people (by hand, nothing paid or exchanged)

1. Answer real questions in communities you already use, and link only when it helps.
2. Give a talk or write about something you built, such as PharmaDesk's expiry alerts, and link to the case study.

Not to be done: buying or exchanging links, mass directory entries, invented reviews, or profiles in someone else's name.
