# Deployment checklist

The branch `claude/kind-wright-ow2qlk` is **not deployed**. Deploying to production is the owner's decision.

## Before merging

- [ ] Read [MANUAL-ACTIONS-REQUIRED.md](MANUAL-ACTIONS-REQUIRED.md) §1. Confirm the facts the new pages state, or edit `src/data/landing.js`, `src/data/faq.js` and `src/pages/PrivacyPage.jsx`.
- [ ] Open the Vercel **preview deployment** for the branch and click through:
  - [ ] `/`
  - [ ] `/services`
  - [ ] one service page
  - [ ] one solutions page
  - [ ] both hire pages
  - [ ] `/pricing`, and use the estimator
  - [ ] `/faq`
  - [ ] `/privacy`
  - [ ] a case study
  - [ ] the footer links
- [ ] Locally:
  - [ ] `npm ci && npm run build`: it ends with "SEO check passed: 40 pages, 0 warning(s)".
  - [ ] `npm test`: 38 pass.
  - [ ] `npx playwright test --trace off`: 106 pass.
  - [ ] `npm run format:check`: clean.

## After deploying to production

- [ ] Run a raw-HTML check without JavaScript:
  ```bash
  curl -s https://www.thepragnesh.in/ | grep -o '<title>[^<]*'
  ```
  It should print `Freelance Developer in Ahmedabad, Gujarat | Pragnesh Kalotara`.
- [ ] Check that these URLs return 200 and show content:
  - `https://www.thepragnesh.in/services/saas-development`
  - `/pricing`
  - `/faq`
  - `/hire/freelance-developer-ahmedabad`
- [ ] Check that `https://www.thepragnesh.in/does-not-exist` returns **404**.
- [ ] Check that `https://www.thepragnesh.in/sitemap.xml` lists 50 URLs (all on `https://www.thepragnesh.in`).
- [ ] Check that `https://www.thepragnesh.in/robots.txt` has `Allow: /` and the Sitemap line.
- [ ] Check that `https://www.thepragnesh.in/87bd93ecde097dc3da81501612bc9aa3.txt` returns the key.
- [ ] Check that `https://www.thepragnesh.in/llms.txt` loads.
- [ ] Run the Rich Results Test on `/`, `/services/saas-development` and `/work/tripkoz`: no errors.
- [ ] Run PageSpeed Insights (mobile) on `/` and record it in PERFORMANCE-REPORT.
- [ ] Search Console: submit the sitemap and request indexing for the key pages (see GOOGLE-SEARCH-CONSOLE-SETUP).
- [ ] Bing: add the site or import it from Search Console.
- [ ] Submit the changed URLs to IndexNow and commit the state file:
  ```bash
  npm run indexnow -- --send
  ```
  ```bash
  git add scripts/indexnow-state.json && git commit -m "Record IndexNow submission"
  ```
- [ ] Send yourself a test of the contact form, both email and WhatsApp.

## Rollback

Vercel → Deployments → the previous production deployment → **Promote to Production**. This needs no code change. The branch adds no database or environment variables, so a rollback is safe.

## Every later content change

1. Change the data file, and bump `updated` for the affected page in `src/seo/routes.js` (or the landing/post entry).
2. Run `npm run build`. The SEO check must pass.
3. Deploy.
4. Run `npm run indexnow -- --send`.
