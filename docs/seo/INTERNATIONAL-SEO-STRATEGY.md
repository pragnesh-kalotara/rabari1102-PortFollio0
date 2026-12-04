# International SEO strategy (Phase 8)

**Target clients:** founders and agencies in the US, UK, Canada, Australia, the UAE and Europe who want to hire an independent developer from India directly.

## Decisions

| Question | Decision | Why |
| --- | --- | --- |
| Separate country pages (`/us`, `/uk` …)? | **No** | No local presence in those countries. Separate pages would be near-duplicates claiming a presence that does not exist. |
| `hreflang`? | **No** | The site has one language (English) and one version. hreflang is for alternate language or region versions, and there are none. |
| ccTLD or subfolders? | **No** | `.in` is a generic-enough ccTLD for an Indian freelancer. Google treats it as India-targeted, which is accurate. International queries are won by relevance and proof, not by domain. |
| One international page | **Yes:** `/hire/remote-developer-india` | It covers time-zone overlap (IST, UTC+5:30), currencies (INR / USD / EUR invoices), written scope, code ownership, communication and white-label work for agencies. It states clearly that there is no office abroad. |

## Content for international buyers

- **Pricing in INR**, with the note that invoices can be in USD or EUR. No exchange-rate-based dollar prices are shown, because they would go stale.
- **Proof that travels:** team projects for enterprise SaaS (BeSecure, QFACT), IoT (Telep-Eco) and AI video (Telep-AI), with the solo vs team distinction kept clear.
- **FAQs on the international page:** time zones, payment, white-label work, and "Do you have an office abroad?" (No).

## Off-site for international reach

- **Profiles on international marketplaces:** Upwork, Contra and Toptal (if accepted), plus LinkedIn with an English headline. Search engines in those countries surface marketplace pages for "hire developer from India" queries (see COMPETITOR-ANALYSIS).
- **Technical articles** in English, on the blog and syndicated with canonical links. Topics that international readers search for:
  - Idempotent Razorpay/Stripe webhooks
  - Multi-tenant SaaS
  - Socket.io live tracking

## Measure

Search Console → Performance → Countries: monitor impressions from US, GB, CA, AU and AE. Search Console → Performance → Queries: filter queries containing "india", "remote" or "offshore".
