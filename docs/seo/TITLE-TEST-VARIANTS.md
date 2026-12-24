# Titles and descriptions as test variants

**Live since:** 24 December 2026, late in the evening in India. The first complete day is 25 December, so the first 28 complete days end on 21 January 2027.

Changed on 23 December 2026, following the developer handoff. No Search Console data was available when they were written, so **nothing here is proven to be better yet**: each line is a variant to measure, with the previous text kept beside it so that it can be put back.

## How to judge them

1. Write the day the new version goes live at the top of this page.
2. Wait for 28 complete days after it. In Search Console → Performance, compare them with the 28 complete days before it (or with the same weeks last year if the season matters).
3. Look at one page at a time: filter on the page, then read its **queries**. Do this for India, once for mobile and once for desktop.
4. Leave out searches for the name itself with the query filter "Doesn't match regex" `(?i)(pragnesh|kalotara|thepragnesh)`. Do not add up the counts of filters that overlap.
5. Compare the clicks and the position for the same queries, not the click rate alone: more impressions at a lower position push the click rate down while the page is doing better.
6. Keep enquiries received, qualified calls and proposals in a list of your own. None of them can be read from Search Console.

One change at a time: if a page is changed again during its 28 days, start its count again.

## Where to change or restore a line

| Page | File |
| --- | --- |
| `/` and the other main pages | `src/seo/routes.js` (and the copy for `npm run dev` in `index.html`) |
| `/services/…`, `/solutions/…`, `/hire/…` | `title`, `description` and `h1` of the page in `src/data/landing.js` |
| `/work/…` | `description` of the project in `src/data/projects.js` |

Then run `npm test && npm run build`. The build stops on a duplicate, a missing or an overlong line, and on a social card that says something else than the page.

## Main, service and hiring pages

### `/`

| | Before | Now |
| --- | --- | --- |
| Title | Freelance Developer in Ahmedabad, Gujarat \| Pragnesh Kalotara | Pragnesh Kalotara \| Freelance Full-Stack Developer in Ahmedabad |
| Description | Hire Pragnesh Kalotara, an independent full-stack developer in Ahmedabad, Gujarat, for websites, mobile apps, custom software, SaaS, desktop apps and AI automation. | Pragnesh Kalotara is a freelance full-stack developer in Ahmedabad who builds web apps, Android apps and business software for clinics, schools and local businesses. |
| Heading | Pragnesh Kalotara, freelance full-stack developer P R A G N E S H | *(not changed)* |

### `/services/website-development`

| | Before | Now |
| --- | --- | --- |
| Title | Website Developer in Ahmedabad \| Freelance Web Developer | Freelance Web Developer in Ahmedabad \| Business Websites |
| Description | Business websites built by hand by Pragnesh Kalotara, a freelance web developer in Ahmedabad, Gujarat: fast pages Google can read, catalogues, enquiry forms. | Business websites by Pragnesh Kalotara, a freelance web developer in Ahmedabad: how a small site, a product catalogue and a booking system differ, with examples. |
| Heading | Website development that loads fast and gets found. | Business websites by a freelance web developer. |

### `/services/desktop-software-development`

| | Before | Now |
| --- | --- | --- |
| Title | Desktop Software Developer: Windows Billing & Offline Apps | Desktop Software Developer: Windows Billing & Automation |
| Description | Custom Windows desktop software that works offline: billing, stock, automation and reports, with a one-click installer and auto-updates. | Custom Windows desktop software for billing, stock, automation and reports, with data kept on the PC or on a server, a one-click installer and auto-updates. |
| Heading | Desktop software that keeps working offline. | Windows software for counters and back offices. |

### `/services/api-development`

| | Before | Now |
| --- | --- | --- |
| Title | Backend Developer & Node.js Developer for Hire, Remote India | Freelance Node.js & NestJS Developer \| Pragnesh Kalotara |
| Description | Backend and REST API development in Node.js and NestJS: authentication, roles, queues, real-time, payments, voice and IoT integrations. Audits and rescues too. | Freelance Node.js and NestJS developer for REST APIs, payments, webhooks, queues and real-time backends, documented and delivered in your own repository. |
| Heading | The engine behind your app. | Node.js & NestJS backends and APIs. |

### `/services/appointment-booking-system-development`

| | Before | Now |
| --- | --- | --- |
| Title | Online Appointment Booking System Developer \| Clinics & Services | *(not changed)* |
| Description | Custom online appointment and slot booking systems: live availability, weekly schedules, holidays and an admin dashboard, built so two people never book one slot. | Appointment booking systems for clinics and service businesses: live slots, weekly schedules, breaks, holidays and an admin dashboard, as built for Vedhasaya. |
| Heading | Online booking where a slot is never taken twice. | Appointment booking that follows your real schedule. |

### `/solutions/school-bus-tracking-software`

| | Before | Now |
| --- | --- | --- |
| Title | School Bus Tracking App Developer \| Live GPS Fleet Software | *(not changed)* |
| Description | School bus and fleet tracking software with live GPS, a driver app, a parent app, route planning, boarding alerts and subscription billing. See TripKoz. | School bus and fleet tracking software: route planning for the office and one Android app with driver and guardian modes, live GPS and boarding alerts. See TripKoz. |
| Heading | Parents see the bus arrive on a live map. | School bus tracking: one app, two roles. |

### `/hire/freelance-developer-ahmedabad`

| | Before | Now |
| --- | --- | --- |
| Title | Freelance Developer in Ahmedabad & Gujarat \| Hire Directly | Hire a Freelance Developer in Ahmedabad \| Pragnesh Kalotara |
| Description | Hire Pragnesh Kalotara directly: a freelance full-stack developer and software engineer in Ahmedabad building websites, web apps, Android and desktop software. | Hire a freelance developer in Ahmedabad directly: languages, availability, how the work runs, how you get a fixed quote and how to check me before you pay. |
| Heading | A freelance developer in Ahmedabad, hired directly. | Hire a freelance developer in Ahmedabad. |

## Case studies

The titles and headings did not change. The descriptions were cut off in the middle of a sentence before; each one is now written for its page. Three of the drafts in the handoff were corrected against the project data: see `docs/seo/EVIDENCE-REGISTER.md`.

| Page | Before | Now |
| --- | --- | --- |
| `/work/tripkoz` | School bus & fleet tracking, with a driver app and a parent app. TripKoz is a SaaS for schools and fleet operators. The office plans routes and stops and… | See how Pragnesh Kalotara built TripKoz for school transport, with route planning, live bus tracking and driver and guardian roles in one Android app. |
| `/work/vidyalay` | School management system for admins, teachers and parents. Vidyalay is one portal that runs a group of schools. It covers admissions, attendance, fees… | Explore Vidyalay, a school management portal that brings admissions, fees, attendance, exam records and parent communication into one system. |
| `/work/pharmadesk` | Desktop billing & stock software for Indian medical stores. PharmaDesk is pharmacy software sold as a service. Each medical store installs a Windows app for… | See how PharmaDesk handles GST billing, batch stock and expiry alerts for medical stores using a Windows app and a separate online database per shop. |
| `/work/aarav-hospital` | Hospital management for a children's hospital. Aarav Hospital’s app runs reception, the OPD queue, doctor consultations, prescriptions, beds and the full… | See how the Aarav Hospital system connects reception, the outpatient queue, prescriptions and vaccination schedules for a children’s hospital. |
| `/work/genzkrp` | Bulk automation for bank staff on the government Kisan Rin Portal. A paid Windows tool that lets bank branch staff upload, approve and download KCC crop… | Explore GenzKRP, a Windows application that helps bank staff process batches of Kisan Credit Card loan records and claims from Excel. |
| `/work/allmarc` | 3D product website for a heavy engineering company. A fast, cinematic website with interactive 3D models of industrial equipment, generated into hundreds of… | Explore the Allmarc Industries website, where 150 interactive 3D models help buyers inspect industrial equipment across a 237-page catalogue. |
| `/work/bazaartop` | Paid featured-product leaderboard for Indian online sellers. A directory where sellers on Instagram, WhatsApp or their own store list a product and pay to… | See how BazaarTop combined a seller directory and paid product rankings in a personal marketplace project whose deployment is currently paused. |
| `/work/president-hotel` | Scroll-driven website for a hotel and a resort in Surendranagar. An eight-page website for two properties, a city hotel and a highway resort, with rooms… | See how President Hotel and Resort presents two properties on one website and sends booking enquiries to WhatsApp with guest details prefilled. |
| `/work/krishna-stone` | Catalogue website for a stone supplier in Gujarat. A fast static site with a materials catalogue, applications, a gallery and a quote request that hands the… | Explore the Krishna Stone Suppliers website, where buyers browse materials and their uses and request a quote by WhatsApp, phone or email. |
| `/work/aapnu-kathiyawad` | Restaurant point of sale with KOT, a live kitchen screen and QR ordering. A complete point of sale for one restaurant: billing, kitchen tickets, tables, QR… | Follow a restaurant order from QR menu to kitchen ticket, table billing and GST receipt in the browser-based Aapnu Kathiyawad point-of-sale system. |
| `/work/velocity` | Sponsorship marketplace for athletes, creators, brands and event organisers. An India-first marketplace where athletes and creators sell packages and logo… | Explore Velocity, my own pre-launch sponsorship platform, where creators list packages and brands plan campaigns, with administration and finance tools. |
| `/work/aurra-green` | Real-estate website with a live 3D walkthrough of every flat. A marketing site for a tower of 3 BHK flats in Vasna, Ahmedabad. Buyers pick a floor on the… | See a 3D walkthrough for Aurra Green in Vasna, Ahmedabad. The project lets buyers select a floor and explore furnished rooms using sample availability. |
| `/work/vadwala-dham` | Bilingual temple website with an admin panel for every section. A Gujarati-first website, with English, for Shri Vadwala Mandir at Dudhrej Dham and its… | See how the team at Vadwala Mandir manages temple news, festival information and other content across a Gujarati-first site with English support. |
| `/work/rect` | Website and admin system for an education trust. A website and content system for the Raika Education Charitable Trust that publishes government exam… | Explore the Raika Education Charitable Trust site and the publishing tools its team uses for exam notices, results, announcements and video guides. |
| `/work/utkal-samaj` | Community portal with member logins, a blood-donor directory and an org chart. A website and member portal for an Odia cultural and social organisation, with… | See how the Utkal community portal brings member sign-in, events, local units and an interactive organisation chart into one website. |
| `/work/ganga-dairy` | Direct-to-consumer store for a ghee and dairy brand, with its own back office. A full online store for a ghee brand: pack-size variants, cart, coupons… | Explore Ganga Dairy Farm’s online store, from selecting ghee pack sizes and applying coupons to managing stock, orders and lab reports. |
| `/work/vedhasaya` | Appointment booking and clinic website for a pain specialist. A clinic website and outpatient booking system for a pain and spine specialist in Ahmedabad… | See how an Ahmedabad pain clinic manages appointments, weekly schedules, breaks and holidays through the Vedhasaya website and admin portal. |
| `/work/business-websites` | Jewellers, a hospital, a salon and a wedding invitation. Smaller sites for local businesses: three jewellers, a maternity hospital, a ladies’ salon and an… | Explore six small website projects covering jewellery, maternity care, salon services and a personalised wedding invitation. |
| `/work/experiments` | AI pipelines, IoT telemetry, a call-centre backend and small tools. Smaller projects I build to try ideas end to end: an AI document pipeline, an IoT… | Browse Pragnesh Kalotara’s personal reference builds for document extraction, IoT telemetry, call handling and shared-desk booking. |
| `/work/besecure` | Multi-tenant security & access governance platform. An enterprise IAM platform: fine-grained permissions, explicit-deny rules and strict tenant isolation… | Read about Pragnesh Kalotara’s role on the BeSecure team, including permission checks and separation of data across customer accounts. |
| `/work/qfact` | Microservices SaaS with a Twilio voice call centre. A multi-tenant workflow platform with background queues and inbound / outbound call handling that creates… | See Pragnesh Kalotara’s contribution to the QFACT workflow platform, including background queues and a call centre that creates support tickets. |
| `/work/hms-enterprise` | Modular healthcare backend with strict data integrity. Patient records, appointments and billing as modular NestJS services on PostgreSQL. | Read about a team project connecting patient records, appointments and billing through modular NestJS services and PostgreSQL. |
| `/work/telep-eco` | Real-time IoT telemetry for 5,000+ devices. Ingests and monitors sensor streams from thousands of live devices with live dashboards. | Explore the Telep-Eco team’s live sensor dashboards and the data pipeline that handles telemetry from thousands of connected devices. |
| `/work/telep-ai` | AI video analytics with real-time alerts. A cross-platform desktop app that reads IP camera streams and raises AI alerts in real time. | See how the Telep-AI team built cross-platform desktop software to process camera streams and send real-time alerts. |
| `/work/helpdesk` | IT ticketing with Slack and Teams integration. Role-based IT ticketing with real-time notifications and chat-bot integrations. | Explore a team-built helpdesk that routes IT tickets, sends live notifications and connects support staff through chat integrations. |
| `/work/bap-tool` | Quotation engine for manufacturing. Automated multi-stage pricing and PDF proposals for a manufacturer. | Read about BAP-Tool, a team project that automates multi-stage pricing for a manufacturer and creates PDF proposals. |
