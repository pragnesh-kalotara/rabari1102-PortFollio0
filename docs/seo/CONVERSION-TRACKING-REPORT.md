# Conversion and tracking report (Phases 27, 28)

## Conversion paths on the site

- **Every landing page:** "Discuss your project" goes to `/contact`; "Estimate the cost" goes to `/pricing#estimate`. Both CTAs sit in the hero. Every page also reaches Contact through the header and the footer.
- **Pricing page:** public starting prices → cost estimator → the estimate carries over into the contact form draft (existing feature, e2e-tested).
- **Contact options** stay the same: the form (email via Web3Forms, or WhatsApp with the message pre-written), phone, email, WhatsApp.
- **Trust near the CTAs:** fixed quote, milestone payments, code ownership, and the solo vs team labels on case studies.

## Events (implemented in `src/lib/track.js`)

| Event | Fired when | Parameters (no personal data) |
| --- | --- | --- |
| `contact_form_submit` | The form is sent successfully by email, or handed to WhatsApp | `channel` (`email` / `whatsapp`), `project_type`, `page_path` |
| `cost_estimator_complete` | The estimator produces an estimate | `project_type`, `size`, `page_path` |
| `phone_click` | Any `tel:` link is clicked | `page_path` |
| `email_click` | Any `mailto:` link is clicked | `page_path` |
| `whatsapp_click` | Any `wa.me` / `api.whatsapp.com` link is clicked | `page_path` |
| `outbound_click` | Any other external link (e.g. a live client site, LinkedIn) | `link_domain`, `page_path` |

**How they are sent:**
- `track()` forwards each event to `window.gtag` (GA4), `window.va` (Vercel Web Analytics) and/or `window.dataLayer` (Google Tag Manager), **whichever exists**.
- **Today none is installed, so nothing is sent and no cookies are set.** This matches the privacy policy.
- Analytics errors are caught and can never break the page.

## Turning analytics on (owner decision)

1. **Vercel Web Analytics:** the simplest option. It is cookie-less, so it needs no consent banner under most interpretations.
   - Enable it in the Vercel dashboard.
   - Add `@vercel/analytics` and render `<Analytics />` in `App.jsx`.
   - Custom events need a paid Vercel plan.
2. **GA4:** add the gtag snippet (with your `G-…` ID) to `index.html`. GA4 sets cookies, so:
   - update `/privacy` (it currently says no analytics cookies), and
   - decide on consent (Consent Mode v2 if you serve EU/UK visitors).
3. **Mark conversions:** in GA4, mark `contact_form_submit`, `whatsapp_click` and `phone_click` as **key events**.

## What to measure monthly

| Metric | Source |
| --- | --- |
| Organic clicks/impressions by page | Search Console |
| Leads by channel (`contact_form_submit` by `channel`, `whatsapp_click`, `phone_click`) | analytics |
| Lead rate per landing page (`page_path` on the events) | analytics |
| Estimator usage → contact (`cost_estimator_complete` followed by `contact_form_submit`) | analytics |
| Where leads say they found you | ask on the first call; keep a simple sheet |
