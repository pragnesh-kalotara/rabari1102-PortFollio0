// Landing pages: one per service, per industry solution and per hiring intent.
//
// Every page here answers one kind of search ("pharmacy billing software developer",
// "freelance developer in Ahmedabad", "mobile app developer in Gujarat") and is backed by work
// that is already on the site. Facts, timelines and project ids come from the other files in this
// folder, so the page cannot promise something the portfolio does not show.
//
// Rules for adding a page:
//   - It must answer a question no other page already answers (no near-duplicate city pages).
//   - Every project id in `projects` must exist in projects.js; a unit test checks this.
//   - No prices on the site: every project is quoted after a free call.
//   - FAQs must be visible on the page (they are) and true.
//
// Fields
//   section      'services' | 'solutions' | 'hire'      → the URL is /<section>/<slug>
//   title        <title> (≤ 65 characters is best)
//   description  meta description (70–160 characters)
//   h1           the visible H1; *asterisks* mark the accent word
//   opening      the first paragraph of the page, when it should say more than `intro`; `intro` then
//                follows further down and stays the summary on the cards that lead to the page
//   showUpdated  true prints "Last updated" with the page's `updated` date
//   answer       a short, direct answer at the top of the page (written to be quotable)
//   problems     the situations clients describe
//   offer        what the client receives
//   capabilities concrete things built before, in plain words
//   projects     ids from projects.js that prove it
//   stack        technologies used for this kind of work
//   weeks        typical first-version timeline
//   faqs         visible questions and answers
//   related      other landing paths worth reading next
//   serviceType  used in the Service structured data
//   product      the id of an existing product the page rests on: "You own" then says that using it is
//                a separate agreement from a custom build
//   more         one or two sentences under the short answer that may hold links
//   guides       the part only this page has: a comparison, the steps of an integration, two roles in
//                one app (see the comment above `guides` further down)
//
// Texts in `more`, `guides` and `extra` may hold links, written [label](/path or https://…).

import { services } from './services.js'
import { existingProducts, getProject, portfolioStats, publicNote, repos, statusLine, statusText, usingIt, windowsStorage } from './projects.js'
import { profile, verifyChecks, verifyLinks } from './site.js'

const svc = (id) => services.find((s) => s.id === id)
const ownership =
  'You own the source code, the repository and every account (server, domain, store listing, payment gateway). The code is in your GitHub from day one, and the intellectual property is assigned to you in writing on the final payment.'

// Whether a visitor can open any of the work today, counted from projects.js.
const online = portfolioStats().live
const demoNote = online
  ? `${online} of my projects ${online === 1 ? 'is' : 'are'} online to open, and I can show others on the call.`
  : 'No public demo is online at the moment, so I show the software on the call instead.'

export const landings = [
  // ── Services ──────────────────────────────────────────────────────────────
  {
    section: 'services',
    slug: 'website-development',
    crumb: 'Website development',
    serviceType: 'Website development',
    title: 'Freelance Web Developer in Ahmedabad | Business Websites',
    description:
      'Business websites by Pragnesh Kalotara, a freelance web developer in Ahmedabad: how a small site, a product catalogue and a booking system differ, with examples.',
    label: 'Service · Websites',
    h1: 'Business websites by a *freelance* web developer.',
    intro:
      'A small company site, a product catalogue and a booking system are three different jobs, and all three get called “a website”. See what each one does, what makes it a bigger job, and an example I built.',
    answer:
      'Pragnesh Kalotara is a freelance web developer in Ahmedabad, Gujarat, who builds business websites by hand. A small company site usually takes one to three weeks. Examples are an eight-page hotel and resort website, a catalogue site for a stone supplier and a 237-page industrial site with 3D models.',
    problems: [
      'Your catalogue lives in PDFs and WhatsApp forwards, and buyers cannot browse it.',
      'The current site is slow on a phone, and a search for your own products does not find it.',
      'Enquiries get lost because the form emails nobody, or there is no form at all.',
      'You pay every month for a page builder you no longer edit.',
    ],
    offer: [
      'Pages that arrive as real HTML, with a unique title, description and share image each',
      'A product or service catalogue generated from one list, so adding an item is one edit',
      'Enquiry forms that reach you on WhatsApp, phone or email',
      'Sitemap, robots file and structured data set up before launch',
      'Hosting on your own account (Vercel or similar), often with no monthly server bill',
    ],
    capabilities: [
      'Static sites with no server to patch, for suppliers and local businesses',
      'Scroll-driven, animated pages where the motion helps sell the product',
      'Interactive Three.js 3D viewers for products and equipment',
      'Multi-property sites, such as one website for a hotel and a resort',
    ],
    projects: ['president-hotel', 'krishna-stone', 'allmarc'],
    stack: ['HTML / CSS / JavaScript', 'Next.js', 'React', 'Three.js', 'GSAP', 'Vercel'],
    weeks: svc('website').weeks,
    faqs: [
      {
        q: 'What is the difference between a small website, a catalogue and a booking system?',
        a: 'A small website tells people who you are and how to reach you. A catalogue gives every product its own page, made from one list, so buyers can browse and ask for a quote. A booking system takes appointments, so it also needs a server, a database and a sign-in for your staff.',
      },
      {
        q: 'How is a business website priced?',
        a: 'Every website is quoted on its scope: the number of pages and languages, whether the photos and text are ready, a catalogue of generated product pages, a booking flow or 3D product viewers. You get a fixed written quote within 48 hours of a free call.',
      },
      {
        q: 'How do I make a website for my business?',
        a: 'Collect what you already have (logo, photos, product list, the questions customers ask) and book a free call. I turn that into a page plan and a fixed written quote, build it with a live link you can check every week, and launch it on your own domain and hosting account.',
      },
      {
        q: 'Will the website rank on Google?',
        a: 'Nobody can promise a ranking. What I do promise is the technical side: real HTML on every page, unique titles and descriptions, a sitemap, fast loading on phones and structured data. Content and reviews from your customers do the rest.',
      },
      {
        q: 'Can I edit the website myself?',
        a: 'Yes, if you need to. Content can live in one simple file or a lightweight CMS. If you would rather send changes over WhatsApp, the monthly care plan covers that.',
      },
      {
        q: 'Do you redesign existing websites?',
        a: 'Yes. I start by checking what the current site does well (pages that already rank, links other sites point to) and keep those URLs or redirect them, so a redesign does not throw away the search traffic you have.',
      },
    ],
    related: ['/services/appointment-booking-system-development', '/services/ecommerce-website-development', '/services/multilingual-website-development', '/services/3d-website-development'],
  },
  {
    section: 'services',
    slug: '3d-website-development',
    crumb: '3D websites',
    serviceType: 'Interactive 3D website development',
    title: '3D Website Developer: Interactive Three.js Product Sites',
    description:
      'Interactive 3D websites with Three.js and GSAP: product and equipment viewers and scroll-driven storytelling, on pages that still load fast and rank on Google.',
    label: 'Service · 3D websites',
    h1: 'Interactive 3D websites that *still* load fast.',
    intro:
      'A 3D model a buyer can turn around says more than ten photos. I build Three.js viewers and scroll-driven scenes on top of plain, fast HTML, so the site keeps its speed and its search traffic.',
    answer:
      'Pragnesh Kalotara builds interactive 3D websites with Three.js, GSAP and Lenis. His work for Allmarc Industries combines 3D viewers of industrial equipment with 237 statically generated, search-friendly pages. 3D work is quoted per project after a free call.',
    problems: [
      'Your product is large, technical or expensive, and photos do not show how it works.',
      'An earlier 3D site looked impressive but took ten seconds to load and nobody found it on Google.',
      'You want a launch page that people remember and share.',
    ],
    offer: [
      'Three.js 3D product viewers that load only when they scroll into view',
      'Scroll-linked animation with GSAP ScrollTrigger and smooth scrolling',
      'The text content as real HTML underneath, so search engines and screen readers can read it',
      'A fallback image for old phones and for visitors who prefer reduced motion',
    ],
    capabilities: [
      '3D viewers for plant modules, chambers and shoring systems (Allmarc Industries)',
      'A custom static site generator that produced 237 pages from content files',
      'Brotli and Gzip compression, HTTP 206 video streaming and ETag caching on a tiny Node server',
    ],
    projects: ['allmarc', 'aurra-green', 'president-hotel'],
    stack: ['Three.js', 'GSAP', 'Lenis', 'Node.js', 'Vercel'],
    weeks: '3–6',
    faqs: [
      {
        q: 'Does a 3D website hurt SEO or speed?',
        a: 'It does when the whole page is a WebGL canvas. I keep the words, headings and links as normal HTML and load each 3D scene only when it is needed, so the page is readable and quick before any 3D code runs.',
      },
      {
        q: 'Do you make the 3D models too?',
        a: 'Often, yes. For Aurra Green I made the 3D assets myself: the tower, the furnished flats and the surrounding city. I also work from models you already have (CAD exports, GLB or OBJ files) and prepare them for the web. For very detailed product or character models I bring in a 3D artist and say so in the quote.',
      },
      {
        q: 'Will it work on phones?',
        a: 'Yes. Scenes are tested on phone widths, and anything too heavy for a low-end phone is swapped for an image or a short video.',
      },
    ],
    related: ['/solutions/real-estate-website-development', '/services/website-development', '/work/allmarc', '/contact'],
  },
  {
    section: 'services',
    slug: 'frontend-development',
    crumb: 'Frontend development',
    serviceType: 'Frontend development with React and Next.js',
    title: 'Freelance React Developer for Hire | Next.js, Remote from India',
    description:
      'Frontend development by a freelance React developer in Ahmedabad, Gujarat: dashboards, fast static sites and Three.js scenes, built from your design.',
    label: 'Service · Frontend',
    h1: 'Frontends that are *fast,* readable and wired to real data.',
    intro:
      'React and Next.js interfaces for products that already have a backend, or are getting one: admin dashboards, customer portals, fast static sites and interactive 3D. Built from your design, or from a clear reference if there is none.',
    answer:
      'Pragnesh Kalotara is a React developer and Next.js developer in Ahmedabad, Gujarat, and a freelance full-stack developer who builds frontends wired to real APIs. Examples include a 237-page static site with Three.js equipment viewers for Allmarc Industries, a room-by-room 3D flat walkthrough for a residential tower, and the React portal of the Vidyalay school system. Frontend work is quoted after a free call.',
    problems: [
      'You have a working API but no usable screens on top of it.',
      'A design exists as design files or screenshots and needs to become a fast, responsive build.',
      'The current React app is slow, hard to change or breaks on phones.',
    ],
    offer: [
      'React or Next.js screens connected to your API, with loading, empty and error states',
      'Server-rendered or static pages wherever search engines need to read them',
      'Forms with validation, tables, filters, charts and exports',
      'Layouts checked at phone, tablet and desktop widths',
      'Accessibility basics: real headings, labels, keyboard use and readable contrast',
    ],
    capabilities: [
      '237 statically generated pages with Three.js viewers and instant client-side search (Allmarc)',
      'A floor picker and a room-by-room 3D flat walkthrough in plain Three.js (Aurra Green)',
      'A React 19 school portal with TanStack Query, React Hook Form and API mocking for tests (Vidyalay)',
      'Admin dashboards in React, PrimeReact and ApexCharts for an access-governance platform, as team lead (BeSecure)',
    ],
    projects: ['allmarc', 'aurra-green', 'vidyalay', 'besecure'],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Three.js', 'GSAP'],
    weeks: '2–6',
    faqs: [
      {
        q: 'Can you build only the frontend for our existing backend?',
        a: 'Yes. I need the API documentation or access to a staging API. Where the API is missing something the screens need, the quote says so instead of working around it silently.',
      },
      {
        q: 'Should we use React or Next.js?',
        a: 'Next.js when pages must be read by search engines or load fast for first-time visitors; React with Vite for logged-in dashboards where search does not matter. Both are widely used, so another developer can take over later.',
      },
      {
        q: 'Do you design the interface as well?',
        a: 'I build from your design or a reference you like, and can lay out simple screens myself. For a brand or a complex product a designer will do better work, and I am glad to build from their files.',
      },
    ],
    related: ['/services/3d-website-development', '/services/web-application-development', '/work/allmarc'],
  },
  {
    section: 'services',
    slug: 'web-application-development',
    crumb: 'Web app development',
    serviceType: 'Web application development',
    title: 'Web Application Developer: Dashboards, Portals & CRMs',
    description:
      'Custom web applications by a freelance full-stack developer: admin dashboards, portals, booking systems, CRMs and internal tools with logins, roles and payments.',
    label: 'Service · Web apps',
    h1: 'Web applications your team *actually* runs on.',
    intro:
      'Dashboards, portals, booking systems and internal tools: the software a school, clinic or operations team opens every morning. Frontend, backend, database and deployment from one developer.',
    answer:
      'Pragnesh Kalotara is a web application developer in Ahmedabad, Gujarat: a freelance full-stack developer who builds custom web applications in React, Next.js, NestJS and PostgreSQL. A first version usually takes four to eight weeks. Shipped examples include school management, hospital management and fleet tracking software.',
    problems: [
      'The team runs on spreadsheets and WhatsApp groups, and nobody trusts the numbers.',
      'Three tools hold the same customer and none of them talk to each other.',
      'Off-the-shelf software forces your process into its shape and charges per user.',
      'A half-built app from another developer needs rescuing.',
    ],
    offer: [
      'Admin panel and dashboard, plus a user portal',
      'Logins, roles and permissions, enforced on the server',
      'Online payments and subscriptions (Razorpay or Stripe)',
      'Reports and Excel / PDF exports',
      'Deployment in your own cloud account, with backups',
    ],
    capabilities: [
      'A 33-module school portal with fees, exams, attendance and report cards',
      'A hospital app with OPD queue, prescriptions, bed board and vaccination schedule',
      'Fine-grained permission engines with explicit-deny rules, built as a team lead',
      'Real-time updates with Socket.io for live maps and dashboards',
    ],
    projects: ['vidyalay', 'aarav-hospital', 'tripkoz', 'besecure'],
    stack: ['React', 'Next.js', 'NestJS', 'Express', 'PostgreSQL', 'Prisma', 'Redis'],
    weeks: svc('web').weeks,
    faqs: [
      {
        q: 'Can one freelancer build a complete web application?',
        a: 'Yes, for most business applications. I have built complete products alone, from database design to the deployed dashboard, and I have led teams of six on larger platforms. If a project needs more hands than one person can give, I tell you before you pay anything.',
      },
      {
        q: 'Which technology do you use?',
        a: 'Usually React or Next.js for the screens, Node.js with NestJS or Express for the API and PostgreSQL for the data. These are widely used, so another developer can maintain the code later.',
      },
      {
        q: 'Can you work on an existing application?',
        a: 'Yes. I start with a short paid audit, tell you honestly what is worth keeping, then quote the rest.',
      },
    ],
    related: ['/services/saas-development', '/services/custom-software-development', '/services/api-development'],
  },
  {
    section: 'services',
    slug: 'saas-development',
    crumb: 'SaaS development',
    serviceType: 'SaaS product development',
    title: 'Hire a SaaS Developer from India: MVP & SaaS Outsourcing',
    description:
      'Hire a freelance SaaS developer in India to build your multi-tenant product or MVP: subscriptions, Razorpay or Stripe billing, roles, admin and deployment.',
    label: 'Service · SaaS',
    h1: 'Your SaaS product, built *end* to end.',
    intro:
      'MVP development for startups, and multi-tenant SaaS with organisations, plans, subscriptions and billing, plus the admin you need to run it. I have shipped SaaS products on my own and as a team lead.',
    answer:
      'Pragnesh Kalotara builds SaaS products and MVPs as an independent SaaS developer in Ahmedabad, Gujarat, India. Client work includes TripKoz (school bus and fleet tracking SaaS with Razorpay subscriptions) and GenzKRP (a desktop tool licensed per user); BazaarTop, a paid marketplace, is a personal product.',
    problems: [
      'You have validated an idea and need a working first version, not a slide deck.',
      'An agency quoted a six-month timeline and a team you do not need yet.',
      'Your prototype works for one customer and breaks when you add the second.',
    ],
    offer: [
      'Organisations, users, roles and tenant isolation',
      'Plans, subscriptions and billing with signed, idempotent payment webhooks',
      'Onboarding, demo requests and transactional email',
      'An admin portal for customers, payments and support',
      'Monitoring, backups and a deploy you can repeat',
    ],
    capabilities: [
      'Multi-organisation SaaS with Razorpay billing and 689 automated backend tests (TripKoz)',
      'Payment flows where a repeated webhook is credited exactly once (BazaarTop, my own product)',
      'A licensing API that checks every sign-in against a paid subscription (GenzKRP)',
      'Tenant context derived from authenticated membership across 30+ modules (BeSecure, team project)',
    ],
    projects: ['tripkoz', 'bazaartop', 'genzkrp', 'besecure'],
    stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Razorpay / Stripe', 'Docker'],
    weeks: svc('web').weeks,
    faqs: [
      {
        q: 'Can one freelancer build an entire SaaS product?',
        a: 'A first version, yes. TripKoz, a multi-organisation SaaS with a web dashboard, an Android app and subscription billing, was built by me alone. As usage grows you may want a team; the code is written so that a team can take it over.',
      },
      {
        q: 'How long does a SaaS MVP take?',
        a: 'Most first versions take four to eight weeks. You see a live link every week, so you can cut or add features while it is still cheap to change.',
      },
      {
        q: 'I have no technical cofounder. Can you build my startup’s first version?',
        a: 'Yes. Many founders hire a developer for the first version as an alternative to finding a technical cofounder straight away. As a startup app developer in Ahmedabad, I build the MVP on a fixed quote, explain every technical decision in plain words, and leave code and documentation that a future team can take over.',
      },
      {
        q: 'How much does a SaaS MVP cost?',
        a: 'It depends on what the first version must do: the number of screens, user roles, billing, integrations and whether a mobile app is needed. Every MVP gets a fixed written quote within 48 hours of a free call, so the cost is agreed before any work starts.',
      },
      {
        q: 'Do you take equity instead of payment?',
        a: 'I work on a fixed quote paid in milestones: 30% to start, 40% at the halfway demo and 30% on launch.',
      },
    ],
    related: ['/services/web-application-development', '/services/api-development', '/faq'],
  },
  {
    section: 'services',
    slug: 'mobile-app-development',
    crumb: 'Mobile app development',
    serviceType: 'Mobile application development',
    title: 'Freelance Mobile App Developer for Hire, Remote from India',
    description:
      'Mobile apps from an independent mobile app developer in Gujarat: native Android in Kotlin with the API and admin behind it, and iOS planned per project.',
    label: 'Service · Mobile apps',
    h1: 'Mobile apps for people *on* the move.',
    intro:
      'Apps for drivers, parents, field staff and customers, with live location, push notifications and the backend that feeds them. Native Android in Kotlin today; iOS planned with you, project by project.',
    answer:
      `Pragnesh Kalotara is a freelance mobile app developer in Ahmedabad, Gujarat. His mobile work is native Android in Kotlin and Jetpack Compose, such as the TripKoz app that switches between a driver mode and a parent mode with live GPS. ${statusLine('tripkoz', 'Android app')} ${statusLine('tripkoz', 'iPhone app')}`,
    problems: [
      'Your drivers, staff or customers need it in their pocket, not on a desktop.',
      'You need live location, maps or offline use that a website cannot do well.',
      'You have a web app and want a mobile app on the same data.',
    ],
    offer: [
      'A native Android app in Kotlin and Jetpack Compose',
      'iOS planned per project: shared Kotlin code where it fits, or a specialist where it does not',
      'Push notifications, maps and live location',
      'The API and admin panel behind the app',
      'Play Store release under your own developer account',
    ],
    capabilities: [
      'One Android app that switches between Driver and Guardian mode by account role (TripKoz)',
      'Live GPS upload and broadcast over Socket.io and Redis',
      'Pre-trip checklists, passenger manifests and one-tap SOS',
      'A multi-module Kotlin app for teachers and parents (Vidyalay, in development)',
    ],
    projects: ['tripkoz', 'vidyalay'],
    stack: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Retrofit', 'Google Maps SDK', 'Firebase / FCM', 'Kotlin Multiplatform (iOS, in progress)'],
    weeks: svc('mobile').weeks,
    faqs: [
      {
        q: 'Do you build iOS apps?',
        a: `Yes, scoped project by project. My mobile work so far is native Android. ${statusText('tripkoz', 'iPhone app')} If you need iOS from day one, the quote says exactly how it will be built.`,
      },
      {
        q: 'How is a mobile app priced?',
        a: 'Every app is quoted on its scope: the screens, live tracking, payments, an admin dashboard and whether iOS is needed. You get a fixed written quote within 48 hours of a free call.',
      },
      {
        q: 'How do I get an app made for my business?',
        a: 'Start with a free call where you explain who will use the app and what they need to do. You get a written scope and a fixed quote within 48 hours, a working build to try every week, and the release under your own Play Store account. You work with one independent app developer the whole way through.',
      },
      {
        q: 'Can you turn my website into an app?',
        a: 'Yes, by building an app that uses the same backend. Wrapping a website in an app shell usually gives a poor experience and is often rejected by the stores, so I do not recommend it.',
      },
      {
        q: 'Should I build a progressive web app (PWA) or a native app?',
        a: 'A PWA is a website that installs to the home screen and can keep working offline. It is quicker to build and needs no app store, which suits internal tools, ordering and booking. A native app is the better choice for background location, like the TripKoz driver app, and heavy device use. I build both and suggest one after the free call.',
      },
      {
        q: 'Who publishes the app on the Play Store?',
        a: 'It is published under your own Google Play developer account. I handle the build, signing and listing, and you keep full ownership.',
      },
    ],
    related: ['/services/android-app-development', '/solutions/school-bus-tracking-software', '/services/api-development'],
  },
  {
    section: 'services',
    slug: 'android-app-development',
    crumb: 'Android app development',
    serviceType: 'Native Android app development',
    title: 'Android App Developer in Ahmedabad | Freelance Kotlin Developer',
    description:
      'Freelance Android app developer in Ahmedabad building native Kotlin apps with their backend: live GPS, push alerts, payments and Play Store release under your account.',
    label: 'Service · Android apps',
    h1: 'Native Android apps in *Kotlin,* built with their backend.',
    intro:
      'For apps that need the phone itself: GPS, maps, push notifications and quick screens for people working on the move. Native Kotlin and Jetpack Compose, with the API and admin panel built by the same developer.',
    opening:
      'Looking for an Android app developer in Ahmedabad? I am Pragnesh Kalotara, an independent developer who builds native Android apps in Kotlin and Jetpack Compose together with the API behind them — one person, no agency hand-offs. TripKoz, a school-bus tracking app with driver and guardian roles, is a recent example.',
    answer:
      'Pragnesh Kalotara is a freelance, independent Android developer in Ahmedabad, Gujarat, who builds native Android apps in Kotlin and Jetpack Compose. His TripKoz app gives school-bus drivers a checklist, a passenger manifest and the route, and gives parents a live map, from one app that switches mode by account role. ' +
      `${statusLine('tripkoz', 'Android app')} ${statusLine('vidyalay', 'Android app')}`,
    problems: [
      'Drivers, staff or customers need location, notifications or the camera, which a website handles poorly.',
      'An app built on a cross-platform wrapper feels slow or breaks after every update.',
      'You want the app and its backend from one person who understands both.',
    ],
    offer: [
      'A native Kotlin app with Jetpack Compose screens',
      'Hilt for dependency injection and a typed network layer with Retrofit',
      'Google Maps, live location and Firebase push notifications',
      'Maestro UI flows and Baseline Profiles where start-up speed matters',
      'Play Store build, signing and listing under your own developer account',
    ],
    capabilities: [
      'One app, two roles: a driver mode with pre-trip checklist, stop-by-stop manifest and SOS, and a parent mode with a live bus map and ETA (TripKoz)',
      'Live location sent from the driver’s phone and broadcast to parents over Socket.io and Redis (TripKoz)',
      'Baseline Profiles and Maestro test flows in the TripKoz Android build',
      'A 15-module Gradle project with its design system and network layer done, feature screens in progress (Vidyalay)',
    ],
    projects: ['tripkoz', 'vidyalay'],
    stack: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Retrofit', 'Google Maps SDK', 'Firebase Cloud Messaging', 'Maestro'],
    weeks: svc('mobile').weeks,
    faqs: [
      {
        q: 'Native Kotlin or a cross-platform app: which should I choose?',
        a: 'I build native Kotlin instead of Flutter or React Native. Native Kotlin gives direct access to location, background work and notifications, which tracking and field apps depend on. Flutter and React Native suit other apps; my mobile portfolio is native Android, so that is what I quote for.',
      },
      {
        q: 'Can the same code run on iPhone later?',
        a: `Partly. Kotlin Multiplatform can share business logic and, with Compose Multiplatform, screens. ${statusLine('tripkoz', 'iPhone app')} Whether it suits your app is settled in the quote.`,
      },
      {
        q: 'Can you build the backend for the app too?',
        a: 'Yes. The app, its API and the admin panel come from the same developer. For TripKoz I built both the Android app and the NestJS backend that sends the live location of the bus to parents, so one person answers for the whole path.',
      },
      {
        q: 'Who owns the Play Store listing and the code?',
        a: 'You do. The app is published under your own Google Play developer account. I handle the build, signing and listing, and you keep full ownership of the listing and the code.',
      },
    ],
    related: ['/services/mobile-app-development', '/solutions/school-bus-tracking-software', '/work/tripkoz'],
  },
  {
    section: 'services',
    slug: 'desktop-software-development',
    crumb: 'Desktop software',
    serviceType: 'Desktop application development',
    title: 'Desktop Software Developer: Windows Billing & Automation',
    description:
      'Custom Windows desktop software for billing, stock, automation and reports, with data kept on the PC or on a server, a one-click installer and auto-updates.',
    label: 'Service · Desktop software',
    h1: 'Windows software for counters and *back* *offices.*',
    intro:
      'Windows apps for counters, clinics and back offices: billing, stock, reports and automation. They install in one click, update themselves and keep their data on the PC or on a server, whichever suits the work.',
    answer:
      'Pragnesh Kalotara is a desktop software developer in Ahmedabad, Gujarat, who builds custom Windows software with Electron and Java. GenzKRP, a paid bulk-automation tool for bank staff, stores its working data on the PC. PharmaDesk, GST billing and batch-wise stock software for medical stores, uses a server database, and its current version needs internet for billing.',
    problems: [
      'Billing at the counter is slow, and customers wait while a screen loads.',
      'The ready-made software does not fit how you work, and nobody changes it for you.',
      'Staff repeat the same data entry on a portal hundreds of times a day.',
    ],
    offer: [
      'A Windows app with a one-click installer',
      'Billing, stock and reports tailored to your business',
      'Data stored on the PC or on a server, decided with you on the first call',
      'Backup and restore of the whole database, and automatic updates',
      'Admin and staff roles',
    ],
    capabilities: [
      'Keyboard-first GST billing with FEFO (first expiry, first out) stock allocation',
      'A local API inside the app, so the screen never talks to the database directly',
      'Bulk upload, approval and download from Excel against a government portal',
      'Licensing and auto-update for every installed copy',
    ],
    projects: ['pharmadesk', 'genzkrp', 'telep-ai'],
    stack: ['Electron', 'React', 'Java', 'SQLite', 'PostgreSQL', 'Auto-update'],
    weeks: svc('desktop').weeks,
    faqs: [
      {
        q: 'Can custom software work without internet access?',
        a: `It can, if it is designed for that. ${windowsStorage} Tell me whether billing must continue through an outage, and the design follows from that.`,
      },
      {
        q: 'How is desktop software priced?',
        a: 'It is quoted on scope: billing with GST, stock with batches and expiry, the number of user roles and reports. You get a fixed written quote within 48 hours of a free call.',
      },
      {
        q: 'Is there a yearly licence fee?',
        a: `Not for software I build for you: you pay for the build, the code is yours, and a care plan for updates and support is optional. ${existingProducts}`,
      },
    ],
    related: ['/solutions/pharmacy-management-software', '/services/custom-software-development', '/services/ai-development'],
  },
  {
    section: 'services',
    slug: 'custom-software-development',
    crumb: 'Custom software',
    serviceType: 'Custom software development',
    title: 'Custom Software Developer in Ahmedabad for Small Business',
    description:
      'Custom business software for small and mid-size companies: billing, operations, ERP-style modules and automation, built around your process by one developer.',
    label: 'Service · Custom software',
    h1: 'Software built around *how* you work.',
    intro:
      'When ready-made software forces you to change your process, custom software changes to fit it. Web, desktop or mobile, whichever suits the people who will use it every day.',
    answer:
      'Pragnesh Kalotara is an independent custom software developer in Ahmedabad, Gujarat. He builds operations software for schools, clinics, pharmacies, transport operators and bank branches, as web apps, Windows desktop apps or Android apps.',
    problems: [
      'Your business has outgrown spreadsheets and paper registers.',
      'Ready-made ERP or billing software is expensive, slow, or missing the one thing you need.',
      'Information is typed twice: once on paper, once on a portal.',
    ],
    offer: [
      'A written scope with screens, features, price and dates within 48 hours of the first call',
      'The right platform for each user: web for the office, Android for the field, desktop for the counter',
      'Roles, audit logs, reports and exports',
      'Data import from your existing Excel sheets',
      ownership,
    ],
    capabilities: [
      'ERP-style modules: admissions, fees, attendance, exams, library and transport (Vidyalay)',
      'Billing and stock with regulatory registers (PharmaDesk)',
      'Hospital front desk, OPD and bed management (Aarav Hospital)',
      'Quotation engines with PDF proposals (BAP-Tool, team project)',
    ],
    projects: ['vidyalay', 'pharmadesk', 'aarav-hospital', 'genzkrp'],
    stack: ['React', 'Node.js', 'NestJS', 'Electron', 'Kotlin', 'PostgreSQL'],
    weeks: '4–10',
    faqs: [
      {
        q: 'Custom software or ready-made software: which should I choose?',
        a: 'If a ready-made product fits 90% of your process at a fair yearly price, use it. Custom software pays off when your process is your advantage, when licence fees grow with every user, or when you need two systems to talk to each other.',
      },
      {
        q: 'Can you build an ERP or CRM for a small business?',
        a: 'Yes, as focused modules rather than a giant system: start with the two or three modules that cost you the most time, then add more. Vidyalay is an example of this approach for schools.',
      },
      {
        q: 'Are you a software development company?',
        a: 'No. I am an independent developer, not a software development company. If you are comparing software development companies in Ahmedabad, the difference is that you talk to the person who writes the code, and the quote has no sales or management layer in it.',
      },
      {
        q: 'Who can develop software for my business?',
        a: 'For a focused product, one experienced developer can: I have built school, hospital, pharmacy and fleet software on my own. My solo work includes inventory and billing software (PharmaDesk) and admin panels and dashboards (Vidyalay, TripKoz). As part of a team I have worked on IoT dashboards (Telep-Eco) and access control software (BeSecure). BazaarTop, a marketplace app, and Kirana Desk, which takes grocery orders from WhatsApp, are my own products.',
      },
      {
        q: 'Who owns custom software after development?',
        a: ownership,
      },
    ],
    related: ['/services/web-application-development', '/services/desktop-software-development', '/solutions/restaurant-pos-software', '/solutions/school-management-software'],
  },
  {
    section: 'services',
    slug: 'api-development',
    crumb: 'API & backend',
    serviceType: 'Backend and API development',
    title: 'Hire a Node.js Developer from India (Remote) | NestJS APIs',
    description:
      'Hire a remote Node.js and NestJS developer from India for REST APIs, payments, webhooks, queues and real-time backends — documented, tested and delivered in your own repository.',
    label: 'Service · Backend & APIs',
    h1: 'Node.js & NestJS *backends* and APIs.',
    intro:
      'APIs, access control, background jobs, and the links between your software and everyone else’s: payments, WhatsApp, voice calls and devices. I build new backends, and audit or rescue existing ones.',
    opening:
      'Hiring a Node.js developer from India usually means an agency bench. With me you hire the developer directly: I build and document your API in your repository, demo weekly, and invoice in INR, USD or EUR from Ahmedabad (IST), overlapping UK/EU hours and US mornings.',
    answer:
      'Pragnesh Kalotara is a freelance Node.js and NestJS developer in Ahmedabad, Gujarat, who builds backends, REST APIs and integrations, mostly on PostgreSQL. On his own he built the TripKoz API, with more than 30 modules. In employed team roles he worked on a platform for 5,000+ connected devices, a call centre on Twilio Voice and a multi-tenant access-control engine.',
    problems: [
      'The app in front looks fine, but the backend is slow, fragile or missing.',
      'You need payments, voice, chat or device data wired into your product.',
      'Nobody can explain who is allowed to see what.',
    ],
    offer: [
      'Documented REST APIs (OpenAPI / Swagger)',
      'Authentication, roles and tenant isolation',
      'Background jobs and queues',
      'Real-time updates over WebSockets or MQTT',
      'Integrations: Razorpay, Stripe, Twilio, FCM, Slack, Teams and IoT devices',
    ],
    capabilities: [
      'A NestJS API with more than 30 modules, live GPS and subscriptions, built alone (TripKoz)',
      'Signed payment webhooks that count a repeated message once, built alone (BazaarTop, my own product)',
      'Fast permission checks with explicit-deny rules (BeSecure, as team lead)',
      'WhatsApp orders and messages through BullMQ queues, with signed webhooks, built alone and tested in practice mode (Kirana Desk, my own product)',
      'Messages from 5,000+ connected devices over MQTT, shown on live dashboards (Telep-Eco, team project)',
    ],
    projects: ['tripkoz', 'bazaartop', 'kirana-desk', 'experiments', 'besecure', 'telep-eco'],
    stack: ['Node.js', 'NestJS', 'Express', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'Socket.io', 'MQTT'],
    weeks: svc('backend').weeks,
    faqs: [
      {
        q: 'Can you integrate my software with another system?',
        a: 'Usually, yes, if the other system has an API or a reliable export. I have integrated payment gateways, Twilio Voice, push notifications, Slack and Microsoft Teams, IoT devices over MQTT and a government web portal.',
      },
      {
        q: 'What happens if the other system sends the same message twice?',
        a: 'It is counted once. Payment gateways and messaging services repeat a message when they are not sure it arrived, so each one is stored with its own id and a repeat changes nothing. BazaarTop, my own product, credits its Razorpay payments this way.',
      },
      {
        q: 'Do you only build backends, or the frontend too?',
        a: 'Both. Backend is my core, and I build the React, Next.js, Android or desktop app on top of it, so one person is accountable for the whole product.',
      },
      {
        q: 'How do your hours overlap with the UK and the US?',
        a: 'I work in Indian time (UTC+5:30). UK and EU mornings fall in my afternoon, and US mornings fall in my evening, so a call is at a reasonable hour on both sides.',
      },
      {
        q: 'Do I own the code, and when do I get access to the repository?',
        a: 'The code is written in your own repository, so you have access from day one. The intellectual property is assigned to you in writing on the final payment.',
      },
      {
        q: 'Do you work for a fixed quote or by the hour?',
        a: 'A project gets a fixed written quote, paid in three milestones. For ongoing work you can book a set number of hours each week or a monthly retainer, agreed in writing.',
      },
      {
        q: 'Which of these projects did you build alone?',
        a: 'TripKoz, BazaarTop and Kirana Desk. BeSecure and Telep-Eco were built with colleagues while I was employed, and their case studies say what my part was. DataPilot, TelemetryOS and VoxDesk are personal reference builds with public code.',
      },
    ],
    related: ['/services/saas-development', '/services/web-application-development', '/services/ai-development'],
  },
  {
    section: 'services',
    slug: 'ai-development',
    crumb: 'AI & automation',
    serviceType: 'AI integration and business automation',
    title: 'AI Automation Developer: Chatbots, RAG & Workflow Tools',
    description:
      'AI integration and business automation: chat over your own documents, document extraction and scripts that remove repetitive portal work.',
    label: 'Service · AI & automation',
    h1: 'Automation that *removes* the repetitive work.',
    intro:
      'Most of the value is in the boring part: the clicks and copy-paste your staff repeat hundreds of times a day. I automate that first, and add AI where it genuinely helps.',
    answer:
      'Pragnesh Kalotara builds business automation and AI features from Ahmedabad, Gujarat. His GenzKRP tool, a paid Windows app that works like an RPA bot, lets bank staff process government portal records in bulk from Excel instead of one at a time. His AI work so far is document extraction and call summaries in his own reference builds, and AI drafting in a pre-launch marketplace.',
    problems: [
      'Staff enter the same data into a portal one record at a time.',
      'Answers are buried in PDFs, manuals and old emails.',
      'You want AI in your product but do not know where it is worth the cost.',
    ],
    offer: [
      'Bulk automation of repetitive portal and data-entry work',
      'Document reading and data extraction, checked against a schema',
      'Chat and search over your own documents, starting with a small proof of concept',
      'Scripts that connect the tools you already use',
      'A clear note on what each AI feature costs to run per month',
    ],
    capabilities: [
      'Bulk upload, approval and download of loan and claim records from Excel (GenzKRP)',
      'Invoice and PDF extraction with OCR and GPT-4o, validated against JSON schemas with a confidence score per field (DataPilot, personal reference build)',
      'Call transcription, GPT-4o call summaries and automatic support tickets on Twilio (VoxDesk, personal reference build)',
      'AI drafting with the Claude SDK behind a feature flag in a sponsorship marketplace (Velocity, my own product, pre-launch)',
      'Real-time AI video alerts from IP cameras with an Electron app (Telep-AI, team project)',
    ],
    projects: ['genzkrp', 'kirana-desk', 'experiments', 'velocity', 'telep-ai'],
    stack: ['OpenAI API', 'Claude SDK', 'Gemini', 'Twilio', 'Python', 'Node.js', 'Java'],
    weeks: svc('ai').weeks,
    faqs: [
      {
        q: 'Who can develop AI automation for my business?',
        a: 'A developer who understands both your process and the software around it. I start with the repetitive task that costs your staff the most time, automate it (with AI only where it helps), and measure the time saved before suggesting anything bigger.',
      },
      {
        q: 'Can AI be added to my existing software?',
        a: 'Usually, yes, through its API or database. I start by finding the one task where AI saves real time, build that, measure it, and only then suggest more.',
      },
      {
        q: 'Does AI write the code you deliver?',
        a: 'AI tools help with boilerplate and first drafts of tests. I design the system, write the important logic and read every line before it ships.',
      },
      {
        q: 'Do you do AI chatbot development?',
        a: 'Yes, as chat and search over your own documents, starting with a small proof of concept. My AI work so far is document extraction and call summaries in my own reference builds, so a chatbot starts small, is measured, and only then grows.',
      },
      {
        q: 'Is my data sent to an AI company?',
        a: 'Only if the feature needs it and you agree. I tell you which provider is used, what is sent and whether a self-hosted model is an option for sensitive data.',
      },
    ],
    related: ['/services/desktop-software-development', '/services/api-development', '/contact'],
  },

  {
    section: 'services',
    slug: 'ecommerce-website-development',
    crumb: 'E-commerce websites',
    serviceType: 'E-commerce website development',
    title: 'E-commerce Website Developer | Custom Online Stores for Brands',
    description:
      'Custom online stores in Next.js from an independent developer in Ahmedabad: product variants, cart, coupons, checkout, order tracking and an admin back office.',
    label: 'Service · E-commerce',
    h1: 'An online store that *you* own, not a marketplace.',
    intro:
      'For brands that sell through marketplaces, Instagram or WhatsApp and want a store of their own: products, cart, checkout, order tracking and a back office for stock, without handing a cut of every order to a marketplace.',
    answer:
      'Pragnesh Kalotara is an e-commerce website developer in Ahmedabad, Gujarat, who builds custom online stores in Next.js and TypeScript. His store for Ganga Dairy Farm, a ghee brand selling direct to consumers (D2C), has pack-size variants, coupons, COD or online checkout, 7-stage order tracking, batch-wise lab reports and an admin back office with 10 sections.',
    problems: [
      'Marketplaces take a large cut of every order and keep your customer data.',
      'Orders from Instagram and WhatsApp are tracked by hand, and stock is oversold.',
      'Buyers want proof of quality before they pay, and your current site cannot show it.',
      'Nobody can see revenue, low stock or top sellers without opening a spreadsheet.',
    ],
    offer: [
      'A product catalogue with variants (size, weight, pack), each with its own price, SKU and stock',
      'Cart, coupons, a free-shipping threshold and COD or online checkout',
      'Customer accounts with orders, addresses and order tracking',
      'An admin dashboard: revenue, orders, average order value, low stock and top sellers',
      'Inventory where every adjustment needs a reason and is logged',
      'The payment gateway and courier accounts opened in your name',
    ],
    capabilities: [
      'Pack sizes from 250 g to 1 kg with their own price, SKU and stock (Ganga Dairy Farm)',
      'Cancelling an order puts the stock back automatically, and every stock change is logged with a reason',
      'Batch-wise lab report search, so a buyer can check the batch they received',
      'Signed, idempotent Razorpay webhooks, so a payment is credited exactly once (BazaarTop, my own product)',
    ],
    projects: ['ganga-dairy', 'bazaartop'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'SQLite or PostgreSQL', 'Razorpay', 'Vercel'],
    weeks: '4–8',
    faqs: [
      {
        q: 'Custom online store or a hosted platform: which should I choose?',
        a: 'If a standard store that runs this week is enough, a hosted platform is quicker, and I will say so. A custom store makes sense when you need rules of your own (pack-size variants, batch reports, wholesale prices), want to own the code and the customer data, or want no monthly app fees. There are no WooCommerce builds in my portfolio: what I build is a custom online store.',
      },
      {
        q: 'Which payment gateway can my store use?',
        a: 'Razorpay is the gateway shown in my case studies (checkout, subscriptions and signed webhooks). I also connect Stripe, PayPal and Indian UPI gateways such as Cashfree, PhonePe and Paytm, scoped in the quote. The account is opened in your name, so payouts go straight to you. On Ganga Dairy Farm, online payment is simulated until the client connects their gateway.',
      },
      {
        q: 'Can the store handle cash on delivery and shipping?',
        a: 'Yes. Checkout offers COD or online payment, and each order stores a courier tracking number that the customer can see. Booking shipments automatically through a courier or shipping aggregator’s API is scoped and quoted separately.',
      },
      {
        q: 'Can I start with a small catalogue?',
        a: 'Yes. A store with ten products is the same build as one with a thousand: new products, sizes and prices are added from the admin panel, without new code.',
      },
    ],
    related: ['/work/ganga-dairy', '/services/website-development', '/services/api-development'],
  },
  {
    section: 'services',
    slug: 'appointment-booking-system-development',
    crumb: 'Booking systems',
    serviceType: 'Online appointment booking system development',
    title: 'Clinic Booking System Developer in India | Online Appointments',
    description:
      'Clinic appointment booking systems built in India: live slots, doctor schedules, breaks and holidays, and an admin dashboard — as built for Vedhasaya Pain & Spine Center.',
    label: 'Service · Booking systems',
    h1: 'Appointment booking that follows your *real* schedule.',
    intro:
      'For clinics, doctors, consultants, salons, coaches and co-working spaces that take bookings by phone and keep the diary on paper.',
    opening:
      'Clinics across India lose booked slots to phone-tag and no-shows. I build online booking systems that follow your real schedule — doctor timings, breaks, holidays — with reminders for patients and one clear day view for the front desk.',
    answer:
      'Pragnesh Kalotara builds online appointment booking systems in Ahmedabad, Gujarat. For Vedhasaya, a pain and spine clinic in the city, patients choose from the next 14 working days, the server checks every slot in Indian time, and the staff manage weekly schedules, breaks, holidays and appointments from an admin dashboard.',
    more: 'The patient side and the staff side are both described in the [Vedhasaya case study](/work/vedhasaya).',
    problems: [
      'Bookings come only by phone, and only during opening hours.',
      'Two customers turn up for the same slot.',
      'Staff keep the diary on paper, and nobody sees the week at a glance.',
      'Every caller has to be told about holidays and breaks.',
    ],
    offer: [
      'A booking page with live slot availability',
      'Weekly availability templates: shifts, slot length and breaks',
      'Holiday and slot blocking',
      'A questionnaire at booking and a confirmation screen with what to bring',
      'An admin dashboard with pending, confirmed, completed and cancelled bookings',
      'Confirmations and reminders by WhatsApp or email, sent from your own account',
    ],
    capabilities: [
      'Slot booking over the next 14 working days, skipping Sundays and holidays (Vedhasaya)',
      'Every slot checked on the server, in Indian time, before the booking is saved (Vedhasaya)',
      'Desk and room booking where PostgreSQL itself refuses overlapping bookings (a personal reference build)',
      'WhatsApp messages from a hospital’s own number, with a log and retry (Aarav Hospital)',
    ],
    projects: ['vedhasaya', 'experiments', 'aarav-hospital'],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Vercel'],
    weeks: '3–6',
    faqs: [
      {
        q: 'What happens when two people ask for the same slot at the same moment?',
        a: 'The first request the server saves gets the slot. The second person is told that the time has just been taken and sees the times that are still free. The decision is made on the server, because the page on a phone can be a few minutes old.',
      },
      {
        q: 'How are holidays and breaks handled?',
        a: 'Staff block a date once in the admin dashboard, and the booking page then offers no slots for that day. Breaks belong to the weekly schedule, so they are left out of every day by themselves.',
      },
      {
        q: 'Should I use a ready-made booking tool or a custom booking system?',
        a: 'If a ready-made scheduling tool fits how you work, it is cheaper, and I will tell you so. A custom system makes sense when the rules are your own (several doctors, rooms or branches, questionnaires, treatment pages), when you want your own branding and data, or when it must connect to software you already run.',
      },
      {
        q: 'Can patients book without creating an account?',
        a: 'Yes, if you want it that way. The booking page can ask for a name, a phone number and the questions your clinic needs, and nothing more. Patient accounts can be added when you need them, and are part of the quote.',
      },
      {
        q: 'Can it handle several doctors, rooms or branches?',
        a: 'Yes, as part of your build; Vedhasaya itself was made for one specialist. Each doctor, staff member, room or branch gets its own weekly template and blocked dates, and the server checks each request against them before it saves the booking.',
      },
      {
        q: 'Can customers pay when they book?',
        a: 'Yes, through a payment gateway opened in your name; Razorpay is the one in my shipped work. Payment at booking is optional and is set per service.',
      },
      {
        q: 'Does it send booking reminders?',
        a: 'Reminders by WhatsApp, SMS or email can be added. WhatsApp messages from a business’s own number are already part of my hospital work. Message fees are billed by the provider to your account.',
      },
    ],
    related: ['/work/vedhasaya', '/solutions/hospital-management-software', '/services/web-application-development'],
  },
  {
    section: 'services',
    slug: 'multilingual-website-development',
    crumb: 'Multilingual websites',
    serviceType: 'Multilingual website development',
    title: 'Multilingual Website Developer | Bilingual Gujarati & English',
    description:
      'Bilingual and multilingual websites with an admin panel for every language: Gujarati-first sites with English, Indian-script fonts that work and per-language SEO.',
    label: 'Service · Multilingual',
    h1: 'Websites in the language your *customers* read.',
    intro:
      'For temples, trusts, schools and businesses whose readers prefer Gujarati, Hindi or another language, with English alongside, and every language editable by your own team.',
    answer:
      'Pragnesh Kalotara builds bilingual and multilingual websites in Ahmedabad, Gujarat. His site for Shri Vadwala Mandir at Dudhrej Dham is Gujarati-first with English, and the temple team edits every section, from history to festivals to donations, in an admin panel. The Vidyalay school portal also supports Gujarati fonts.',
    problems: [
      'Most of your readers prefer Gujarati or Hindi, but your website is only in English.',
      'Indian-script text breaks on phones: missing fonts, boxes instead of letters, odd line breaks.',
      'Every change, in either language, needs a developer.',
      'You sell abroad and need the site in your buyers’ language as well as yours.',
    ],
    offer: [
      'Each page with its content in every language you choose',
      'An admin panel where your team edits each language without a developer',
      'Web fonts that render Gujarati, Hindi (Devanagari) and other Indian scripts correctly on phones',
      'A separate address for each language, with hreflang tags so search engines show each reader their own version',
      'Page titles and descriptions written for each language',
    ],
    capabilities: [
      'A Gujarati-first temple website with English: 10 public pages and an editor for every content type (Vadwala Mandir)',
      'Gujarati font support in a school management portal (Vidyalay)',
      'Per-page SEO, announcements and homepage banners managed from the admin',
      'Images uploaded from the admin and served through Cloudinary',
    ],
    projects: ['vadwala-dham', 'vidyalay'],
    stack: ['React', 'Vite', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    weeks: '3–6',
    faqs: [
      {
        q: 'Do you translate the content?',
        a: 'No. Translation should come from a native speaker on your side or a professional translator, especially for legal, medical or religious text. I build the site so every language can be filled in and edited, and untranslated pages can be held back so nothing half-done goes live.',
      },
      {
        q: 'Which languages can the website support?',
        a: 'Gujarati with English is in my shipped work. Hindi, Marathi and other Indian scripts use the same approach and need the right fonts. German, French, Spanish and other European languages use the Latin alphabet and need no special fonts. Right-to-left (RTL) languages such as Arabic and Urdu also need a mirrored layout, which is scoped and quoted separately.',
      },
      {
        q: 'Will Google show each visitor the right language?',
        a: 'Each language gets its own address and hreflang tags that tell search engines which version is which, so a search in Gujarati can land on the Gujarati page. Nobody can promise a ranking; the language setup can be promised.',
      },
      {
        q: 'Can a language be added later?',
        a: 'Yes, if the site is planned for it from the start: content is stored per language, so adding one later is translation work plus a font check, not a rebuild.',
      },
    ],
    related: ['/work/vadwala-dham', '/services/website-development', '/hire/freelance-developer-ahmedabad'],
  },

  // ── Industry solutions ───────────────────────────────────────────────────
  {
    section: 'solutions',
    slug: 'hospital-management-software',
    crumb: 'Hospital software',
    serviceType: 'Hospital management software development',
    title: 'Hospital Management Software Developer | Clinic & OPD Apps',
    description:
      'Custom hospital and clinic management software from Gujarat: reception, OPD queue, doctor appointment booking, prescriptions, bed board and vaccination schedules.',
    label: 'Solution · Healthcare',
    h1: 'Hospital software that *keeps* up with the OPD.',
    intro:
      'Reception, doctor screens, prescriptions, beds and follow-ups in one fast app that non-technical staff can use on a busy morning.',
    answer:
      'Pragnesh Kalotara builds custom hospital and clinic management software in Ahmedabad, Gujarat. He built the Aarav Hospital system for a children’s (pediatric) hospital (OPD queue, consultations, printable prescriptions, live bed board and the IAP vaccination schedule) and worked on an enterprise hospital management backend as part of a team.',
    problems: [
      'Paper OPD slips and doctors re-asking the same history.',
      'Vaccination and follow-up dates tracked in a notebook, so doses are missed.',
      'Nobody knows which beds are free without walking the ward.',
    ],
    offer: [
      'Patient registration and the OPD queue',
      'Doctor screen: vitals, history, diagnosis, prescription and follow-up',
      'Printable prescriptions',
      'Bed board with admit, shift and discharge',
      'Doctor appointment booking with live slot availability',
      'Doctors see only their own patients',
    ],
    capabilities: [
      'IAP immunisation schedule generated from the child’s date of birth',
      'Doctor appointment booking over the next 14 working days, with every slot checked on the server before it is saved (Vedhasaya, a pain and spine clinic)',
      'A performance pass that made every screen a single database round trip',
      'ACID transactions across intake, appointments and billing (team project)',
    ],
    projects: ['aarav-hospital', 'vedhasaya', 'hms-enterprise'],
    stack: ['React', 'Node.js', 'Express', 'NestJS', 'PostgreSQL'],
    weeks: '4–8',
    faqs: [
      {
        q: 'What technology is suitable for hospital software?',
        a: 'A relational database (PostgreSQL) for consistent records, a server that enforces who may see which patient, and a fast web interface for reception and doctors. The database should be hosted close to the hospital; one of the biggest speed gains on Aarav Hospital came from that alone.',
      },
      {
        q: 'Is patient data kept private?',
        a: 'Access is role-based and enforced on the server, so a doctor sees only their own patients. Hosting is in your own account. Specific legal compliance (for example under India’s DPDP Act) should be confirmed with your own adviser; I build the technical controls it requires.',
      },
    ],
    related: ['/services/appointment-booking-system-development', '/services/web-application-development', '/work/aarav-hospital', '/solutions/pharmacy-management-software'],
  },
  {
    section: 'solutions',
    slug: 'pharmacy-management-software',
    product: 'pharmadesk',
    crumb: 'Pharmacy software',
    serviceType: 'Pharmacy billing and stock software development',
    title: 'Pharmacy Software Developer in Gujarat | GST Billing & Expiry Alerts',
    description:
      'Pharmacy billing and stock software for medical stores in Gujarat: GST billing, batch-wise inventory, FEFO, expiry alerts and Schedule H registers, built by a developer in Ahmedabad.',
    label: 'Solution · Pharmacy',
    h1: 'Pharmacy billing that *catches* expiry early.',
    intro:
      'Fast GST billing at the counter, batch-wise stock, expiry alerts before stock goes bad and the registers the drug inspector asks for, in a Windows app for the counter PC.',
    opening:
      'Medical stores in Gujarat lose money quietly to expired stock and billing mistakes. PharmaDesk, my desktop billing and stock software for Indian medical stores, tracks batches and expiry so the counter team sees problems before they cost money.',
    answer:
      'Pragnesh Kalotara, a developer in Ahmedabad, Gujarat, built PharmaDesk, pharmacy management software for Indian medical stores with billing and pharmacy inventory. It does keyboard-first GST billing, batch-wise stock with FEFO allocation, expiry alerts, a Schedule H / H1 register, reports and one-click backup, with Admin and Cashier roles. The current version requires internet for billing.',
    more: 'Screens, stack and what is finished are in the [PharmaDesk case study](/work/pharmadesk).',
    problems: [
      'Expired stock is found only when it is too late to return.',
      'The billing software is slow at the counter, and support is hard to reach.',
      'Schedule H records are kept by hand.',
    ],
    offer: [
      'Point-of-sale GST billing with a keyboard-first flow',
      'Batch-wise stock with FEFO (first expiry, first out)',
      'Purchases, suppliers and expiry alerts',
      'Schedule H / H1 register',
      'Daily, GST and stock reports',
      'One-click backup and restore',
    ],
    capabilities: [
      'GST maths and FEFO allocation in one shared package used by screen and server',
      'A local API inside the app with roles enforced on the server side',
      'Tests that run against an in-memory PostgreSQL (PGlite)',
    ],
    projects: ['pharmadesk'],
    stack: ['Electron', 'React', 'TypeScript', 'Express', 'Drizzle ORM', 'PostgreSQL'],
    weeks: svc('desktop').weeks,
    faqs: [
      {
        q: 'How do I get pharmacy billing software made for my store?',
        a: 'Start with a free call where you show me your current billing and stock process. You get a written scope and fixed price within 48 hours, a working build to try every week, and the final software installed on your counter PCs.',
      },
      {
        q: 'Does it handle GST billing and the Schedule H register?',
        a: 'Yes. PharmaDesk makes GST bills at the counter, keeps a Schedule H / H1 register, and prepares GST returns with a Tally export. In a custom build, the registers and reports are the ones your store needs.',
      },
      {
        q: 'How does it track batches and expiry dates?',
        a: 'Stock is kept by batch, each with its expiry date. When you bill, the batch that expires first is used first (FEFO: first expiry, first out), and expiry alerts show the stock to act on.',
      },
      {
        q: 'Desktop or cloud: what happens if the internet goes down?',
        a: 'PharmaDesk is a mix of both: it runs on the counter PC, but each shop’s data lives in its own database on the server, so billing needs an internet connection. Offline billing would need a separate design, so if your store must keep billing through outages, say so on the first call.',
      },
      {
        q: 'Can we use PharmaDesk itself, or do you build a new one?',
        a: `PharmaDesk is an existing product that I run for medical stores, and a custom build starts from your own process. ${usingIt(getProject('pharmadesk'))} A custom build is quoted like any other project, and its code and accounts are yours.`,
      },
    ],
    related: ['/services/desktop-software-development', '/work/pharmadesk', '/solutions/hospital-management-software'],
  },
  {
    section: 'solutions',
    slug: 'school-management-software',
    crumb: 'School software',
    serviceType: 'School management software development',
    title: 'School Management Software Developer in India | ERP, Fees & Attendance',
    description:
      'Custom school management software for schools in India: admissions, student records, attendance, fees, exams, report cards and transport — built by an independent developer in Ahmedabad.',
    label: 'Solution · Education',
    h1: 'One portal that *runs* the school.',
    intro:
      'Admissions, attendance, fees, exams, timetable, library, transport and parent communication, with one login for the whole school and an app for teachers and parents that is in development.',
    opening:
      'Schools in India run on registers, spreadsheets and phone calls. I build school management software that puts admissions, attendance, fees, exams and parent communication in one portal — Vidyalay is a working example for admins, teachers and parents.',
    answer:
      'Pragnesh Kalotara, a developer in Ahmedabad, Gujarat, built Vidyalay, a school ERP and student information system with 33 modules and 150 documented API endpoints: admissions, attendance, fees with an optional payment gateway, exams and report cards, timetable, library, transport and messaging. ' + statusLine('vidyalay', 'Android app'),
    problems: [
      'Registers, spreadsheets and three separate apps that never agree.',
      'Fee reminders sent by hand.',
      'Report cards take a week every term.',
    ],
    offer: [
      'Students, guardians, staff and admissions with Excel import and export',
      'Attendance, leave requests and approvals',
      'Fee structures, online payments, receipts and dues',
      'Exams, marks, report cards, promotions and certificates',
      'Timetable, homework, circulars, library and transport',
      'Audit log of every change',
    ],
    capabilities: [
      'An OpenAPI-described API with 150 endpoints',
      'Multi-module Kotlin app for teachers and parents on the same API',
      'A transport routes module, alongside a separate live bus tracking product (TripKoz)',
    ],
    projects: ['vidyalay', 'tripkoz'],
    stack: ['React', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL', 'Kotlin'],
    weeks: svc('web').weeks,
    faqs: [
      {
        q: 'Can we start with only a few modules?',
        a: 'Yes, and it is usually the better choice. Most schools start with students, attendance and fees, then add exams, timetable and transport once staff are comfortable.',
      },
      {
        q: 'Can it replace our registers or the software we use now?',
        a: 'Yes. Students, guardians and staff can be imported in bulk from Excel, so registers only have to be typed into a sheet once. Moving data out of older software is quoted separately, once I have seen the data.',
      },
      {
        q: 'Can parents pay fees online with Razorpay?',
        a: 'Yes, as part of your build. Vidyalay has online fee payment through a gateway, switched off until a school connects one. Razorpay is the gateway I have connected in other products, and the account is opened in the school’s name.',
      },
      {
        q: 'Do parents get an app or a portal?',
        a: 'A portal today. It works on any phone browser, and a native Android app for teachers and parents is being built on the same API.',
      },
    ],
    related: ['/solutions/school-bus-tracking-software', '/services/web-application-development', '/work/vidyalay'],
  },
  {
    section: 'solutions',
    slug: 'school-bus-tracking-software',
    product: 'tripkoz',
    crumb: 'Bus & fleet tracking',
    serviceType: 'School bus and fleet tracking software development',
    title: 'School Bus Tracking App Developer | Live GPS Fleet Software',
    description:
      'School bus and fleet tracking software: route planning for the office and one Android app with driver and guardian modes, live GPS and boarding alerts. See TripKoz.',
    label: 'Solution · Transport',
    h1: 'School bus tracking: one app, two *roles.*',
    intro:
      'Transport software for schools and fleets: route and stop planning for the office, a checklist and passenger list for the driver, and a live map with arrival times and boarding alerts for parents.',
    answer: `Pragnesh Kalotara built TripKoz, a school bus and fleet tracking product: a NestJS API with 30+ modules, a Next.js console for the office and one Android app that opens in driver or guardian mode, depending on the account. The bus moves on the map in real time over Socket.io, and subscriptions are billed through Razorpay. ${statusLine('tripkoz', 'Android app')}`,
    more: 'What each person sees, screen by screen, is in the [TripKoz case study](/work/tripkoz).',
    problems: [
      'Parents phone the school because they do not know where the bus is.',
      'Drivers have no checklist and the office has no record of who boarded where.',
      'Routes and stops live in someone’s head.',
    ],
    offer: [
      'Route, stop and pickup-point planning with vehicle and driver assignment',
      'Driver mode: pre-trip checklist, stop-by-stop passenger list, route and SOS',
      'Guardian mode: live map, arrival time, boarding alerts, trip history and absence reporting',
      'Inspections, maintenance logs and safety reports',
      'Plans and billing for several schools or operators in one system',
    ],
    capabilities: [
      'Real-time location upload and broadcast with Socket.io and Redis',
      '689 automated backend tests in 53 test suites',
      'Baseline Profiles for a fast-starting Android app',
    ],
    projects: ['tripkoz', 'telep-eco'],
    stack: ['Kotlin', 'Jetpack Compose', 'Google Maps SDK', 'NestJS', 'Socket.io', 'Redis', 'PostgreSQL', 'Next.js'],
    weeks: svc('mobile').weeks,
    faqs: [
      {
        q: 'Do drivers and parents need two different apps?',
        a: 'No. TripKoz is one Android app with two modes. After sign-in, the role on the account decides whether it opens for a driver or for a guardian, so there is one app to install and update.',
      },
      {
        q: 'Is TripKoz on the Play Store?',
        a: `${statusText('tripkoz', 'Android app')} ${statusText('tripkoz', 'iPhone app')} You can ask to see the app on a free call.`,
      },
      {
        q: 'Can a school bus tracking system work in real time?',
        a: 'Yes. In TripKoz the driver’s phone uploads its location during a trip, the server broadcasts it over Socket.io, and parents see the bus move on the map with an updated arrival time.',
      },
      {
        q: 'Do we need GPS hardware in every bus?',
        a: 'No. TripKoz uses the driver’s Android phone. Dedicated GPS devices can usually be connected if you already have them; I have built device ingestion over MQTT before.',
      },
      {
        q: 'Can we use TripKoz itself instead of custom software?',
        a: `TripKoz is a product of its own, built to be subscribed to rather than rebuilt for each school. ${publicNote('tripkoz')} ${usingIt(getProject('tripkoz'))} Software built around your own process is quoted like any other project, and its code and accounts are yours.`,
      },
    ],
    related: ['/services/mobile-app-development', '/work/tripkoz', '/solutions/school-management-software'],
  },

  {
    section: 'solutions',
    slug: 'restaurant-pos-software',
    crumb: 'Restaurant POS',
    serviceType: 'Restaurant POS software development',
    title: 'Restaurant POS Software Developer in Ahmedabad | KOT & QR Ordering',
    description:
      'Custom restaurant POS software from a developer in Ahmedabad: table billing, KOT, live kitchen display, QR ordering from guests’ phones, GST bills and thermal printing.',
    label: 'Solution · Restaurants',
    h1: 'Restaurant POS that gets the order to the *kitchen* in a second.',
    intro:
      'Table billing, kitchen tickets, QR ordering and GST bills in one browser app that runs on the phones, tablets and PCs already in the restaurant.',
    opening:
      'I build custom restaurant POS software in Ahmedabad for cafés and restaurants that have outgrown generic billing apps. Aapnu Kathiyawad POS — table billing, KOT, a live kitchen screen and QR ordering — shows the system running in a real kitchen.',
    answer:
      'Pragnesh Kalotara builds custom restaurant POS software in Ahmedabad, Gujarat. His Aapnu Kathiyawad POS covers table billing with KOT, a live kitchen display, QR code ordering by guests without an app or login, four staff roles, GST invoices with a UPI QR, and printing straight to a LAN thermal printer over ESC/POS.',
    problems: [
      'Orders go from waiter to kitchen on paper, and tickets get lost.',
      'Guests wait for someone to come and take their order.',
      'The owner has no clear picture of daily sales, top dishes or GST.',
      'The billing system stops whenever the Wi-Fi drops.',
    ],
    offer: [
      'Table billing with KOT, discounts and cash, UPI, card, split or due payments',
      'A live kitchen display with a sound alert, Start → Ready → Served steps and late-order timers',
      'QR code ordering: guests order from their own phone and track the order',
      'Logins for owner, cashier, waiter and kitchen, each seeing only its own screens',
      'GST invoices with a UPI QR, printed by browser, from Android or on the shop’s LAN thermal printer',
      'Reports by day, hour, dish, payment method and GST rate, with CSV export and backups',
    ],
    capabilities: [
      'New kitchen tickets on screen within a second, and every screen reconnects by itself when the Wi-Fi drops',
      'Runs online, or on one computer in the restaurant that serves every device on the shop Wi-Fi',
      'The waiter’s phone rings when food is ready for their table',
      'Voids need a reason, so the owner sees what was cancelled and why',
    ],
    projects: ['aapnu-kathiyawad'],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'ESC/POS printing'],
    weeks: '4–8',
    faqs: [
      {
        q: 'Custom restaurant POS or a ready-made billing app: which should I choose?',
        a: 'If a ready-made app fits how you take orders and print bills, it is quicker to start with, and I will say so. A custom POS makes sense when your tables, kitchen steps, staff roles or reports do not fit it, or when you want to own the code and the data.',
      },
      {
        q: 'Can guests order with a QR code without downloading an app?',
        a: 'Yes. Each table gets its own QR code. Guests scan it, order from their phone without installing an app or signing in, and track the order, while the ticket goes straight to the kitchen display.',
      },
      {
        q: 'Does it print GST bills on my thermal printer?',
        a: 'Yes, once the printer is checked. GST invoices carry a UPI QR, and bills print through the browser, through the RawBT Android app, or straight to a LAN thermal printer over ESC/POS. The printer model is checked before the quote.',
      },
      {
        q: 'Does it suit a café, a cloud kitchen or several outlets?',
        a: 'Aapnu Kathiyawad is built for one restaurant, and a café uses the same screens. Several outlets with central menus and reports, or a cloud kitchen taking delivery-app orders, need extra work that is scoped and quoted separately; delivery-app orders depend on access to those apps’ partner APIs.',
      },
      {
        q: 'Can I see the POS working?',
        a: publicNote('aapnu-kathiyawad') + ' The case study shows what every screen does, and I can walk you through it on a free call.',
      },
    ],
    related: ['/work/aapnu-kathiyawad', '/services/custom-software-development', '/solutions/pharmacy-management-software'],
  },
  {
    section: 'solutions',
    slug: 'real-estate-website-development',
    crumb: 'Real-estate websites',
    serviceType: 'Real estate website development',
    title: 'Real Estate Website Developer | 3D Walkthroughs for Builders',
    description:
      'Real estate websites with a live 3D walkthrough of every flat: a floor picker with availability, room-by-room tours, floor plans and WhatsApp enquiries for builders.',
    label: 'Solution · Real estate',
    h1: 'Sell the flat *before* the site visit.',
    intro:
      'For builders and property developers launching a residential project, in Gujarat or abroad, who want buyers to walk through a home online before they visit.',
    answer:
      'Pragnesh Kalotara builds real estate websites with interactive 3D walkthroughs in Ahmedabad, Gujarat. On Aurra Green, a tower of 3 BHK flats in Vasna, buyers hover the tower to see each floor as available, booked or sold, then walk through a furnished flat in 3D, room by room, on a site with no server to run.',
    problems: [
      'Buyers cannot picture a flat from a brochure and a floor plan.',
      'Sales staff answer the same availability question on every call.',
      'Your project website looks like every other builder’s template.',
      'Buyers living abroad cannot visit before they decide.',
    ],
    offer: [
      'A tower or floor picker showing each flat as available, booked or sold',
      'A 3D virtual tour of each flat type, with furnished interiors',
      '2D floor plans, gallery, amenities, specifications and location',
      'A WhatsApp enquiry from every page',
      'Availability edited in one place, with no server to run',
    ],
    capabilities: [
      'The camera moves between rooms through real doorways, found by path-finding over a graph of the rooms',
      'A surrounding city, a dollhouse view and a switch between the two flats on each floor',
      '3D assets made by me: the tower, the furnished interiors and the city around it',
      'Interactive 3D viewers on fast, search-friendly pages (Allmarc Industries)',
    ],
    projects: ['aurra-green', 'allmarc'],
    stack: ['Three.js', 'JavaScript', 'HTML / CSS', 'GSAP', 'Static hosting'],
    weeks: '3–6',
    faqs: [
      {
        q: 'Can the website show the RERA number and approvals?',
        a: 'Yes. The RERA registration, approvals and disclaimers go on every page where they are required; you provide the numbers. On Aurra Green they are placeholders until launch.',
      },
      {
        q: 'Will the 3D walkthrough work on phones?',
        a: 'It is built to run on phones. Where a phone is too weak for the 3D scene, floor plans and images are shown instead; that fallback is part of every 3D site I quote.',
      },
      {
        q: 'Can you build a real estate website for a project in Dubai or elsewhere abroad?',
        a: 'Yes, remotely. The site is static, so it can be hosted close to your buyers. Content in Arabic needs a right-to-left layout, which is quoted separately. Aurra Green, the project in my portfolio, is in Ahmedabad.',
      },
      {
        q: 'Do you build property listing portals?',
        a: 'My shipped real-estate work is a project website for one builder. A listing portal with search, agents and lead management is a web application, and is scoped and quoted as one.',
      },
    ],
    related: ['/work/aurra-green', '/services/3d-website-development', '/services/website-development'],
  },

  // ── Hiring intent ─────────────────────────────────────────────────────────
  {
    section: 'hire',
    slug: 'freelance-developer-ahmedabad',
    crumb: 'Freelance developer in Ahmedabad',
    serviceType: 'Freelance software development',
    title: 'Freelance Full Stack Developer in Ahmedabad | Pragnesh Kalotara',
    description:
      'Hire a freelance developer in Ahmedabad directly: languages, availability, how the work runs, how you get a fixed quote and how to check me before you pay.',
    label: 'Hire · Ahmedabad & Gujarat',
    h1: 'Freelance Full Stack Developer in *Ahmedabad.*',
    intro:
      'Work directly with a freelance full stack developer in Ahmedabad: one accountable person for businesses here, in Gandhinagar and in the rest of Gujarat. Calls in Gujarati, Hindi or English, whichever suits you.',
    answer:
      `Pragnesh Kalotara is a freelance full-stack developer in Ahmedabad, Gujarat, and a software engineer with ${profile.yearsExperience} years of production experience, a team lead since 2025. You can hire him directly for websites, web applications, Android apps, Windows software and backends. The first 30-minute call is free, and a fixed written quote follows within 48 hours.`,
    more: 'I build any software, mobile app or website. Two examples are [native Android apps](/services/android-app-development) and [restaurant POS software](/solutions/restaurant-pos-software). If yours is something else, [tell me what you need](/contact).',
    problems: [
      'You need one good developer, and the quotes you get are for a whole team.',
      'You are worried about paying in advance and then hearing nothing.',
      'You want someone who understands how businesses in Gujarat work, and who answers the phone.',
    ],
    offer: [
      'A free first call on Google Meet or WhatsApp in Gujarati, Hindi or English',
      'A fixed written quote within 48 hours',
      'Payment in three milestones, never 100% upfront',
      'A live link every week',
      ownership,
    ],
    capabilities: [
      'In Ahmedabad: a booking system for a pain clinic and a 3D website for a tower of flats in Vasna',
      'In Gujarat: a website for a hotel and a resort in Surendranagar, and a catalogue site for a stone supplier',
      'Operations software for schools, a children’s hospital and medical stores',
      'Earlier on-site roles at product companies in Ahmedabad',
    ],
    projects: ['vedhasaya', 'aurra-green', 'president-hotel', 'krishna-stone', 'pharmadesk', 'aarav-hospital'],
    stack: ['React', 'Next.js', 'Node.js', 'NestJS', 'Kotlin', 'Electron', 'PostgreSQL'],
    weeks: '1–10',
    faqs: [
      {
        q: 'How do I check a freelance developer in Ahmedabad before I pay?',
        a: `Check what does not depend on trust: a work history with dates, public code, case studies that say who did what, and working software shown on a call. For me that means LinkedIn, GitHub, the case studies on this site and a free 30-minute video call. ${demoNote} Payment is split into three milestones, so you never pay 100% upfront.`,
      },
      {
        q: 'Which languages can we talk in?',
        a: 'Gujarati, Hindi or English, whichever suits you. Your first message can be in any of the three.',
      },
      {
        q: 'How are projects priced?',
        a: 'Every project is quoted on its scope after a free 30-minute call. You get a fixed written quote with screens, features and dates within 48 hours, and pay in three milestones.',
      },
      {
        q: 'Can I hire a software developer in Ahmedabad for a small business?',
        a: 'Yes. My client projects include a pain clinic, a hotel and resort, a stone supplier, billing software for medical stores and a children’s hospital. You talk to the developer who writes the code, and the scope starts with the part that costs you the most time.',
      },
      {
        q: 'Can I hire a developer without using Upwork?',
        a: 'Yes. You contact me directly by email, phone or WhatsApp, agree a written quote and pay in milestones. There is no platform fee on either side.',
      },
      {
        q: 'Can a business in Surat, Vadodara, Rajkot or Gandhinagar hire you?',
        a: 'Yes. I am based in Ahmedabad and work remotely by video call and WhatsApp as the web developer, website developer, mobile app developer or Android app developer for businesses in Surat, Vadodara, Rajkot and Gandhinagar.',
      },
      {
        q: 'Do you work as a MERN stack developer?',
        a: 'Yes. Vedhasaya, a clinic booking system for a pain and spine specialist in Ahmedabad, is a MERN app (MongoDB, Express, React and Node.js). For most business software I choose PostgreSQL instead (a PERN stack), with TypeScript from the database to the screen, so either way you get a full stack JavaScript and TypeScript developer.',
      },
      {
        q: 'Do you work only with clients in Ahmedabad?',
        a: 'No. I work with clients across Gujarat (Gandhinagar, Surat, Vadodara, Rajkot and smaller towns), the rest of India and abroad, all remotely by video call.',
      },
    ],
    related: ['/services/website-development', '/services/appointment-booking-system-development', '/hire/remote-developer-india', '/about'],
  },
  {
    section: 'hire',
    slug: 'remote-developer-india',
    crumb: 'Remote developer from India',
    serviceType: 'Remote software development',
    title: 'Hire a Remote Full-Stack Developer from India | Direct',
    description:
      'Hire an independent full-stack developer from India for your startup or business: fixed quotes in USD, EUR or INR, weekly demos and overlap with UK, EU and US hours.',
    label: 'Hire · International',
    h1: 'A remote developer from India, *without* the agency.',
    intro:
      'For founders and businesses in the UK, Europe, the US, the Middle East and Australia who want senior full-stack work from one person they can talk to directly.',
    answer:
      'Pragnesh Kalotara is an independent full-stack developer in Ahmedabad, India, who works remotely with clients abroad. He quotes and invoices in USD, EUR or INR, overlaps with UK and EU mornings and US evenings, and works in English. Projects run on a fixed quote, weekly demos and milestone payments.',
    more: 'If you only need a backend or an API, you can [hire a Node.js developer from India](/services/api-development) on the same terms.',
    problems: [
      'The local quotes are more than a first version should cost.',
      'You keep talking to a sales person instead of the developer.',
      'An earlier project went silent halfway, and you want to see progress every week.',
    ],
    offer: [
      'Video calls in your morning or evening (India is UTC+5:30)',
      'A fixed quote in USD, EUR or INR',
      'Milestone payments: 30% to start, 40% at the halfway demo, 30% on launch',
      'A live link every week and the code in your GitHub from day one',
      'Deployment to your cloud account, store listing or customers’ PCs',
      'An NDA signed before you share details, and the IP assigned to you on the final payment',
      'Payment by SWIFT bank transfer, PayPal or Payoneer, with a W-8BEN form for US clients',
    ],
    capabilities: [
      'SaaS products with subscription billing',
      'Backends and APIs for existing products',
      'Enterprise multi-tenant platforms, built as a team lead',
    ],
    projects: ['tripkoz', 'bazaartop', 'kirana-desk', 'besecure'],
    stack: ['React', 'Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    weeks: '3–10',
    faqs: [
      {
        q: 'Where can I hire a developer directly in India?',
        a: 'Directly from a developer’s own site, like this one, after checking their public work history and code. Hiring directly avoids platform fees and means you talk to the person writing the code.',
      },
      {
        q: 'Can I outsource app development to India from the UK, US, Canada, Australia, Germany or Dubai?',
        a: 'Yes. Businesses in the UK, the US, Canada, Australia, Europe (including Germany) and the Middle East (including Dubai) can hire an Indian developer directly, without an agency in between. I quote and invoice in USD, EUR or INR, and you get a weekly live link and the code in your own GitHub.',
      },
      {
        q: 'Is it safe to outsource software development to India?',
        a: 'It is safe when the protections do not depend on trust: a written scope, milestone payments instead of 100% upfront, the code in your own GitHub from day one and a live link every week. Check the developer’s public work history and code, and ask to see working software on a call, before you start.',
      },
      {
        q: 'How do I manage a remote developer in a different time zone?',
        a: 'India is UTC+5:30. I overlap with UK and EU mornings and US evenings, so you can have a call at a reasonable hour and see progress overnight. A weekly demo and a short written update keep everyone on the same page without daily meetings.',
      },
      {
        q: 'Offshore or nearshore development: which should I choose?',
        a: 'Nearshore means a developer in a neighbouring time zone; offshore means further away, such as India. Offshore works well when there is a few hours of overlap and progress is visible every week. If you need someone in your office or on your exact hours every day, nearshore is the better fit.',
      },
      {
        q: 'Are you an alternative to Upwork, Toptal or Fiverr?',
        a: 'Yes, in the sense that you hire me directly instead of through a marketplace: no platform fee, no bidding, and you talk to the person who writes the code. You check my work history and public code yourself and see working software on a call, which is the part those platforms do for you.',
      },
      {
        q: 'Which roles can I hire you for remotely?',
        a: 'As a remote full stack developer, software developer or software engineer; a remote web developer, frontend developer or backend developer; or a remote mobile app developer or Android developer; a part-time fractional CTO or tech lead; or for DevOps on the products I build. It is the same person either way, so the whole product stays consistent.',
      },
      {
        q: 'What can I outsource to you?',
        a: 'Mobile app and Android app development, web application and web portal development, website and 3D website development, SaaS, multi-tenant SaaS and MVP development, custom software and desktop application development, API, backend and frontend development (React and Node.js), admin dashboard development, AI integration and business process automation. Outsourcing any of these to me means a fixed quote, weekly demos and the code in your repository.',
      },
      {
        q: 'Are you an expert for hire in React, Node.js or Kotlin?',
        a: 'You can hire me for the tools I have shipped client work with: React, Next.js, Tailwind CSS, GSAP and Three.js; JavaScript, TypeScript, Node.js, NestJS, Express and Prisma; PostgreSQL, MongoDB and Redis, Socket.io; the MERN and PERN stacks; Kotlin and Jetpack Compose; Electron and Java; Razorpay; AWS and Docker. MQTT and Twilio come from team projects, and the OpenAI API from my own reference builds. Each is shown in a case study on this site.',
      },
      {
        q: 'Do you work as a white-label development partner or subcontract developer for agencies?',
        a: 'Yes, where the agency is open with its client about who builds what. The same terms apply: written scope, milestones and code in the client’s repository.',
      },
      {
        q: 'Can you build a GDPR-compliant or HIPAA-compliant app?',
        a: 'I build the technical controls that GDPR, HIPAA and similar laws expect: role-based access, data in your own cloud region, audit logs, and export or deletion of personal data. Legal compliance has to be confirmed by your own adviser, and I do not certify compliance such as SOC 2 or HIPAA.',
      },
      {
        q: 'Can I hire you part-time or on a monthly retainer?',
        a: 'Yes. Besides fixed-quote projects, you can book a set number of hours a week alongside your team, or a monthly retainer for ongoing development and support. The hours, response times and notice period are agreed in writing.',
      },
      {
        q: 'How do I pay a freelancer in India from abroad?',
        a: 'By international bank transfer (SWIFT), PayPal or Payoneer, against an invoice in USD or EUR. US clients get a signed W-8BEN form on request, which confirms my foreign status for their tax records.',
      },
      {
        q: 'Do you have an office abroad?',
        a: 'No. I work remotely from Ahmedabad, India, and say so up front.',
      },
    ],
    related: ['/hire/freelance-developer-ahmedabad', '/services/saas-development', '/services'],
  },
]

// ── What a buyer needs to decide ────────────────────────────────────────────
// For every page: my exact role, one real implementation example (a project id from
// projects.js plus what was built), the limits of the offer, the contact-form project type the
// "Discuss your project" button preselects, and optional extra sections for related services
// that do not have enough shipped work for a page of their own (see
// docs/seo/SERVICE-COVERAGE-MAP.csv). Every sentence here must be backed by a case study.
//   role     what I personally do on this kind of project
//   example  { project, text }: one shipped (or clearly labelled) implementation, or a list of them
//   limits   what is out of scope, said plainly
//   contact  one of the project types on the contact form
//   extra    [{ heading, text, items? }] sections shown after the proof
const decisions = {
  'services/website-development': {
    role: 'I plan the page structure, write the code, set up the search basics and deploy the site to your hosting account. Photos and copy come from you; anything still missing is marked as a placeholder until it arrives.',
    example: {
      project: 'president-hotel',
      text: 'An eight-page site for a city hotel and a highway resort in Surendranagar: rooms, dining, weddings and events, with booking forms that open WhatsApp already filled in. Built alone, by hand, in HTML, CSS and JavaScript.',
    },
    limits: [
      'I do not write long marketing copy or take product photographs.',
      'No WordPress or Wix builds: there are none in the portfolio, so I do not quote for them.',
      'Nobody can promise a ranking. The technical groundwork can be promised, and is.',
    ],
    contact: 'Website',
  },
  'services/3d-website-development': {
    role: 'I bring 3D into the browser: the scene assets where the site needs them (I made all of Aurra Green\'s), plus loading, lighting, camera paths, interaction, fallbacks and speed. If a project needs very detailed product models, a 3D artist is named in the quote.',
    example: {
      project: 'aurra-green',
      text: 'For a tower of 3 BHK flats in Vasna, Ahmedabad, with 3D assets I made myself: buyers hover the tower to see each floor as available, booked or sold, then walk through a furnished flat room by room. The camera moves through real doorways found by path-finding, in plain Three.js with no backend.',
    },
    limits: [
      '3D modelling only as part of a website I build, not as a standalone modelling, rendering or animation service.',
      'Scenes too heavy for a low-end phone are replaced there by an image or a short video.',
    ],
    contact: 'Website',
  },
  'services/frontend-development': {
    role: 'I build the screens and the code that talks to your API, and set up the build and deployment. On BeSecure I built dashboards as part of a team I led; that case study says which parts were mine.',
    example: {
      project: 'allmarc',
      text: 'A heavy-engineering company’s website: 237 pages generated from content files by a custom static generator, Three.js viewers for plant modules and chambers, GSAP scroll animation and instant search, served compressed from a small Node server.',
    },
    limits: [
      'I build from a design or a clear reference. I am not a brand or visual designer.',
      'A large design system for a big product team is better served by a dedicated frontend team.',
    ],
    contact: 'Web app / SaaS',
  },
  'services/web-application-development': {
    role: 'Database design, API, screens, deployment and handover, done alone on client projects. Enterprise platforms listed here, such as BeSecure, were team work that I led, and their case studies say so.',
    example: {
      project: 'vidyalay',
      text: 'Vidyalay runs a group of schools from one portal: admissions, attendance, fees, exams, timetable, library, transport and parent messaging, built for long days on modest PCs and weak internet. ' + statusLine('vidyalay', 'Android app'),
    },
    limits: [
      'If a platform needs a large team from day one, I say so before any payment.',
      'Servers, SMS and payment-gateway accounts are opened in your name, so their fees are billed to you directly.',
    ],
    contact: 'Web app / SaaS',
  },
  'services/saas-development': {
    role: 'Multi-tenant design, subscriptions and billing, roles, the admin console, deployment and handover. Product strategy and selling the product stay with you.',
    example: {
      project: 'tripkoz',
      text: 'TripKoz is a multi-organisation SaaS for school transport: plans and subscriptions billed through Razorpay, a demo-request funnel, onboarding for solo operators, a web console and one Android app for drivers and guardians, on one NestJS and PostgreSQL backend. ' + publicNote('tripkoz'),
    },
    limits: [
      'Marketing, pricing strategy and finding customers stay with you.',
      'I build to good security practice but do not certify compliance (for example SOC 2 or HIPAA).',
    ],
    contact: 'Web app / SaaS',
  },
  'services/mobile-app-development': {
    role: 'The app, its API and the admin panel, by one developer, with the Play Store release done in your own account.',
    example: {
      project: 'tripkoz',
      text: 'One Android app with two modes. Drivers get a pre-trip checklist, a stop-by-stop passenger manifest, turn-by-turn route and one-tap SOS; parents see the bus on a live map with an ETA to their stop and boarding alerts.',
    },
    limits: [
      'There is no released iOS app in the portfolio yet, so iOS work is scoped project by project.',
      'Store approval is decided by Google and Apple; I prepare the build and listing to their rules.',
    ],
    contact: 'Mobile app',
  },
  'services/android-app-development': {
    showUpdated: true,
    role: 'Kotlin app architecture, Compose screens, maps and notifications, and the backend the app talks to.',
    example: {
      project: 'tripkoz',
      text: 'The TripKoz Android app switches between a driver mode and a parent mode by account role. The driver’s phone uploads live location, which the NestJS backend broadcasts to parents over Socket.io and Redis.',
    },
    extra: [
      {
        heading: 'Working with an Android app developer in Ahmedabad',
        text: 'You deal with one developer, in Gujarati, Hindi or English. The [TripKoz case study](/work/tripkoz) shows one app with a driver mode and a guardian mode, and the [API and backend page](/services/api-development) covers the server side. [Tell me what your app has to do](/contact), and we start with the part your users need first.',
      },
    ],
    limits: [
      'No Flutter or React Native projects are in the portfolio, so I do not quote for them.',
      `${statusText('tripkoz', 'Android app')} The link is added to the case study once it is public.`,
    ],
    contact: 'Mobile app',
  },
  'services/desktop-software-development': {
    role: 'The Windows app, its installer and auto-update, the local database, and the online admin console where the business needs one.',
    example: {
      project: 'genzkrp',
      text: 'GenzKRP is a paid Windows tool for bank branch staff: bulk upload, approval and download of Kisan Credit Card loans and claims from Excel on a government portal, with maker and checker roles, a subscription check at sign-in and auto-update for installed copies.',
    },
    limits: [
      'Windows only: there are no macOS or Linux builds in the portfolio.',
      'Working through an internet outage is designed per project. The current version of PharmaDesk cannot do it.',
    ],
    contact: 'Desktop software',
  },
  'services/custom-software-development': {
    role: 'Working out the process with you, then building and deploying the software that fits it: web, desktop or both.',
    example: {
      project: 'aapnu-kathiyawad',
      text: 'A point of sale for one restaurant: table billing, kitchen tickets on a live kitchen screen, QR ordering by guests from their own phones, GST bills with a UPI QR, and printing straight to the shop’s thermal printer.',
    },
    limits: [
      'Ready-made accounting such as Tally is usually better than a custom ledger; I say so when it is.',
      'Data migration from old systems is quoted separately, once I have seen the data.',
    ],
    extra: [
      {
        heading: 'Taking over unfinished or existing software',
        text: 'If another developer started the project, I begin with a short paid audit: what runs, what is safe to keep, what needs rewriting and what finishing it costs. You get that in writing before deciding anything else. After launch, an optional monthly care plan covers updates, backups, small changes and monitoring.',
      },
    ],
    contact: 'Not sure yet',
  },
  'services/api-development': {
    showUpdated: true,
    role: 'API design, authentication and roles, queues, real-time updates and third-party integrations, with documentation so other developers can build on it. Client work I do alone; the team projects on this page were built with colleagues while I was employed, and each case study states my part.',
    example: {
      project: 'bazaartop',
      text: 'BazaarTop, my own product, moves a seller up the board only when a signed Razorpay webhook arrives. The signature is checked on the raw request, and the payment and the total are updated in one database transaction, so a repeated delivery is credited once.',
    },
    extra: [
      {
        heading: 'When you hire a Node.js developer from India',
        text: 'Not every backend on this page was solo work. BeSecure and Telep-Eco were built with colleagues while I was employed, and the [case studies](/work) say which part was mine. Working hours and payment from abroad are on the [remote developer page](/hire/remote-developer-india), or [tell me about your API](/contact).',
      },
      {
        heading: 'Public code you can open',
        text: 'Two of my personal reference builds show how I put a backend together. They are small, not client work and not load-tested:',
        items: [
          `[TelemetryOS](${repos.TelemetryOS}): device messages over MQTT and Kafka, a rule engine, anomaly detection and live alerts`,
          `[VoxDesk](${repos.VoxDesk}): phone calls through Twilio, with transcription, a summary and an automatic support ticket`,
        ],
      },
      {
        heading: 'Payments, webhooks and integrations I have wired up',
        text: 'Integration work is quoted as part of the backend, based on what has actually been connected before:',
        items: [
          'Razorpay subscriptions and payments (TripKoz for a client; BazaarTop, my own product) and Razorpay Route payouts (Velocity, my own product, pre-launch)',
          'Stripe, PayPal and UPI payment integration through Cashfree, PhonePe or Paytm, with the account in your name',
          'WhatsApp orders, a shared inbox and order updates over the WhatsApp Cloud API, tested in practice mode (Kirana Desk, my own product)',
          'Slack and Microsoft Teams notifications from a helpdesk (team project)',
          'WhatsApp Cloud API messages from a hospital app (Aarav Hospital)',
          'MQTT device data and WebSocket dashboards (Telep-Eco, team project)',
        ],
      },
    ],
    limits: [
      'I do not build or maintain a CRM product such as Salesforce or Zoho; I connect your software to one through its API.',
    ],
    contact: 'API / backend',
  },
  'services/ai-development': {
    role: 'I build the software around the model: inputs, validation, logging, costs and the screen people use. I do not train models.',
    example: {
      project: 'genzkrp',
      text: 'Bank branch staff entered hundreds of crop-loan records one at a time on a slow government portal. GenzKRP uploads, approves and downloads them in bulk from Excel, with maker and checker roles. It is rule-based automation, not AI, and it is where most of the time savings in this kind of work come from.',
    },
    extra: [
      {
        heading: 'Public code you can open',
        text: 'Both reference builds named on this page are on GitHub. They are small, not client work and not load-tested:',
        items: [
          `[DataPilot](${repos.DataPilot}): invoices and PDFs read with OCR and GPT-4o, checked against a schema, with a confidence score for every field`,
          `[VoxDesk](${repos.VoxDesk}): phone calls through Twilio, transcribed, summarised and turned into a support ticket`,
        ],
      },
      {
        heading: 'AI agents and tool use',
        text: 'The closest shipped evidence is DataPilot, a personal reference build. It reads invoices and PDFs with OCR and GPT-4o, checks the result against a JSON schema and gives every field a confidence score, so a person can see which values to check before they are used. Velocity, my own pre-launch marketplace, uses the Claude SDK for drafting behind a feature flag. Kirana Desk, my own product, goes furthest: its AI reads a grocery order written on WhatsApp in Gujarati, Hindi, Marathi or English and drafts it, while fixed rules on the server decide prices, stock and status, and a person can take over the chat at any moment. It has been tested in practice mode, not yet with a live shop number. None of them is an autonomous agent acting on its own in production, and I describe them only as what they are.',
      },
      {
        heading: 'Calling and voice',
        text: 'VoxDesk (personal reference build) takes phone calls through Twilio, transcribes them live, writes a GPT-4o summary and opens a support ticket. I have not shipped an autonomous voice agent that holds a phone conversation by itself.',
      },
      {
        heading: 'n8n and workflow automation',
        text: 'There are no n8n workflows in the portfolio. The automation so far is written in code: GenzKRP, a helpdesk that posts to Slack and Teams, and scheduled jobs. If you already run n8n, I can build the API endpoints and webhooks it calls.',
      },
    ],
    limits: [
      'No document-chat (RAG) system is in the published portfolio yet. It is quoted as new work and starts with a small proof of concept on your own documents.',
      'I tell you which AI provider a feature uses, what data is sent and roughly what it costs to run each month.',
    ],
    contact: 'AI feature',
  },
  'services/ecommerce-website-development': {
    role: 'The store, the admin back office, the database, checkout and deployment, built alone. Product photos and descriptions come from you, and the payment-gateway and courier accounts are opened in your name.',
    example: {
      project: 'ganga-dairy',
      text: 'A Next.js 14 store and back office for a ghee brand, in one TypeScript app with 26 database models: pack-size variants, coupons, COD or online checkout, 7-stage order tracking and batch-wise lab reports. Online payment is simulated until the client connects their gateway.',
    },
    limits: [
      'No WooCommerce or Magento builds are in the portfolio: what I build is a custom online store.',
      'Marketplace listings, product photography and ads stay with you or your agency.',
    ],
    contact: 'Website',
  },
  'services/appointment-booking-system-development': {
    showUpdated: true,
    role: 'The booking rules, the server checks that enforce them, the booking screens and the admin dashboard, built alone.',
    example: {
      project: 'vedhasaya',
      text: 'A clinic website and outpatient booking system for a pain and spine specialist in Ahmedabad: 14 working days of live slots, weekly shift templates, holiday blocking, a booking questionnaire and an admin dashboard, with a CMS for treatments, FAQs and SEO.',
    },
    extra: [
      {
        heading: 'Choosing a clinic booking system developer in India',
        text: 'Booking is often the first part of something larger. If the same clinic also needs an OPD queue, prescriptions or a bed board, see [hospital management software](/solutions/hospital-management-software). If appointments are enough, [send me your timings](/contact): doctors, breaks and holidays are all I need to start.',
      },
    ],
    limits: [
      'Video consultations and telemedicine are not in the portfolio.',
      'Two-way sync with Google or Outlook calendars is scoped and quoted per project.',
    ],
    contact: 'Web app / SaaS',
  },
  'services/multilingual-website-development': {
    role: 'The site, the admin panel, the fonts and the language structure. Translation comes from you or a translator; I do not translate.',
    example: {
      project: 'vadwala-dham',
      text: 'A Gujarati-first website, with English, for Shri Vadwala Mandir at Dudhrej Dham: history, the Acharya Parampara, festivals, Gaushala, donations and Dhaja booking, with an admin screen for every content type and per-page SEO.',
    },
    limits: [
      'I do not translate or proofread content in any language.',
      'Right-to-left layouts (Arabic, Urdu, Hebrew) are not in the portfolio yet and are scoped separately.',
    ],
    contact: 'Website',
  },
  'solutions/hospital-management-software': {
    role: 'Aarav Hospital was built alone for a children’s hospital. HMS Enterprise was team work, where I contributed to the backend.',
    example: {
      project: 'aarav-hospital',
      text: 'Aarav Hospital’s app runs reception, the OPD queue, doctor consultations, prescriptions, the bed board and the full child vaccination schedule, and is kept fast and simple for busy front-desk staff.',
    },
    limits: ['I do not provide medical device integration or certify regulatory compliance.'],
    contact: 'Web app / SaaS',
  },
  'solutions/pharmacy-management-software': {
    showUpdated: true,
    role: 'PharmaDesk was designed, built and is run by me: the Windows app each store installs and the web console that manages every shop.',
    example: {
      project: 'pharmadesk',
      text: 'Each medical store installs a Windows app for GST billing, batch-wise stock and expiry alerts, connected to a server database; every shop is managed from one web console.',
    },
    extra: [
      {
        heading: 'Hiring a pharmacy software developer in Gujarat',
        text: 'I work from Ahmedabad and talk with store owners in Gujarati, Hindi or English. What PharmaDesk does today is in the [PharmaDesk case study](/work/pharmadesk). If your store needs something different, [tell me how your counter works](/contact) and I quote a custom build.',
      },
    ],
    limits: ['The current version of PharmaDesk cannot bill without internet. Offline billing would need a separate design, quoted separately.'],
    contact: 'Desktop software',
  },
  'solutions/school-management-software': {
    showUpdated: true,
    role: 'Vidyalay is built alone: database, API, web portal and the Android app now in development.',
    example: {
      project: 'vidyalay',
      text: 'One portal for a group of schools: admissions, attendance, fees (with an optional payment gateway), exams and report cards, timetable, library, transport and parent messaging, with an audit log of every change.',
    },
    extra: [
      {
        heading: 'Fees and receipts',
        text: 'Vidyalay keeps fee structures, payments, receipts and dues in one place, so the office can see who still has to pay. Online payment is built in and switched off by default: a school turns it on with a payment gateway account in its own name.',
      },
      {
        heading: 'Transport, with live bus tracking',
        text: 'Vidyalay has a transport routes module. For a live map, arrival times and boarding alerts there is TripKoz, a separate product. See [school bus tracking software](/solutions/school-bus-tracking-software) or the [TripKoz case study](/work/tripkoz).',
      },
      {
        heading: 'Moving from registers and Excel',
        text: 'Students, guardians and staff are imported in bulk from Excel, and can be exported the same way. Paper registers are typed into a sheet first. Data from older software is looked at before it is quoted.',
      },
      {
        heading: 'Training and support after launch',
        text: 'Your staff can try the software every week while it is built, so launch day is not their first look at it. The training they need is agreed in the quote. Fixes are free for the first 30 days after launch, and an optional monthly care plan covers updates, backups and small changes.',
      },
    ],
    limits: [`Vidyalay’s web portal is the finished part. ${statusText('vidyalay', 'Android app')}`],
    contact: 'Web app / SaaS',
  },
  'solutions/school-bus-tracking-software': {
    role: 'TripKoz is built alone: backend, web console, and the Android app for drivers and guardians.',
    example: {
      project: 'tripkoz',
      text: 'The office plans routes and stops and assigns drivers and vehicles; drivers run a pre-trip checklist and a passenger list; parents watch the bus arrive on a live map and get boarding alerts.',
    },
    limits: ['GPS comes from the driver’s phone. Hardware trackers installed in the bus are integrated case by case and quoted separately.'],
    contact: 'Mobile app',
  },
  'solutions/restaurant-pos-software': {
    showUpdated: true,
    role: 'Aapnu Kathiyawad POS was built alone: billing, the kitchen display, QR ordering, printing and reports.',
    example: {
      project: 'aapnu-kathiyawad',
      text: 'A point of sale for one restaurant, opened in a browser on any phone, tablet or PC in the shop: 14 screens from billing to the QR menu, four staff roles and three ways to print a bill. ' + publicNote('aapnu-kathiyawad'),
    },
    extra: [
      {
        heading: 'Choosing a restaurant POS software developer in Ahmedabad',
        text: 'Ask to see the billing, the kitchen screen and a printed bill before you decide. The [Aapnu Kathiyawad case study](/work/aapnu-kathiyawad) describes each of them. Then [tell me how your counter and kitchen work](/contact), in Gujarati, Hindi or English.',
      },
    ],
    limits: [
      'Orders from food-delivery apps are not integrated in the portfolio; they depend on each app’s partner access.',
      'Raw-material inventory and recipe costing are scoped separately.',
    ],
    contact: 'Web app / SaaS',
  },
  'solutions/real-estate-website-development': {
    role: 'The 3D experience, the 3D assets, the code and the deployment. Project details, approvals and photos come from the builder.',
    example: {
      project: 'aurra-green',
      text: 'A marketing site for 12 flats on 6 floors in Vasna, Ahmedabad: a floor picker on the tower render, a furnished 3D walkthrough in golden-hour light, 2D plans and WhatsApp enquiries. The RERA number and availability are placeholders until launch.',
    },
    limits: [
      'Print brochures and architectural renders for print are not offered.',
      'Listing portals, CRM and lead management are quoted as web applications.',
    ],
    contact: 'Website',
  },
  'hire/freelance-developer-ahmedabad': {
    role: 'You hire me directly: one developer from the first call to launch, with no agency or marketplace in between.',
    example: [
      {
        project: 'vedhasaya',
        text: 'The website and booking system of a pain and spine clinic in Ahmedabad. Patients pick a free slot; the staff set the weekly schedule, breaks and holidays.',
      },
      {
        project: 'aurra-green',
        text: `A 3D website for a tower of flats in Vasna, Ahmedabad. ${statusText('aurra-green', 'Launch')} ${statusText('aurra-green', 'Availability and RERA number')}`,
      },
      {
        project: 'president-hotel',
        text: 'Elsewhere in Gujarat: one website for a hotel and a resort in Surendranagar, with booking enquiries that land on WhatsApp.',
      },
    ],
    extra: [
      {
        heading: 'What is agreed in writing',
        text: 'The quote is a document, not a number on WhatsApp. It covers:',
        items: [
          'The scope: screens, features, price and dates',
          'Three milestones: 30% to start, 40% at the halfway demo, 30% on launch',
          'Intellectual property assigned to you on the final payment, and an NDA before you share details if you ask',
          'Invoices in INR, or USD and EUR for clients abroad, paid by SWIFT bank transfer, PayPal or Payoneer',
          '30 days of free fixes after launch, then an optional monthly care plan',
        ],
      },
    ],
    limits: ['I work from a home studio, not an office open to visitors.'],
    contact: 'Not sure yet',
  },
  'hire/remote-developer-india': {
    role: 'A direct contract with the developer who writes the code, from Ahmedabad, India, with no agency layer.',
    example: {
      project: 'tripkoz',
      text: 'A complete SaaS product, web console, Android app and backend, built and documented by one developer, with the code in the client’s repository.',
    },
    limits: ['No office or legal entity outside India; I work remotely and say so up front.'],
    extra: [
      {
        heading: 'Hiring from abroad: working hours by region',
        text: 'Businesses and companies in these countries can use offshore software development in India and hire an Indian developer directly, without an agency in between. India is UTC+5:30 all year, with no daylight saving, so the overlap stays predictable:',
        items: [
          'USA and Canada: your morning is my evening, and progress lands while you sleep',
          'UK and Ireland: your morning is my afternoon',
          'Germany, France, the Netherlands, Switzerland, Sweden, Norway, Denmark and the rest of Europe: your morning is my afternoon',
          'UAE (including Dubai), Saudi Arabia and Qatar: one and a half to two and a half hours apart, so most of the working day overlaps',
          'Singapore: two and a half hours ahead of India, so most of the working day overlaps',
          'Australia and New Zealand: your afternoon is my morning',
          'South Africa: three and a half hours behind India, so most of the working day overlaps',
        ],
      },
      {
        heading: 'Data protection by region',
        text: 'A compliant app or software product starts with the technical controls these laws expect, and those are what I build: role-based access, data hosted in your own cloud account and region (data residency), audit logs, encryption in transit, and export or deletion of a person’s data on request. Whether your product complies is confirmed by your own legal adviser; I do not certify compliance (for example SOC 2 or HIPAA).',
        items: [
          'European Union: the GDPR, with data kept in an EU region',
          'United Kingdom: the UK GDPR and the Data Protection Act 2018',
          'USA: HIPAA for health data, and state privacy laws such as California’s CCPA',
          'Canada: PIPEDA',
          'Australia: the Privacy Act 1988',
          'Singapore: the PDPA',
          'UAE and Saudi Arabia: each country’s Personal Data Protection Law (PDPL)',
          'South Africa: POPIA',
          'India: the Digital Personal Data Protection (DPDP) Act 2023',
        ],
      },
    ],
    contact: 'Not sure yet',
  },
}

// ── The part only that page has ─────────────────────────────────────────────
// Shown between "What you get" and the proof, or after the proof with `after: true`. Each one is a
// section with a heading (`label`, `title`, `intro`), and then one of:
//   items    cards: { title, text, rows: [[name, value]], list: [line], note, link: { to, label } };
//            with `example: true` the text sums the rows up, so it comes after them
//   steps    the same cards in a fixed order, numbered; `seen` names the project behind the step
//   table    { head, rows }: a plain table under the heading
//   project  a project id: what is finished today, and the honest next step (statusOf, caseAction)
// `close` is a sentence under the cards. {availability} in a text becomes the note from site.js for
// the day the page is opened. Made-up examples must say that they are made up.
const check = (key) => {
  const c = verifyChecks.find((x) => x.key === key)
  return { title: c.title, text: c.text, link: { to: verifyLinks[key], label: c.cta } }
}
const guides = {
  'services/website-development': [
    {
      label: 'Which one do you need',
      title: 'Small site, catalogue or *booking* *system?*',
      intro: 'The difference is what a visitor can do on the page and what has to run behind it. That decides the work, so it decides the quote.',
      items: [
        {
          title: 'Small website',
          text: 'Tells people who you are, what you offer and how to reach you.',
          rows: [
            ['A visitor can', 'read about you, look at photos and send an enquiry that opens in WhatsApp'],
            ['Behind it', 'plain files on your hosting account, no database'],
            ['It fits when', 'what you offer fits on a few pages and changes a few times a year'],
            ['The scope grows with', 'more pages or languages, more animation, and photos or text that still have to be made'],
          ],
          link: { to: '/work/president-hotel', label: 'President Hotel & Resort: eight pages' },
        },
        {
          title: 'Product catalogue',
          text: 'Shows what you sell, with a page for every product.',
          rows: [
            ['A visitor can', 'browse products and their uses, then ask for a quote by WhatsApp, phone or email'],
            ['Behind it', 'one product list that all the pages are made from, so adding a product is one edit'],
            ['It fits when', 'buyers ask “do you have this?” before they ask for the price'],
            ['The scope grows with', 'more products and categories, search and filters, a list that changes often, or a screen where your staff edit it'],
          ],
          link: { to: '/work/krishna-stone', label: 'Krishna Stone Suppliers: a catalogue site' },
          note: statusText('krishna-stone', 'Catalogue'),
        },
        {
          title: 'Booking system',
          text: 'Takes an appointment, checks it and puts it in your diary.',
          rows: [
            ['A visitor can', 'see which times are free and book one'],
            ['Behind it', 'a server, a database and a sign-in for your staff, who set hours, breaks and holidays'],
            ['It fits when', 'the phone rings for appointments all day, or after you have closed'],
            ['The scope grows with', 'more doctors, rooms or branches, reminders, payment at booking, or records to move from an old system'],
          ],
          link: { to: '/work/vedhasaya', label: 'Vedhasaya: a pain clinic in Ahmedabad' },
        },
      ],
      close: 'Booking systems have [a page of their own](/services/appointment-booking-system-development), which shows how holidays and two people asking at once are handled.',
    },
  ],
  'services/api-development': [
    {
      label: 'An integration, step by step',
      title: 'How two systems get *connected.*',
      intro: 'A payment, a message or a reading from a device goes through the same six steps. Each one names a project where I have done it.',
      steps: [
        {
          title: 'Agree what each side sends',
          text: 'The fields, the errors and who starts the conversation are written down as an OpenAPI description, so both sides work from the same page.',
          seen: 'Vidyalay: 150 documented endpoints, built alone',
        },
        {
          title: 'Decide who may call it',
          text: 'Sign-in, roles and which customer the data belongs to are checked on the server, for every request.',
          seen: 'BeSecure: the access-control engine, as team lead',
        },
        {
          title: 'Check the sender',
          text: 'A payment webhook is accepted only if its signature fits the exact message that arrived.',
          seen: 'BazaarTop: my own product',
        },
        {
          title: 'Count it once',
          text: 'The same message can arrive twice. The payment and the total change together in one database transaction, so a repeat changes nothing.',
          seen: 'BazaarTop: my own product',
        },
        {
          title: 'Answer fast, work later',
          text: 'Slow work, such as sending a batch of messages or writing a report, goes into a queue, so the other system gets its reply at once.',
          seen: 'Kirana Desk: BullMQ queues, my own product',
        },
        {
          title: 'Log, retry, hand over',
          text: 'What was sent is logged and can be sent again. You get the documentation, and the code in your own repository.',
          seen: 'Aarav Hospital: WhatsApp log and retry, built alone',
        },
      ],
    },
  ],
  'services/appointment-booking-system-development': [
    {
      label: 'The hard parts',
      title: 'Holidays, breaks and two people *at* *once.*',
      example: true,
      intro: 'Most of the work in a booking system is in the days that are not normal. The clinic, the names and the times below are made up, to show how it behaves.',
      items: [
        {
          title: 'A holiday',
          rows: [
            ['Normal week', 'Monday to Saturday, 10:00 to 13:00'],
            ['Blocked by the staff', 'Thursday 14 January, for Uttarayan'],
            ['What a patient sees', 'Wednesday the 13th, then Friday the 15th. The 14th has no slots'],
          ],
          text: 'Staff block the day once, and nobody has to explain it on the phone.',
        },
        {
          title: 'A break',
          rows: [
            ['Shift', '10:00 to 13:00, 20 minutes for each patient'],
            ['Break', '11:20 to 11:40'],
            ['What a patient sees', '10:40, 11:00, 11:40, 12:00 and so on'],
          ],
          text: 'The break is part of the weekly schedule, so it repeats by itself.',
        },
        {
          title: 'Two people, one slot',
          rows: [
            ['10:40 is free', 'Asha and Ravi both have it open on their phones'],
            ['Asha books first', 'The server looks again, finds 10:40 free and saves it'],
            ['Ravi books a moment later', 'The server finds it taken, says so and shows him what is still free'],
          ],
          text: 'The server decides, because the page on a phone can be a few minutes old.',
        },
      ],
      close:
        'Vedhasaya checks every slot on the server, in Indian time. Where many people book at the same second, the database can also refuse overlapping bookings by itself, as in my personal [co-working build](/work/experiments). No system prevents every mix-up, so staff can still confirm or cancel a booking in the dashboard.',
    },
  ],
  'solutions/school-management-software': [
    {
      label: 'Module checklist',
      title: 'School management software in India, *module* by module.',
      intro: 'Every module in this list is built in the Vidyalay web portal. Tick the ones your school needs first; the rest can wait.',
      table: {
        head: ['Module', 'What it covers', 'Who mostly uses it'],
        rows: [
          ['Admissions and records', 'Students, guardians and staff, with bulk import and export in Excel', 'Office'],
          ['Attendance', 'Daily attendance for students and staff, leave requests and approvals', 'Teachers, office'],
          ['Fees', 'Fee structures, receipts, dues and optional online payment', 'Office, parents'],
          ['Exams and report cards', 'Marks entry, report cards, promotions and certificates', 'Teachers, office'],
          ['Timetable and homework', 'Timetable, homework, study material and the school calendar', 'Teachers, parents'],
          ['Communication', 'Circulars, a photo gallery and messages inside the portal', 'Everyone'],
          ['Library and transport', 'The school library and the transport routes', 'Office'],
          ['Audit log', 'Every change, with roles and device sessions', 'Admin'],
        ],
      },
    },
    {
      label: 'Roles',
      title: 'One portal, *three* views.',
      intro: 'The role on the account decides what opens, and the server checks the permission on every signed-in request. This is a typical split; yours is agreed in the scope.',
      items: [
        {
          title: 'Admin and office',
          text: 'For the people who run the school day.',
          list: ['Admissions, student and staff records', 'Fee structures, receipts and dues', 'Circulars, promotions and certificates', 'The audit log'],
        },
        {
          title: 'Teachers',
          text: 'For the classroom.',
          list: ['Daily attendance', 'Marks entry', 'Homework and study material', 'Leave requests'],
        },
        {
          title: 'Parents',
          text: 'For their own child only.',
          list: ['Attendance', 'Fee dues and receipts', 'Report cards', 'Circulars and messages'],
        },
      ],
    },
  ],
  'solutions/school-bus-tracking-software': [
    {
      label: 'Inside TripKoz',
      title: 'One Android app, *two* *roles.*',
      intro: 'Drivers and guardians install the same app. After sign-in, the role on the account decides which mode opens. The office works in a web console.',
      items: [
        {
          title: 'Driver mode',
          text: 'For the person at the wheel.',
          list: ['A safety checklist before the trip', 'The passenger list, stop by stop', 'The route, turn by turn', 'SOS with one tap'],
        },
        {
          title: 'Guardian mode',
          text: 'For a parent or guardian.',
          list: ['The bus on a live map', 'The arrival time at their own stop', 'An alert when the child boards', 'Past trips, and a way to report an absence'],
        },
        {
          title: 'Office console',
          text: 'For the school or the fleet operator, in a browser.',
          list: ['Routes, stops and pickup points', 'Drivers and vehicles for each route', 'Inspections, maintenance logs and safety reports', 'Plans and subscriptions'],
        },
      ],
    },
    {
      label: 'Status',
      title: 'What you can see *today.*',
      intro: 'TripKoz is the proof on this page, so here is exactly how far each part of it is.',
      project: 'tripkoz',
    },
  ],
  'hire/freelance-developer-ahmedabad': [
    {
      label: 'Working with me',
      title: 'What to know before you *call.*',
      items: [
        {
          title: 'Languages and contact',
          list: ['Gujarati, Hindi or English', 'Phone, WhatsApp or email, answered by me', 'A reply within 24 hours'],
          link: { to: '/contact', label: 'Contact details' },
        },
        {
          title: 'Availability',
          text: '{availability}.',
          list: ['The start date is agreed on the first call and written into the quote', 'I work in Indian time (IST)'],
        },
        {
          title: 'How the work runs',
          list: [
            'A project with a fixed quote, part-time hours each week or a monthly retainer',
            'Remote from Ahmedabad, by video call and WhatsApp',
            'A live link to try every week',
            'Code in your GitHub from day one; servers, domain and store accounts in your name',
          ],
        },
        {
          title: 'From call to quote',
          list: ['A free 30-minute call, where you explain the idea in your own words', 'A written quote within 48 hours', 'Nothing starts, and nothing is due, before you have agreed to it'],
        },
      ],
    },
    {
      after: true,
      label: 'Check me',
      title: 'What to check before you *pay.*',
      intro: 'None of this depends on taking my word for it.',
      items: [
        check('linkedin'),
        { ...check('github'), text: 'Repositories, commits and activity, including three personal builds: DataPilot, TelemetryOS and VoxDesk.' },
        check('resume'),
        {
          title: 'Case studies that say who did what',
          text: 'Each one says whether I worked alone or in a team, and whether its picture is a screenshot or an interface preview.',
          link: { to: '/work', label: 'Read the case studies' },
        },
        { ...check('call'), text: `${verifyChecks.find((x) => x.key === 'call').text} ${demoNote}` },
        {
          title: 'Payment in steps',
          text: '30% to start, 40% at the halfway demo, 30% on launch. You pay the next part after you have seen the last one working.',
          link: { to: '/faq', label: 'More about payment and ownership' },
        },
      ],
    },
  ],
}

// The day all of these pages last changed (sitemap <lastmod>). On 30 December 2026 every service and
// industry page got links to the first call and the case studies, and the hiring pages new links. A
// page that changes later gets its own `updated` in `decisions`.
const LANDINGS_UPDATED = '2026-12-30'
for (const l of landings) {
  const id = `${l.section}/${l.slug}`
  Object.assign(l, { updated: LANDINGS_UPDATED }, decisions[id], { guides: guides[id] || [] })
  l.examples = [l.example].flat()
}

export { landingPath, serviceLanding } from './landing-links.js'
export const landingsIn = (section) => landings.filter((l) => l.section === section)
export const landingsForProject = (id) => landings.filter((l) => l.projects.includes(id))
export const getLanding = (section, slug) => landings.find((l) => l.section === section && l.slug === slug)
