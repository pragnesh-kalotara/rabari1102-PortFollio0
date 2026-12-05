# Personal brand strategy (Phases 5, 21)

**Goal:** make "Pragnesh Kalotara" an unambiguous entity that search engines and AI systems connect to thepragnesh.in, to Ahmedabad and to full-stack development.

**Starting point:** a web search for the name on 2026-12-04 returned **no** pages about him; the results were about other people named Pragnesh. So the work is mostly off-site and needs the owner (MANUAL-ACTIONS).

## Canonical facts (use these exact words)

Every fact below comes from `src/data/site.js` and `src/data/projects.js`.

| Field | Value |
| --- | --- |
| Name | Pragnesh Kalotara |
| Headline | Freelance full-stack developer in Ahmedabad, Gujarat · Web, mobile, SaaS, desktop & AI automation |
| Location | Ahmedabad, Gujarat, India (IST) |
| Experience | 3.8 years in production, team lead since 2025 |
| Proof | 26 projects on the site: 16 built solo for clients, 3 of his own products and experiments, 7 built inside product companies (updated 2026-12-05, see `docs/portfolio-audit/PROJECT-PORTFOLIO-AUDIT.md`) |
| Languages | English, Hindi, Gujarati |
| Website | https://www.thepragnesh.in |
| Contact | +91 74360 61528 · pkb110201@gmail.com |

**Update this table and `site.js` together.** "3.8 years" will go stale; consider stating the start year instead.

## Bios

**One line (X, GitHub, directory taglines):**
> Freelance full-stack developer in Ahmedabad, Gujarat. I build websites, apps, SaaS and business software. thepragnesh.in

**Short (about 50 words: Twine, Contra, Upwork overview):**
> I'm Pragnesh Kalotara, an independent full-stack developer in Ahmedabad, Gujarat. I build business websites, web apps and SaaS, Android apps, Windows desktop software, APIs and AI automation. I've built software for 16 clients, including school bus tracking, school management, pharmacy billing and hospital software. Fixed quotes, milestone payments, and the code is yours. thepragnesh.in

**LinkedIn headline (≤220 characters):**
> Freelance Full-Stack Developer in Ahmedabad, Gujarat | Websites, Web & Mobile Apps, SaaS, Desktop Software & AI Automation | Node.js · NestJS · React · Next.js · Kotlin | thepragnesh.in

**LinkedIn About:**
> I'm an independent full-stack developer based in Ahmedabad, Gujarat. Businesses and founders hire me directly, without an agency in between, to build:
> • business websites and interactive 3D sites
> • web applications, dashboards and SaaS products
> • Android apps (and cross-platform with React Native)
> • Windows desktop software such as billing and POS
> • backends, APIs, integrations and AI automation
>
> Recent client work, built alone: TripKoz (school bus tracking, web + Android), Vidyalay (school management), PharmaDesk (pharmacy billing) and Aarav Hospital (hospital management). In teams, I've worked as engineer and team lead on enterprise SaaS, IoT telemetry and AI video analytics.
>
> How I work: a free 30-minute call, a fixed written quote, payment in three milestones, and the code in your GitHub from day one.
>
> Prices, case studies and FAQs: https://www.thepragnesh.in

**GitHub profile README (`rabari1102/rabari1102`):**
```md
### Pragnesh Kalotara: freelance full-stack developer in Ahmedabad, Gujarat
I build websites, web & mobile apps, SaaS, desktop software and AI automation for businesses in India and abroad.

- 🌐 Portfolio, prices & case studies: https://www.thepragnesh.in
- 💼 Hire me directly: https://www.thepragnesh.in/contact
- 🛠 Node.js · NestJS · React · Next.js · Kotlin · Electron · PostgreSQL
```

## Consistency checklist

- [ ] The same profile photo everywhere, and on the site. `profile.photo` is empty; adding it also lets the Person JSON-LD have `image`.
- [ ] The same name spelling: "Pragnesh Kalotara" (not "Pragnesh K", not the GitHub handle).
- [ ] The website link in every profile.
- [ ] Add every new profile URL to `sameAs` in `src/seo/routes.js` (Person node) and to `profile` in `site.js`.
- [ ] LinkedIn custom URL: consider `/in/pragnesh-kalotara` if it is available. It is cleaner than the current ID-suffixed URL. Update `sameAs` if it changes.

## Do not

- Buy followers or reviews, or claim awards or certifications that do not exist.
- Present team projects as solo work. The site already separates them; keep that on profiles too.
- Copy the same long text to dozens of low-quality directories (see BACKLINK-STRATEGY).
