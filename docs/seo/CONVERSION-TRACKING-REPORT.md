# Conversion and tracking report

**Updated:** 2026-12-23. **Analytics is off.** No analytics tool is installed, so nothing is counted, sent or stored. The events below are ready for the day you decide otherwise.

## Three different numbers

They are easy to mix up, and only the first can ever come from the website.

| | What it is | Where the number comes from |
| --- | --- | --- |
| **1. Enquiry intent** | Someone started a brief, opened a draft, or clicked a phone, WhatsApp or email link. Many never press Send. | Website events, if analytics is ever turned on |
| **2. Contacts received** | A message, call or email that reached you | Your WhatsApp, phone and inbox. Count them by hand. |
| **3. Qualified opportunities** | A contact with a real project that fits: a need, a decision-maker, a rough time frame | Your own judgement after the first call |

A rise in 1 without a rise in 2 is not more business. Never report intent as enquiries.

## Ways to make contact

- **First screen of `/contact`:** WhatsApp, Call, Email and "Jump to brief", as plain links that work without JavaScript.
- **The brief** opens in WhatsApp as a draft, can be copied, or can go by email. The site never says a message was sent, because it can't know.
- **Every service page** carries its topic into the form, without putting it in the address.
- **Footer, and the WhatsApp button** on the home page.

## Events (`src/lib/track.js`)

| Event | Kind | When |
| --- | --- | --- |
| `service_view`, `case_study_view` | Page view | A service, solution or hiring page, or a case study, is opened |
| `consultation_click` | Intent | A link to `/contact` is clicked |
| `contact_started` | Intent | The first field of the brief is used |
| `whatsapp_draft_opened`, `brief_copied` | Intent | The visitor takes the brief along. Whether they send it is unknown. |
| `whatsapp_click`, `phone_click`, `email_click` | Intent | A contact link anywhere on the site is clicked, "Email instead" on the form included |
| `resume_click`, `demo_link_click`, `outbound_click` | Interest | Another link is clicked. Its address is not recorded. |
| `contact_success` | **Received** | Only when the optional email service has confirmed the delivery (`VITE_WEB3FORMS_KEY`) |

**What an event may carry:** its name, and addresses of this site's own pages (`page_path`, `landing_page`, `from`). Every address is checked against the list of real pages, so a query string, a mistyped address or anything a person wrote can never be in one. `tests/unit/track.test.mjs` and `tests/e2e/contact.spec.js` check this with made-up personal details.

There is no error-reporting service either.

## If you ever turn analytics on

1. Decide it, and update `/privacy` first.
2. Pick a tool that lets you send only the events above.
3. **Switch off automatic link and form tracking.** Google Analytics calls it "enhanced measurement". It records the full address of every outside link clicked and of every page, query string included. A WhatsApp or email link can contain a whole message. The brief is never placed in a link on the page for exactly this reason, but the setting would still record more than the privacy notice allows.
4. Mark `contact_success` as a conversion. Treat the intent events as intent.

## Monthly review

| Metric | Source |
| --- | --- |
| Clicks and impressions, without searches for your name | Search Console (see [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md)) |
| Contacts received, by channel | Your own count |
| Qualified calls, proposals sent, projects won | Your own count |
| Where they found you | Ask on the first call |
