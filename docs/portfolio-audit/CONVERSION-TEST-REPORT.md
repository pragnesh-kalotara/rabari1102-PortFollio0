# Conversion test report (estimator, contact, analytics)

Date: 2026-12-05. Every result below comes from a script or test that was run on the final build. The tracking design itself (events, how they reach an analytics tool, what to measure) is in [`docs/seo/CONVERSION-TRACKING-REPORT.md`](../seo/CONVERSION-TRACKING-REPORT.md) and is not repeated here.

## How it was tested

| Tool | What it covers | Result |
| --- | --- | --- |
| [`scripts/audit/conversion-journey.mjs`](../../scripts/audit/conversion-journey.mjs): Playwright, Chromium, a 360×740 phone with touch and reduced motion, against the built site without a Web3Forms key (as production may be, see below) | Estimator → contact handoff → WhatsApp and email → analytics events | **22 / 22 pass** |
| [`scripts/audit/contact-form-mocked.mjs`](../../scripts/audit/contact-form-mocked.mjs): the dev server with a dummy `VITE_WEB3FORMS_KEY`, and Web3Forms replies **mocked** in the browser (no real enquiry was sent) | The form's email path: success, every failure kind, double submits | **22 / 22 pass** |
| e2e: `tests/e2e/interactions.spec.js` | Estimator recalculation and handoff, the phone estimator and Reset (new), contact validation | pass (see FINAL-REPORT.md) |
| Unit: `tests/unit/estimate.test.mjs`, `tests/unit/brief.test.mjs` | The estimator's formula, its ranges, the advertised starting prices (new), the form rules | pass |

## Estimator (Phase 21)

| Check | Result |
| --- | --- |
| Project type, size and features all change the result | pass |
| Shown range equals the formula (`src/lib/estimate.js`) for all 15 type × size combinations | pass |
| Ranges are sane for every combination, with and without every extra (low > 0, low < high, high < agency figure, round to ₹5,000, weeks ≥ 1) | pass (unit) |
| **Consistent with advertised prices**: the lowest figure for each project type is not under the "from" price on /services and /pricing | **Failed before, fixed.** The range started 15% under the base, so a small web app showed "₹50,000 – ₹70,000" against "from ₹60,000", a small mobile app ₹70,000 against "from ₹80,000" (also stated in a landing-page FAQ), desktop ₹45,000 against ₹50,000 and API ₹35,000 against ₹40,000. The low end is now never under the base, and a unit test ties each estimator base to the advertised price of the same id. Now: website 15,000, web 60,000, mobile 80,000, desktop 50,000, API 40,000, each equal to its "from" price. |
| On a phone, the price is current before it is scrolled into view | **Failed before, fixed** (BF-11). It kept the opening figure until it was on screen, also in the live region a screen reader reads. |
| Reset | **Added** (BF-12): "Reset choices", disabled until something changes; restores Web app / SaaS, Medium, login + admin |
| Says the figure is not a binding quote | pass: the intro says "It is deliberately rough: the real one is fixed", and the draft's heading reads "Rough · not an offer" |
| Third-party and infrastructure costs separate | pass: "Hosting and store fees are separate" |
| The agency comparison | Now titled "(the agency figure is my estimate)"; it is his own multiplier (2.3×), not a market survey |
| Timeline | Shown as a range in weeks, from the same formula, unit-tested |
| No sideways scroll at 360 px | pass (overflow 0) |
| Handoff: "Send this draft" carries type, size, extras and the range into the contact form | pass, on the same page and across pages (`/pricing` → `/contact#contact`) |
| Analytics: `cost_estimator_complete` sent once, with `project_type` and `size` only | pass |
| Errors | The estimator has no network call; an unknown choice throws in the formula (unit-tested) instead of showing ₹0 |

## Contact (Phase 22)

### Without a Web3Forms key (the build as tested; production may be the same, see "Not verified")

| Check | Result |
| --- | --- |
| The submit button says where the brief goes: "Send on WhatsApp" | pass |
| Empty submit: three specific messages, focus moves to the first field, fields marked `aria-invalid`, the status region says "Please check the highlighted fields" | pass |
| Empty or invalid submit never claims success and opens nothing | pass |
| Invalid email or phone rejected with a message (email pattern, or 7–15 digits) | pass |
| Valid form opens WhatsApp once, with name, contact and message written out | pass |
| The status then says "WhatsApp has opened with your brief written out. Press send there to deliver it.", not "sent" | pass |
| The "email instead" link carries a subject and the written brief | pass |
| Honeypot field filled (a bot): silently dropped, nothing opened, no event | pass |
| Length limits: name 80, contact 120, message 10–3,000 characters (`src/lib/brief.js`, unit-tested) | pass |

### With a Web3Forms key (mocked replies)

| Case | Shown to the visitor | Visitor's text | Event |
| --- | --- | --- | --- |
| Success (`200`, `success: true`) | "Thank you, your brief has been sent…" | cleared | `contact_form_submit`, channel `email`, once |
| Rejected (`200`, `success: false`, for example a wrong key) | "That did not go through. Please use WhatsApp or email instead, both are on this page." | **kept** | none |
| Server error (`500`) | same failure message | kept | none |
| Not JSON (`502` HTML page) | same failure message | kept | none |
| Network failure | same failure message | kept | none |
| Three clicks while sending | button disabled and reads "Sending…" | | **one request**, one event |

The request carries the access key, name, contact, type, budget, timeline, message and an empty `botcheck` (Web3Forms' honeypot field). The button text is "Send my brief" when a key is set.

### Spam and abuse

- Honeypot on the page, plus Web3Forms' own `botcheck` field.
- One request per submit (in-flight guard), and the button is disabled while sending.
- **No rate limiting on the site's side.** It is a static site with no server of its own; the form posts straight to Web3Forms. Adding a CAPTCHA or a server-side limit would need a decision (and, for a CAPTCHA, a privacy-page change). Not done.

### Accessible feedback

The status message sits in a `role="status"` / `aria-live="polite"` region, errors are linked to their fields and marked `aria-invalid`, and focus goes to the first field that needs fixing. axe reports 0 violations on `/contact` (ACCESSIBILITY-REPORT.md).

### The other channels

WhatsApp, email and phone links exist in the contact section on every page that has it. Each click fires its own event once (`whatsapp_click`, `email_click`, `phone_click`): pass.

## Analytics (Phase 23)

| Check | Result |
| --- | --- |
| Meaningful events: `cost_estimator_complete`, `contact_form_submit` (by channel), `whatsapp_click`, `email_click`, `phone_click`, `outbound_click` | implemented in `src/lib/track.js`, all fire as expected in the scripts |
| No personal data in events (name, contact and message text checked in every event) | pass |
| A failed email send records no conversion | pass |
| **No analytics tool is installed.** `track()` forwards to GA4, Vercel Web Analytics or Google Tag Manager only if one is present, so today nothing leaves the browser and no cookie is set. The privacy page says exactly that. | verified in code and in the request logs |
| Consent | Not needed today (no analytics). Before GA4 or GTM is added: update `/privacy` and add consent (Consent Mode v2 for EU/UK visitors). Vercel Web Analytics is cookie-less. Owner decision, MANUAL-ACTIONS-REQUIRED.md. |

## Flagged for the owner, not changed

- **The "Same app. Different receipt." section** (`src/components/WhyCheaper.jsx`, on /services and /pricing) sets a "TYPICAL AGENCY" receipt stamped "OVERHEAD" against his own, and says "Most of an agency quote pays for the agency." It is labelled "Illustrative", and it is his voice, so it was left as it is. The brief prefers positive statements about competitors; softer wording would be, for example, "Where an agency quote also covers an office, sales and management, mine covers the code." This is a decision, not a defect.

## Not verified here

- **Whether production has a Web3Forms key, and whether a real enquiry arrives by email.** That needs the Vercel project that serves production and one real test enquiry (MANUAL-ACTIONS-REQUIRED.md).
- Firefox and Safari (only Chromium is installed here).
