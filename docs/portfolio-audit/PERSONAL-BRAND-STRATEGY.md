# Personal brand strategy

Date: 2026-12-05. The full plan (canonical facts, bios for each platform, consistency checklist) is in [`docs/seo/PERSONAL-BRAND-STRATEGY.md`](../seo/PERSONAL-BRAND-STRATEGY.md). **It was corrected in this audit**: its "Proof" line and the short bio said "16 shipped products" and listed BazaarTop as client work. They now match the data. Use that file for anything you paste into a profile.

## Canonical facts (from `src/data/site.js` and `src/data/projects.js`)

| Field | Value |
| --- | --- |
| Name | Pragnesh Kalotara |
| Role | Freelance full-stack, web & app developer; team lead in product companies since 2025 |
| Location | Ahmedabad, Gujarat, India |
| Website | https://www.thepragnesh.in (www is the canonical host) |
| Proof | 26 projects: 16 built solo for clients, 3 of his own products and experiments, 7 built inside product companies |

Say "16 client projects", never "26 client projects" or "26 shipped products". Several client projects have no confirmed release status ([PROJECT-PORTFOLIO-AUDIT.md](PROJECT-PORTFOLIO-AUDIT.md), "Figures to confirm"), so "shipped" should be used only for those you confirm.

## Entity statement (use it unchanged)

> **Pragnesh Kalotara** is an independent full-stack software developer in **Ahmedabad, Gujarat, India**. He builds websites, web applications and SaaS, Android apps, Windows desktop software, backends and AI automation for clients in India and abroad. Website: https://www.thepragnesh.in

## What the audit found

1. **Name search finds nothing about him** (SEARCH-VISIBILITY-BASELINE.md). The site is the only strong source, so corroboration from other sites matters more than more on-site text.
2. **No testimonials.** The strongest competitor proof (sagarshah.dev) is client quotes. They cannot be written for him; they have to be asked for.
3. **The five public project sites are down**, which removes the easiest third-party proof. Restoring them is the quickest win.
4. **The photo.** The site uses the stylised cut-out figure. Use one consistent, recognisable photo across LinkedIn, GitHub and every profile, and keep it the same as `profile.photo` if you add one to `src/data/site.js` (then `Person.image` uses it).

## Actions for the owner, in order

| # | Action | Time |
| --- | --- | --- |
| 1 | LinkedIn: headline and About from the corrected bios; website field `https://www.thepragnesh.in`; feature 2–3 case studies | 30 min |
| 2 | GitHub profile README with the entity statement and a link | 20 min |
| 3 | Ask 3–5 clients for a two-sentence testimonial with name, role and permission to publish; add them to the site (no invented quotes) | over 2–3 weeks |
| 4 | Restore the paused project sites (MANUAL-ACTIONS-REQUIRED.md §2) | depends on hosting |
| 5 | Profiles on Contra and Twine (they rank for the target queries; see the competitor and baseline reports), each linking to the site | 1–2 h |
| 6 | Publish the three draft articles after adding first-hand detail | per article |

Nothing was posted, no account was created and no profile was changed in this audit.
