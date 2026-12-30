# Pragnesh Kalotara · Freelance portfolio

thepragnesh.in: web, mobile, desktop and backend software from one senior engineer.

React 18 + Vite + React Router + Framer Motion. Every page is prerendered to real HTML at build time, so it is fast, readable without JavaScript and has its own metadata. Runs as a container on a Hostinger VPS, deployed by Coolify.

```bash
npm install
npm run dev        # develop at localhost:5173
npm run build      # sitemap + llms.txt → build → prerender every page + 404 → SEO and security policy checks (fails on errors)
npm run preview    # serve dist/ the way production does (clean URLs, real 404) at localhost:4173
npm test           # unit tests
npm run test:e2e   # browser tests (run `npm run build` first)
npm run check:seo  # re-run the SEO check on dist/
npm run share      # draw the share cards again, after changing their words in src/seo/share.js
npm run csp:update # after editing an inline script in index.html
npm run check:crawl -- https://www.thepragnesh.in   # after a deploy: open every page of the live site and check it
npm run indexnow   # list URLs changed since the last IndexNow submission (add -- --send after a deploy)
```

## Pages

| URL | File |
| --- | --- |
| `/` | `src/pages/Home.jsx` |
| `/work` | `src/pages/WorkPage.jsx` |
| `/work/<id>` | `src/pages/ProjectPage.jsx` |
| `/services` | `src/pages/ServicesPage.jsx` |
| `/technologies` | `src/pages/TechnologiesPage.jsx` (data: `src/data/technologies.js`) |
| `/about` | `src/pages/AboutPage.jsx` |
| `/contact` | `src/pages/ContactPage.jsx` |
| `/services/<slug>`, `/solutions/<slug>`, `/hire/<slug>` | `src/pages/LandingPage.jsx` (data: `src/data/landing.js`) |
| `/solutions` | `src/pages/SolutionsPage.jsx` |
| `/faq` | `src/pages/FaqPage.jsx` (data: `src/data/faq.js`) |
| `/privacy` | `src/pages/PrivacyPage.jsx` |
| `/blog`, `/blog/<slug>` | `src/pages/BlogPages.jsx` (data: `src/data/posts.js`; built only once an article is published) |

The site shows no prices. The old `/pricing` address leads to `/services`.

To add a page: add the route in `src/App.jsx` and its title and description in `src/seo/routes.js`. The sitemap, the prerender step and the `<head>` all follow from that one file. Then add the page to the quick search (`src/data/search-index.js`) and to `PAGES` in `src/lib/track.js`: `npm test` fails until both know it.

## Where to change things

All content lives in `src/data`, so you rarely need to touch a component.

| File | What it holds |
| --- | --- |
| `src/data/site.js` | Name, contact details, links, hero headline, credibility figures, biography, the "Verify me" checklist, testimonials |
| `src/data/projects.js` | Every project: its description, what is finished and what is not (`status`), whether its site is up (`liveStatus`), public code (`links`), and which four are featured on the home page |
| `src/data/services.js` | Services and how long they take, process, payment split, FAQ |
| `src/data/technologies.js` | The technologies page. Which project used what is read from `stack` in `projects.js` and `technologies` in `experience.js`; this file gives each tool its group. `npm test` fails when a project names a tool that is missing here |
| `src/data/experience.js` | Job history |
| `src/data/landing.js` | The service, industry and hiring pages (keep `src/data/landing-links.js` in step; a unit test checks it) |
| `src/data/faq.js` | The FAQ page |
| `src/data/posts.js` | Articles. Every article starts as `status: 'draft'` and is not built; preview with `SHOW_DRAFTS=1 npm run dev`, publish by setting `status: 'published'` and a date, then set `blogLive = true` in `landing-links.js` and add the new pages to the quick search and to `track.js`, as above |
| `src/data/search-index.js` | The quick search (Ctrl / ⌘ K): the words people type for each page. How they are matched is in `src/lib/search.js` |
| `src/seo/share.js` | Share cards: which page has its own picture, and the words on it. Run `npm run share` after a change and commit `public/share` |
| `src/seo/routes.js` | Page titles, descriptions, `updated` dates (sitemap lastmod) and structured data |

One fact is written in one place. Release status, availability, project facts and the sentence about working offline are each kept once in these files, and every page, the structured data and the llms files read them from there. `tests/unit/proof.test.mjs` fails when a text somewhere says something different.

## Four things that make the site more trustworthy (only you can add them)

Nothing on the site is invented, so these stay hidden until you fill them in:

1. **Your photo:** put a file in `public/` and set `profile.photo` in `src/data/site.js`.
2. **Real screenshots:** put a 1280 × 800 WebP in `public/shots/`, add `image: '/shots/tripkoz.webp'` to the project, then run `python scripts/gen-images.py` to make the smaller copies the pages offer through `srcset`. If you replace a picture that is there already, name it: `python scripts/gen-images.py tripkoz`. Only a real screenshot loses the "Interface preview" label; the list is in `tests/unit/proof.test.mjs`.
3. **Live links:** add `liveUrl: 'https://…'`, `liveStatus: 'live'` and `liveChecked: 'YYYY-MM-DD'` to a project. Only a `'live'` link is shown (Live badge, demo button, project schema, llms.txt). When a deployment is paused or taken down, set `liveStatus` to `'paused'` or `'offline'` and every one of those disappears together; set it back to `'live'` when it is up again.
4. **Client quotes:** add real ones to `testimonials` in `src/data/site.js`.

## Domain

The production address is `SITE_URL` in `src/data/site.js` (`https://www.thepragnesh.in`; the host redirects the bare domain to it). Canonical tags, Open Graph URLs, structured data, `sitemap.xml`, `robots.txt` and both llms files are all generated from it. After a deploy, `node scripts/check-sitemap.mjs https://www.thepragnesh.in` confirms that every sitemap URL answers 200 directly and matches its canonical.

## Hosting

Coolify builds the `Dockerfile` on the VPS and runs the result: nginx serving the prerendered files, and nothing else. Coolify's own proxy holds the certificates and passes both `www.thepragnesh.in` and `thepragnesh.in` to the container on port 80.

- **Clean URLs, redirects, headers and the 404** are in `deploy/nginx.conf`. They mirror `vercel.json`, which is kept only as a way back to Vercel: change both or neither.
- **DNS** is at GoDaddy. `@` is an `A` record for the VPS and `www` is a `CNAME` for `thepragnesh.in`.
- **Roll back** in Coolify: the application → Rollback → pick the previous image.
- **Try the production container locally:** `docker build -t portfolio . && docker run --rm -p 4173:80 portfolio`. With it running on 4173, `npm run check:crawl` and `npm run test:e2e` test the container itself.

## Design

The design system is called Ink & Signal: see `docs/design-system.md`. Colours, fonts, sizes and radii are CSS variables at the top of `src/styles/base.css`; the page layout is in `src/styles/edition.css`. The site has one theme, dark.

## Without its script

Every page works before its script arrives, and also if the script fails or is switched off. `index.html` marks the page with the class `js`, and takes the mark away when the script fails or has not started after five seconds. Everything that waits for an animation, or for a click, is hidden only under that mark; `src/styles/plain.css` then lays the page out open: all answers, all services, and the page links in the header in place of the menu and search buttons. When you add an entrance animation, put `:where(.js)` in front of its hidden start; `tests/unit/styles.test.mjs` fails if you forget.

## Contact form

The brief opens in WhatsApp as a draft, can be copied, or can go by email. The site can't know whether the visitor pressed Send, so it never says a message was sent. The form is switched off in the HTML until its script has started, and the direct WhatsApp, phone and email links work without any script. The code is in `src/components/contact/` and `src/lib/brief.js`; the number and the address come from `src/data/site.js`.

**To receive the form by email instead** (optional): set `VITE_WEB3FORMS_KEY` as a build variable in Coolify (free key from web3forms.com), add `https://api.web3forms.com` to `connect-src` in `deploy/nginx.conf` and `vercel.json`, and redeploy. The build reminds you if you forget the second step.

**Testing it:** use made-up details, and replace `window.open` first, as `tests/e2e/contact.spec.js` does. Nothing is delivered until someone presses Send in WhatsApp, but a test shouldn't open the real chat either.

## Security headers

`deploy/nginx.conf` sends HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy` and `Permissions-Policy`, and proposes a Content Security Policy that blocks nothing yet: see [`docs/seo/CSP-PROPOSAL.md`](docs/seo/CSP-PROPOSAL.md). After editing an inline script in `index.html`, run `npm run csp:update`.

## Reports

`docs/portfolio-audit.md` · `docs/design-system.md` · `docs/seo-audit.md` · `docs/performance-report.md` · `docs/qa-report.md`

SEO, AEO and AI-search work (2026-12): start at [`docs/seo/README.md`](docs/seo/README.md). The owner's to-do list is [`docs/seo/OWNER-ACTION-REQUIRED.md`](docs/seo/OWNER-ACTION-REQUIRED.md).
