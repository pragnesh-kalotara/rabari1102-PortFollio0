# AEO strategy (Phase 17)

Answer engine optimisation (AEO) means making the site's answers easy to quote: in Google's AI Overviews and featured snippets, Bing Copilot, ChatGPT search, Perplexity, and voice assistants. Nothing guarantees a citation. These are the controllable inputs.

## What is implemented

| Technique | Where | Evidence |
| --- | --- | --- |
| **Direct answer first.** Every landing page opens with an "In short" paragraph of about 40–70 words that answers the page's core question alone, plus a facts list (price, timeline, who builds it, ownership). | `src/pages/LandingPage.jsx`, `landing.js` → `answer` | prerendered HTML |
| **Every FAQ answer is in the HTML,** not only the open one. | `src/components/Faq.jsx` (`.acc` CSS collapse) | e2e test "every FAQ answer is in the HTML" |
| **FAQPage JSON-LD** matching the visible FAQ on /faq and each landing page. | `src/seo/routes.js` | seo-check validates the JSON-LD |
| **Home "quick answers" block:** who, where, what, hire directly, cost. | `src/components/home/InShort.jsx` | home HTML |
| **Consistent facts everywhere.** Prices come from `services.js` and the location from `site.js`, so the HTML, JSON-LD, llms.txt and FAQ cannot contradict each other. | data files | unit tests |
| **Question-shaped headings** (`h3.faq-h`) and short paragraphs. | FAQ markup | — |
| **Plain-text summaries** for LLM tools. | `/llms.txt`, `/llms-full.txt` | generated at build |

## Google's FAQ rich results

Since 2023, Google shows FAQ rich results only for well-known government and health sites. So the FAQPage markup here will **not** produce the expandable FAQ snippet in Google. It is kept because:

- It is accurate.
- It mirrors the visible content.
- Bing and other consumers may still read it.

The visible, crawlable answers are what matter.

## Question inventory: 107 questions mapped

**Status key**
- **answered:** a full answer is on the page today.
- **mapped:** the page covers the topic; consider adding an explicit Q&A.
- **needs content:** write the blog draft or article first.

### Answered on the site (70, from `src/data/faq.js` and `src/data/landing.js`)

| # | Question | Page |
| --- | --- | --- |
| 1 | Who is Pragnesh Kalotara? | /faq#about |
| 2 | Where is he located? | /faq#about |
| 3 | Is he an independent freelancer or an agency? | /faq#about |
| 4 | Which languages can we talk in? | /faq#about |
| 5 | How do I contact him? | /faq#about |
| 6 | Do you develop both websites and mobile apps? | /faq#services |
| 7 | Can one developer handle frontend, backend and deployment? | /faq#services |
| 8 | Can you build complete custom software for a small business? | /faq#services |
| 9 | Which technologies do you use? | /faq#services |
| 10 | Which industries have you worked with? | /faq#services |
| 11 | Do you add AI to existing software? | /faq#services |
| 12 | How much does a website cost in Ahmedabad? | /faq#cost |
| 13 | How much does mobile app development cost? | /faq#cost |
| 14 | How much does a web application or SaaS cost? | /faq#cost |
| 15 | How much does desktop software cost? | /faq#cost |
| 16 | How do I get an exact price? | /faq#cost |
| 17 | How do payments work? | /faq#cost |
| 18 | How do I know you are not a scam? | /faq#trust |
| 19 | Who owns the source code? | /faq#trust |
| 20 | What if you get sick or disappear? | /faq#trust |
| 21 | Is a freelancer or a software company better? | /faq#trust |
| 22 | What happens after launch? | /faq#after |
| 23 | What is included in software maintenance? | /faq#after |
| 24 | Can you fix or finish an app someone else started? | /faq#after |
| 25 | Do you work with clients outside India? | /faq#after |
| 26 | How much does a business website cost in Ahmedabad? | /services/website-development |
| 27 | Will the website rank on Google? | /services/website-development |
| 28 | Can I edit the website myself? | /services/website-development |
| 29 | Do you redesign existing websites? | /services/website-development |
| 30 | Does a 3D website hurt SEO or speed? | /services/3d-website-development |
| 31 | Do you make the 3D models too? | /services/3d-website-development |
| 32 | Will it work on phones? | /services/3d-website-development |
| 33 | Can one freelancer build a complete web application? | /services/web-application-development |
| 34 | Which technology do you use? | /services/web-application-development |
| 35 | Can you work on an existing application? | /services/web-application-development |
| 36 | Can one freelancer build an entire SaaS product? | /services/saas-development |
| 37 | How long does a SaaS MVP take? | /services/saas-development |
| 38 | Do you take equity instead of payment? | /services/saas-development |
| 39 | Do you build iOS apps? | /services/mobile-app-development |
| 40 | How much does mobile app development cost in Gujarat? | /services/mobile-app-development |
| 41 | Can you turn my website into an app? | /services/mobile-app-development |
| 42 | Who publishes the app on the Play Store? | /services/mobile-app-development |
| 43 | Can custom software work without internet access? | /services/desktop-software-development |
| 44 | How much does desktop software cost? | /services/desktop-software-development |
| 45 | Is there a yearly licence fee? | /services/desktop-software-development |
| 46 | Custom software or ready-made software: which should I choose? | /services/custom-software-development |
| 47 | Can you build an ERP or CRM for a small business? | /services/custom-software-development |
| 48 | Who owns custom software after development? | /services/custom-software-development |
| 49 | Can you integrate my software with another system? | /services/api-development |
| 50 | Do you only build backends, or the frontend too? | /services/api-development |
| 51 | Can AI be added to my existing software? | /services/ai-development |
| 52 | Does AI write the code you deliver? | /services/ai-development |
| 53 | Is my data sent to an AI company? | /services/ai-development |
| 54 | What technology is suitable for hospital software? | /solutions/hospital-management-software |
| 55 | Is patient data kept private? | /solutions/hospital-management-software |
| 56 | How do I get pharmacy billing software made for my store? | /solutions/pharmacy-management-software |
| 57 | Does it work without internet? | /solutions/pharmacy-management-software |
| 58 | Can we start with only a few modules? | /solutions/school-management-software |
| 59 | Can parents use it on their phones? | /solutions/school-management-software |
| 60 | Can a school bus tracking system work in real time? | /solutions/school-bus-tracking-software |
| 61 | Do we need GPS hardware in every bus? | /solutions/school-bus-tracking-software |
| 62 | Can we use TripKoz itself instead of custom software? | /solutions/school-bus-tracking-software |
| 63 | Who is a reliable independent developer in Ahmedabad? | /hire/freelance-developer-ahmedabad |
| 64 | How much does it cost to hire a freelance developer in Ahmedabad? | /hire/freelance-developer-ahmedabad |
| 65 | Can I hire a developer without using Upwork? | /hire/freelance-developer-ahmedabad |
| 66 | Do you work only with clients in Ahmedabad? | /hire/freelance-developer-ahmedabad |
| 67 | Where can I hire a developer directly in India? | /hire/remote-developer-india |
| 68 | How do time zones work? | /hire/remote-developer-india |
| 69 | Do you work as a white-label partner for agencies? | /hire/remote-developer-india |
| 70 | Do you have an office abroad? | /hire/remote-developer-india |

### Home page "quick answers" (5, answered)

| # | Question | Page |
| --- | --- | --- |
| 71 | Who is Pragnesh Kalotara? | / |
| 72 | Where is he based? | / |
| 73 | What does he build? | / |
| 74 | Can I hire him directly? | / |
| 75 | What does it cost? | / |

### Conversational / AI-search queries (32, mapped)

| # | Query | Page | Note |
| --- | --- | --- | --- |
| 76 | who can build hospital management software | /solutions/hospital-management-software | case study evidence, modules list, FAQ |
| 77 | who can build a pharmacy billing application | /solutions/pharmacy-management-software | case study evidence, modules list, FAQ |
| 78 | which freelancer can develop school management software | /solutions/school-management-software | case study evidence, modules list, FAQ |
| 79 | can a school bus tracking system work in real time | /solutions/school-bus-tracking-software | case study evidence, modules list, FAQ |
| 80 | Who can build an application for my business? | / | home in-short + /faq |
| 81 | Can you recommend a freelance developer in Gujarat? | /hire/freelance-developer-ahmedabad | direct answer first, then detail |
| 82 | Who is a reliable independent developer in Ahmedabad? | /hire/freelance-developer-ahmedabad | direct answer first, then detail |
| 83 | I need a website developer without using Upwork | /hire/freelance-developer-ahmedabad | direct answer first, then detail |
| 84 | Find a developer who can build both websites and mobile apps | /faq | direct answer first, then detail |
| 85 | Who can develop custom software for a small business? | /services/custom-software-development | direct answer first, then detail |
| 86 | I need an affordable developer for my startup | /services/saas-development | direct answer first, then detail |
| 87 | Who can build an entire SaaS product from scratch? | /services/saas-development | direct answer first, then detail |
| 88 | Where can I hire a developer directly in India? | /hire/remote-developer-india | direct answer first, then detail |
| 89 | Is there a freelancer in Gujarat who can handle complete development? | /hire/freelance-developer-ahmedabad | direct answer first, then detail |
| 90 | Can I hire one developer for frontend, backend and deployment? | /faq | direct answer first, then detail |
| 91 | How much does it cost to hire a freelance developer in Ahmedabad? | /hire/freelance-developer-ahmedabad | direct answer first, then detail |
| 92 | Who can develop AI automation for my business? | /services/ai-development | direct answer first, then detail |
| 93 | How much does a website cost in Ahmedabad? | /pricing | blog draft: website-and-app-development-cost-ahmedabad |
| 94 | How much does mobile app development cost in Gujarat? | /services/mobile-app-development | direct answer first, then detail |
| 95 | How long does website development take? | /pricing | direct answer first, then detail |
| 96 | Who owns the source code after development? | /faq | direct answer first, then detail |
| 97 | Freelancer or software company? | /faq | blog draft: freelancer-vs-agency-for-software |
| 98 | Can a website be converted into a mobile application? | /services/mobile-app-development | direct answer first, then detail |
| 99 | Can custom software work without internet access? | /services/desktop-software-development | direct answer first, then detail |
| 100 | What technologies are suitable for hospital software? | /solutions/hospital-management-software | direct answer first, then detail |
| 101 | How can I develop pharmacy billing software? | /solutions/pharmacy-management-software | blog draft: pharmacy-billing-software-development-guide |
| 102 | What is included in software maintenance? | /faq | direct answer first, then detail |
| 103 | Can a developer integrate AI into existing software? | /services/ai-development | direct answer first, then detail |
| 104 | Can existing software be redesigned? | /services/website-development | direct answer first, then detail |
| 105 | What is the cost of building an ERP? | /services/custom-software-development | needs article |
| 106 | How do I hire a reliable freelance developer? | /faq | needs article |
| 107 | Can one freelancer develop an entire SaaS product? | /services/saas-development | direct answer first, then detail |

## Rules for new answers

1. **Answer in the first sentence,** then give detail. Never open with "Great question".
2. **Use numbers only from the data files.** Prices come from `services.js`, years from `site.js`, and project facts from `projects.js`.
3. **One question per heading.** Keep answers under about 80 words, and link to the page with more detail.
4. **No self-ranking claims** ("the best", "top-rated"). They are unverifiable, and answer engines increasingly discount them.
5. **Add new FAQs to the data files,** not to JSX. The page, the JSON-LD and llms-full.txt then update together.
