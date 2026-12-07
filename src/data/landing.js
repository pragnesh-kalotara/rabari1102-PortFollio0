// Landing pages: one per service, per industry solution and per hiring intent.
//
// Every page here answers one kind of search ("pharmacy billing software developer",
// "freelance developer in Ahmedabad", "how much does a mobile app cost") and is backed by work
// that is already on the site. Facts, prices and project ids come from the other files in this
// folder, so the page cannot promise something the portfolio does not show.
//
// Rules for adding a page:
//   - It must answer a question no other page already answers (no near-duplicate city pages).
//   - Every project id in `projects` must exist in projects.js; a unit test checks this.
//   - Prices only from services.js. If there is no verified price, leave `priceFrom` null.
//   - FAQs must be visible on the page (they are) and true.
//
// Fields
//   section      'services' | 'solutions' | 'hire'      → the URL is /<section>/<slug>
//   title        <title> (≤ 65 characters is best)
//   description  meta description (70–160 characters)
//   h1           the visible H1; *asterisks* mark the accent word
//   answer       a short, direct answer at the top of the page (written to be quotable)
//   problems     the situations clients describe
//   offer        what the client receives
//   capabilities concrete things built before, in plain words
//   projects     ids from projects.js that prove it
//   stack        technologies used for this kind of work
//   priceFrom    starting price in INR (from services.js), or null
//   weeks        typical first-version timeline
//   faqs         visible questions and answers
//   related      other landing paths worth reading next
//   serviceType  used in the Service structured data

import { services } from './services.js'
import { profile } from './site.js'

const price = (id) => services.find((s) => s.id === id)
const ownership =
  'You own the source code, the repository and every account (server, domain, store listing, payment gateway). The code is in your GitHub from day one.'

export const landings = [
  // ── Services ──────────────────────────────────────────────────────────────
  {
    section: 'services',
    slug: 'website-development',
    crumb: 'Website development',
    serviceType: 'Website development',
    title: 'Website Developer in Ahmedabad: Fast, SEO-Ready Sites',
    description:
      'Business websites built by hand by Pragnesh Kalotara, a freelance developer in Ahmedabad: fast pages Google can read, catalogues, enquiry forms. From ₹15,000.',
    label: 'Service · Websites',
    h1: 'Website development that *loads* fast and gets found.',
    intro:
      'Company sites, product catalogues and showcase websites, written by hand so they are quick on a phone and readable by search engines. You talk to the developer who builds it.',
    answer:
      'Pragnesh Kalotara builds business websites as an independent developer in Ahmedabad, Gujarat. A small company site starts at ₹15,000 and usually takes one to three weeks. Recent examples are a hotel and resort website, a stone supplier catalogue and a 237-page 3D industrial site.',
    problems: [
      'Your catalogue lives in PDFs and WhatsApp forwards, and buyers cannot browse it.',
      'The current site is slow on mobile and does not appear on Google for your own products.',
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
    priceFrom: price('website').from,
    weeks: price('website').weeks,
    faqs: [
      {
        q: 'How much does a business website cost in Ahmedabad?',
        a: 'With me, a small company website of about five pages starts at ₹15,000. A catalogue with many generated product pages, a booking flow or 3D product viewers costs more; you get a fixed written quote after a free call.',
      },
      {
        q: 'Will the website rank on Google?',
        a: 'Nobody can promise a ranking. What I do promise is the technical side: real HTML on every page, unique titles and descriptions, a sitemap, fast loading on phones and structured data. Content and reviews from your customers do the rest.',
      },
      {
        q: 'Can I edit the website myself?',
        a: 'Yes, if you need to. Content can live in one simple file or a lightweight CMS. Many small businesses prefer to send changes over WhatsApp instead, which the monthly care plan covers.',
      },
      {
        q: 'Do you redesign existing websites?',
        a: 'Yes. I start by checking what the current site does well (pages that already rank, links other sites point to) and keep those URLs or redirect them, so a redesign does not lose search traffic.',
      },
    ],
    related: ['/services/3d-website-development', '/services/web-application-development', '/pricing'],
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
      'Three.js viewers that load only when they scroll into view',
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
    priceFrom: null,
    priceNote: 'Quoted per project. A standard website starts at ₹15,000; 3D models and animation are added to that.',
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
    related: ['/services/website-development', '/work/allmarc', '/contact'],
  },
  {
    section: 'services',
    slug: 'frontend-development',
    crumb: 'Frontend development',
    serviceType: 'Frontend development with React and Next.js',
    title: 'Freelance React & Next.js Developer: Frontend Development',
    description:
      'React and Next.js frontends by a freelance developer in Ahmedabad: dashboards, fast static sites and Three.js scenes, built from your design, wired to your API.',
    label: 'Service · Frontend',
    h1: 'Frontends that are *fast,* readable and wired to real data.',
    intro:
      'React and Next.js interfaces for products that already have a backend, or are getting one: admin dashboards, customer portals, fast static sites and interactive 3D. Built from your design, or from a clear reference if there is none.',
    answer:
      'Pragnesh Kalotara is a freelance full-stack developer in Ahmedabad who builds frontends in React and Next.js. Examples include a 237-page static site with Three.js equipment viewers for Allmarc Industries, a room-by-room 3D flat walkthrough for a residential tower, and the React portal of the Vidyalay school system. Frontend work is quoted after a free call.',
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
    priceFrom: null,
    priceNote: 'Quoted per project after a free call. A small business website starts at ₹15,000; frontend work on an existing product is quoted on the screens involved.',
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
      'Pragnesh Kalotara is a freelance full-stack developer in Ahmedabad who builds custom web applications in React, Next.js, NestJS and PostgreSQL. A first version starts at ₹60,000 and usually takes four to eight weeks. Shipped examples include school management, hospital management and fleet tracking software.',
    problems: [
      'The team runs on spreadsheets and WhatsApp groups, and nobody trusts the numbers.',
      'Three tools hold the same customer and none of them talk to each other.',
      'Off-the-shelf software forces your process into its shape and charges per user.',
      'A half-built app from another developer needs rescuing.',
    ],
    offer: [
      'Admin dashboard and user portal',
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
    priceFrom: price('web').from,
    weeks: price('web').weeks,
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
    title: 'SaaS Developer India: Build Your SaaS Product or MVP',
    description:
      'Hire a freelance SaaS developer in India to build your multi-tenant product or MVP: subscriptions, Razorpay or Stripe billing, roles, admin and deployment.',
    label: 'Service · SaaS',
    h1: 'Your SaaS product, built *end* to end.',
    intro:
      'Multi-tenant SaaS with organisations, plans, subscriptions and billing, plus the admin you need to run it. I have shipped SaaS products on my own and as a team lead.',
    answer:
      'Pragnesh Kalotara builds SaaS products and MVPs as an independent developer in India. Client work includes TripKoz (school bus and fleet tracking SaaS with Razorpay subscriptions) and GenzKRP (a desktop tool licensed per user); BazaarTop, a paid marketplace, is a personal product. A first SaaS version starts at ₹60,000.',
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
    priceFrom: price('web').from,
    weeks: price('web').weeks,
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
        q: 'Do you take equity instead of payment?',
        a: 'I work on a fixed quote paid in milestones: 30% to start, 40% at the halfway demo and 30% on launch.',
      },
    ],
    related: ['/services/web-application-development', '/services/api-development', '/pricing'],
  },
  {
    section: 'services',
    slug: 'mobile-app-development',
    crumb: 'Mobile app development',
    serviceType: 'Mobile application development',
    title: 'Freelance Mobile App Developer: Android Apps and Their API',
    description:
      'Mobile apps for drivers, parents, staff and customers: native Android in Kotlin with the API and admin behind it, and iOS planned per project. From ₹80,000.',
    label: 'Service · Mobile apps',
    h1: 'Mobile apps for people *on* the move.',
    intro:
      'Apps for drivers, parents, field staff and customers, with live location, push notifications and the backend that feeds them. Native Android in Kotlin today; iOS planned with you, project by project.',
    answer:
      'Pragnesh Kalotara is a freelance mobile app developer in Ahmedabad. His mobile work is native Android in Kotlin and Jetpack Compose, such as the TripKoz app that switches between a driver mode and a parent mode with live GPS. An iOS build of TripKoz that shares the same Kotlin code is in progress, not released. A mobile app with its API starts at ₹80,000.',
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
    priceFrom: price('mobile').from,
    weeks: price('mobile').weeks,
    faqs: [
      {
        q: 'Do you build iOS apps?',
        a: 'My mobile portfolio is native Android. An iOS build of TripKoz that shares its Kotlin code through Kotlin Multiplatform is in progress but not released yet. If you need iOS from day one, the quote says exactly how it will be built, or I suggest an iOS specialist.',
      },
      {
        q: 'How much does mobile app development cost in Gujarat?',
        a: 'With me, a mobile app starts at ₹80,000 for a small first version including its API. Live tracking, payments, an admin dashboard or iOS support add to that. The estimator on the pricing page gives a rough figure in a minute.',
      },
      {
        q: 'Can you turn my website into an app?',
        a: 'Yes, by building an app that uses the same backend. Wrapping a website in an app shell usually gives a poor experience and is often rejected by the stores, so I do not recommend it.',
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
    title: 'Freelance Android App Developer: Kotlin & Jetpack Compose',
    description:
      'Native Android apps in Kotlin and Jetpack Compose by a freelance developer in Ahmedabad: live GPS, push alerts and the API behind them. From ₹80,000.',
    label: 'Service · Android apps',
    h1: 'Native Android apps in *Kotlin,* built with their backend.',
    intro:
      'For apps that need the phone itself: GPS, maps, push notifications and quick screens for people working on the move. Native Kotlin and Jetpack Compose, with the API and admin panel built by the same developer.',
    answer:
      'Pragnesh Kalotara builds native Android apps in Kotlin and Jetpack Compose. His TripKoz app gives school-bus drivers a checklist, a passenger manifest and the route, and gives parents a live map, from one app that switches mode by account role. A multi-module Android app for the Vidyalay school system is in development. An Android app with its API starts at ₹80,000.',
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
    priceFrom: price('mobile').from,
    weeks: price('mobile').weeks,
    faqs: [
      {
        q: 'Why native Kotlin instead of Flutter or React Native?',
        a: 'Native Kotlin gives direct access to location, background work and notifications, which tracking and field apps depend on. Flutter and React Native suit other apps; my mobile portfolio is native Android, so that is what I quote for.',
      },
      {
        q: 'Can the same code run on iPhone later?',
        a: 'Partly. Kotlin Multiplatform can share business logic and, with Compose Multiplatform, screens. An iOS build of TripKoz that works this way is in progress and not released yet. Whether it suits your app is settled in the quote.',
      },
      {
        q: 'Who owns the Play Store listing?',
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
    title: 'Desktop Software Developer: Windows Billing & Offline Apps',
    description:
      'Custom Windows desktop software that works offline: billing, stock, automation and reports, with a one-click installer and auto-updates. From ₹50,000.',
    label: 'Service · Desktop software',
    h1: 'Desktop software that keeps *working* offline.',
    intro:
      'Windows apps for counters, clinics and back offices: billing, stock, reports and automation. They install in one click, update themselves and keep running when the internet does not.',
    answer:
      'Pragnesh Kalotara builds custom Windows desktop software with Electron and Java. Examples are PharmaDesk, GST billing and batch-wise stock software for medical stores, and GenzKRP, a paid bulk-automation tool for bank staff. Desktop software starts at ₹50,000 and works offline.',
    problems: [
      'The counter cannot stop when the internet goes down.',
      'Ready-made software charges a licence fee every year and does not fit how you work.',
      'Staff repeat the same data entry on a portal hundreds of times a day.',
    ],
    offer: [
      'A Windows app with a one-click installer',
      'Billing, stock and reports tailored to your business',
      'Offline operation with automatic updates',
      'Backup and restore of the whole database',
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
    priceFrom: price('desktop').from,
    weeks: price('desktop').weeks,
    faqs: [
      {
        q: 'Can custom software work without internet access?',
        a: 'It can, and it is a design decision made on the first call. GenzKRP keeps its working data in a local SQLite file on the PC. PharmaDesk keeps each shop’s data in its own database on the server, so its counter needs an internet connection. Tell me whether billing must continue through an outage and the design follows from that.',
      },
      {
        q: 'How much does desktop software cost?',
        a: 'A small desktop app starts at ₹50,000. Billing with GST, stock with batches and expiry, and several user roles typically land in the medium size range; the estimator gives a rough figure.',
      },
      {
        q: 'Is there a yearly licence fee?',
        a: 'Not to me. You pay for the build; the software is yours. An optional care plan covers updates and support if you want it.',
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
      'Pragnesh Kalotara is an independent custom software developer in Ahmedabad, Gujarat. He builds operations software for schools, clinics, pharmacies, transport operators and bank branches, as web apps, Windows desktop apps or Android apps. Prices start at ₹50,000 for desktop and ₹60,000 for web software.',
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
    priceFrom: price('desktop').from,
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
        q: 'Who owns custom software after development?',
        a: ownership,
      },
    ],
    related: ['/services/web-application-development', '/services/desktop-software-development', '/solutions/school-management-software'],
  },
  {
    section: 'services',
    slug: 'api-development',
    crumb: 'API & backend',
    serviceType: 'Backend and API development',
    title: 'Backend & API Developer: Node.js, NestJS, Integrations',
    description:
      'Backend and API development in Node.js and NestJS: authentication, roles, queues, real-time, payments, voice and IoT integrations. Audits and rescues too.',
    label: 'Service · Backend & APIs',
    h1: 'The *engine* behind your app.',
    intro:
      'Backend engineering is my core: APIs, access control, background jobs, real-time systems and the data model underneath. I build new backends and audit or rescue existing ones.',
    answer:
      'Pragnesh Kalotara is a backend and API developer working mainly in Node.js, NestJS and PostgreSQL. He has architected a real-time IoT platform for 5,000+ devices, a Twilio voice call centre and a multi-tenant access-control engine. Backend work starts at ₹40,000.',
    problems: [
      'The app in front looks fine, but the backend is slow, fragile or missing.',
      'You need payments, voice, chat or device data wired into your product.',
      'Nobody can explain who is allowed to see what.',
    ],
    offer: [
      'Documented APIs (OpenAPI / Swagger)',
      'Authentication, roles and tenant isolation',
      'Background jobs and queues',
      'Real-time updates over WebSockets or MQTT',
      'Integrations: Razorpay, Stripe, Twilio, FCM, Slack, Teams and IoT devices',
    ],
    capabilities: [
      'MQTT ingestion from 5,000+ concurrent devices with live dashboards (Telep-Eco, team project)',
      'NestJS microservices with BullMQ and Twilio Voice (QFACT, led a team of six)',
      'Sub-millisecond permission checks with explicit-deny rules (BeSecure, team lead)',
      'Signed, idempotent payment webhooks (BazaarTop, my own product)',
    ],
    projects: ['besecure', 'qfact', 'telep-eco', 'bazaartop'],
    stack: ['Node.js', 'NestJS', 'Express', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ', 'Socket.io', 'MQTT'],
    priceFrom: price('backend').from,
    weeks: price('backend').weeks,
    faqs: [
      {
        q: 'Can you integrate my software with another system?',
        a: 'Usually, yes, if the other system has an API or a reliable export. I have integrated payment gateways, Twilio Voice, push notifications, Slack and Microsoft Teams, IoT devices over MQTT and a government web portal.',
      },
      {
        q: 'Do you only build backends, or the frontend too?',
        a: 'Both. Backend is my core, and I build the React, Next.js, Android or desktop app on top of it, so one person is accountable for the whole product.',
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
      'AI integration and business automation: chat over your own documents, document extraction and scripts that remove repetitive portal work. From ₹25,000.',
    label: 'Service · AI & automation',
    h1: 'Automation that *removes* the repetitive work.',
    intro:
      'Most of the value is in the boring part: the clicks and copy-paste your staff repeat hundreds of times a day. I automate that first, and add AI where it genuinely helps.',
    answer:
      'Pragnesh Kalotara builds business automation and AI features. His GenzKRP tool, a paid Windows app, lets bank staff process government portal records in bulk from Excel instead of one at a time. His AI work so far is document extraction and call summaries in his own reference builds, and AI drafting in a pre-launch marketplace. Automation work starts at ₹25,000.',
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
    projects: ['genzkrp', 'experiments', 'velocity', 'telep-ai'],
    stack: ['OpenAI API', 'Claude SDK', 'Gemini', 'Twilio', 'Python', 'Node.js', 'Java'],
    priceFrom: price('ai').from,
    weeks: price('ai').weeks,
    faqs: [
      {
        q: 'Can AI be added to my existing software?',
        a: 'Usually, yes, through its API or database. I start by finding the one task where AI saves real time, build that, measure it, and only then suggest more.',
      },
      {
        q: 'Does AI write the code you deliver?',
        a: 'AI tools help with boilerplate and first drafts of tests. I design the system, write the important logic and read every line before it ships.',
      },
      {
        q: 'Is my data sent to an AI company?',
        a: 'Only if the feature needs it and you agree. I tell you which provider is used, what is sent and whether a self-hosted model is an option for sensitive data.',
      },
    ],
    related: ['/services/desktop-software-development', '/services/api-development', '/contact'],
  },

  // ── Industry solutions ───────────────────────────────────────────────────
  {
    section: 'solutions',
    slug: 'hospital-management-software',
    crumb: 'Hospital software',
    serviceType: 'Hospital management software development',
    title: 'Hospital Management Software Developer | Clinic & OPD Apps',
    description:
      'Custom hospital and clinic software: reception, OPD queue, consultations, prescriptions, bed board and vaccination schedules. Built by Pragnesh Kalotara.',
    label: 'Solution · Healthcare',
    h1: 'Hospital software that *keeps* up with the OPD.',
    intro:
      'Reception, doctor screens, prescriptions, beds and follow-ups in one fast app that non-technical staff can use on a busy morning.',
    answer:
      'Pragnesh Kalotara builds custom hospital and clinic management software. He built the Aarav Hospital system for a children’s hospital (OPD queue, consultations, printable prescriptions, live bed board and the IAP vaccination schedule) and worked on an enterprise hospital management backend as part of a team.',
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
      'Appointments',
      'Doctors see only their own patients',
    ],
    capabilities: [
      'IAP immunisation schedule generated from the child’s date of birth',
      'A performance pass that made every screen a single database round trip',
      'ACID transactions across intake, appointments and billing (team project)',
    ],
    projects: ['aarav-hospital', 'hms-enterprise'],
    stack: ['React', 'Node.js', 'Express', 'NestJS', 'PostgreSQL'],
    priceFrom: price('web').from,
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
    related: ['/services/web-application-development', '/work/aarav-hospital', '/solutions/pharmacy-management-software'],
  },
  {
    section: 'solutions',
    slug: 'pharmacy-management-software',
    crumb: 'Pharmacy software',
    serviceType: 'Pharmacy billing and stock software development',
    title: 'Pharmacy Billing Software Developer | GST & Expiry Tracking',
    description:
      'Custom pharmacy billing and stock software for medical stores: GST billing, batch-wise stock, FEFO, expiry alerts, Schedule H registers and backups.',
    label: 'Solution · Pharmacy',
    h1: 'Pharmacy billing that *catches* expiry early.',
    intro:
      'Fast GST billing at the counter, batch-wise stock, expiry alerts before stock goes bad and the registers the drug inspector asks for, in a Windows app for the counter PC.',
    answer:
      'Pragnesh Kalotara built PharmaDesk, desktop billing and stock software for Indian medical stores. It does keyboard-first GST billing, batch-wise stock with FEFO allocation, expiry alerts, a Schedule H / H1 register, reports and one-click backup, with Admin and Cashier roles. Custom pharmacy software starts at ₹50,000.',
    problems: [
      'Expired stock is found only when it is too late to return.',
      'Billing software is slow at the counter and charges a yearly fee.',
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
    priceFrom: price('desktop').from,
    weeks: price('desktop').weeks,
    faqs: [
      {
        q: 'How do I get pharmacy billing software made for my store?',
        a: 'Start with a free call where you show me your current billing and stock process. You get a written scope and fixed price within 48 hours, a working build to try every week, and the final software installed on your counter PCs.',
      },
      {
        q: 'Does it work without internet?',
        a: 'Not in its current form. PharmaDesk runs on the counter PC, but each shop’s data lives in its own database on the server, so billing needs an internet connection. If your store must keep billing through outages, say so on the first call: that changes the design.',
      },
    ],
    related: ['/services/desktop-software-development', '/work/pharmadesk', '/solutions/hospital-management-software'],
  },
  {
    section: 'solutions',
    slug: 'school-management-software',
    crumb: 'School software',
    serviceType: 'School management software development',
    title: 'School Management Software Developer | Fees, Exams, Attendance',
    description:
      'Custom school management software: admissions, attendance, fees, exams, report cards, timetable, library, transport and parent messaging in one portal.',
    label: 'Solution · Education',
    h1: 'One portal that *runs* the school.',
    intro:
      'Admissions, attendance, fees, exams, timetable, library, transport and parent communication, with one login for the whole school and an app for teachers and parents that is in development.',
    answer:
      'Pragnesh Kalotara built Vidyalay, a school management system with 33 modules and 150 documented API endpoints: admissions, attendance, fees with an optional payment gateway, exams and report cards, timetable, library, transport and messaging. An Android app for teachers and parents is in development. School software starts at ₹60,000.',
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
    priceFrom: price('web').from,
    weeks: price('web').weeks,
    faqs: [
      {
        q: 'Can we start with only a few modules?',
        a: 'Yes, and it is usually the better choice. Most schools start with students, attendance and fees, then add exams, timetable and transport once staff are comfortable.',
      },
      {
        q: 'Can parents use it on their phones?',
        a: 'Yes. The portal works on any phone browser, and a native Android app for teachers and parents is being built on the same API.',
      },
    ],
    related: ['/solutions/school-bus-tracking-software', '/services/web-application-development', '/work/vidyalay'],
  },
  {
    section: 'solutions',
    slug: 'school-bus-tracking-software',
    crumb: 'Bus & fleet tracking',
    serviceType: 'School bus and fleet tracking software development',
    title: 'School Bus Tracking App Developer | Live GPS Fleet Software',
    description:
      'School bus and fleet tracking software with live GPS, a driver app, a parent app, route planning, boarding alerts and subscription billing. See TripKoz.',
    label: 'Solution · Transport',
    h1: 'Parents see the bus *arrive* on a live map.',
    intro:
      'Route and stop planning for the office, a checklist and manifest for the driver, and a live map with arrival times and boarding alerts for parents.',
    answer:
      'Pragnesh Kalotara built TripKoz, a school bus and fleet tracking SaaS. It has a NestJS API with 30+ modules, a Next.js admin dashboard and one Android app that switches between Driver and Guardian mode. Live GPS flows over Socket.io in real time, and subscriptions are billed through Razorpay.',
    problems: [
      'Parents phone the school because they do not know where the bus is.',
      'Drivers have no checklist and the office has no record of who boarded where.',
      'Routes and stops live in someone’s head.',
    ],
    offer: [
      'Route, stop and pickup-point planning with vehicle and driver assignment',
      'Driver app: pre-trip checklist, stop-by-stop manifest, route and SOS',
      'Parent app: live map, ETA, boarding alerts, trip history and absence reporting',
      'Inspections, maintenance logs and safety reports',
      'Multi-organisation SaaS billing',
    ],
    capabilities: [
      'Real-time location upload and broadcast with Socket.io and Redis',
      '689 automated backend tests and 53 test suites green before release',
      'Baseline Profiles for a fast-starting Android app',
    ],
    projects: ['tripkoz', 'telep-eco'],
    stack: ['Kotlin', 'Jetpack Compose', 'Google Maps SDK', 'NestJS', 'Socket.io', 'Redis', 'PostgreSQL', 'Next.js'],
    priceFrom: price('mobile').from,
    weeks: price('mobile').weeks,
    faqs: [
      {
        q: 'Can a school bus tracking system work in real time?',
        a: 'Yes. In TripKoz the driver’s phone uploads its location continuously during a trip, the server broadcasts it over Socket.io, and parents see the bus move on the map with an updated arrival time.',
      },
      {
        q: 'Do we need GPS hardware in every bus?',
        a: 'No. TripKoz uses the driver’s Android phone. Dedicated GPS devices can usually be connected if you already have them; I have built device ingestion over MQTT before.',
      },
      {
        q: 'Can we use TripKoz itself instead of custom software?',
        a: 'TripKoz is its own SaaS product, built to be subscribed to rather than rebuilt for each school. Its public site is paused at the moment; the case study describes what it does. If you need something different, the same experience can be built around your own process.',
      },
    ],
    related: ['/services/mobile-app-development', '/work/tripkoz', '/solutions/school-management-software'],
  },

  // ── Hiring intent ─────────────────────────────────────────────────────────
  {
    section: 'hire',
    slug: 'freelance-developer-ahmedabad',
    crumb: 'Freelance developer in Ahmedabad',
    serviceType: 'Freelance software development',
    title: 'Freelance Developer in Ahmedabad & Gujarat | Hire Directly',
    description:
      'Hire Pragnesh Kalotara, a freelance full-stack developer based in Ahmedabad, directly: websites, web apps, Android apps and desktop software for Gujarat businesses.',
    label: 'Hire · Ahmedabad & Gujarat',
    h1: 'A freelance developer *in* Ahmedabad, hired directly.',
    intro:
      'For businesses in Ahmedabad, Gandhinagar and the rest of Gujarat who want one accountable developer instead of an agency or a marketplace. Calls in Gujarati, Hindi or English, whichever suits you.',
    answer:
      `Pragnesh Kalotara is a freelance full-stack developer based in Ahmedabad, Gujarat, with ${profile.yearsExperience} years of production experience and team-lead experience since 2025. You can hire him directly, without Upwork or an agency, for websites, web applications, Android apps, Windows desktop software and backends. The first 30-minute call is free.`,
    problems: [
      'Agencies quote for a team of five when you need one good developer.',
      'Marketplace freelancers disappear after the first payment.',
      'You want someone who understands how businesses in Gujarat work, and who answers the phone.',
    ],
    offer: [
      'A free first call on Google Meet or WhatsApp, in Gujarati, Hindi or English',
      'A fixed written quote within 48 hours',
      'Payment in three milestones, never 100% upfront',
      'A live link every week',
      ownership,
    ],
    capabilities: [
      'Websites for Gujarat businesses: a hotel and resort in Surendranagar, a stone supplier',
      'Operations software for schools, hospitals and pharmacies',
      'Earlier on-site roles at product companies in Ahmedabad',
    ],
    projects: ['president-hotel', 'krishna-stone', 'pharmadesk', 'aarav-hospital'],
    stack: ['React', 'Next.js', 'Node.js', 'NestJS', 'Kotlin', 'Electron', 'PostgreSQL'],
    priceFrom: price('website').from,
    weeks: '1–10',
    faqs: [
      {
        q: 'Who is a reliable independent developer in Ahmedabad?',
        a: 'Judge any developer, including me, by what you can check: a work history with dates on LinkedIn, public code on GitHub, live products you can click through, and a payment plan that never asks for 100% upfront. All four are linked from this site.',
      },
      {
        q: 'How much does it cost to hire a freelance developer in Ahmedabad?',
        a: 'With me, a business website starts at ₹15,000, backend work at ₹40,000, desktop software at ₹50,000, a web app at ₹60,000 and a mobile app at ₹80,000. Every project gets a fixed written quote.',
      },
      {
        q: 'Can I hire a developer without using Upwork?',
        a: 'Yes. You contact me directly by email, phone or WhatsApp, agree a written quote and pay in milestones. There is no platform fee on either side.',
      },
      {
        q: 'Do you work only with clients in Ahmedabad?',
        a: 'No. I work with clients across Gujarat (Gandhinagar, Surat, Vadodara, Rajkot and smaller towns), the rest of India and abroad, all remotely by video call.',
      },
    ],
    related: ['/hire/remote-developer-india', '/pricing', '/about'],
  },
  {
    section: 'hire',
    slug: 'remote-developer-india',
    crumb: 'Remote developer from India',
    serviceType: 'Remote software development',
    title: 'Hire a Remote Freelance Full-Stack Developer from India',
    description:
      'Hire an independent full-stack developer from India for your startup or business: fixed quotes in USD, EUR or INR, weekly demos and overlap with UK, EU and US hours.',
    label: 'Hire · International',
    h1: 'A remote developer from India, *without* the agency.',
    intro:
      'For founders and businesses in the UK, Europe, the US, the Middle East and Australia who want senior full-stack work at Indian rates, from one person they can talk to directly.',
    answer:
      'Pragnesh Kalotara is an independent full-stack developer in Ahmedabad, India, who works remotely with clients abroad. He quotes and invoices in USD, EUR or INR, overlaps with UK and EU mornings and US evenings, and works in English. Projects run on a fixed quote, weekly demos and milestone payments.',
    problems: [
      'Local agencies are too expensive for a first version.',
      'Offshore agencies put a sales layer between you and the developer.',
      'You have been burned by a freelancer who went silent mid-project.',
    ],
    offer: [
      'Video calls in your morning or evening (India is UTC+5:30)',
      'A fixed quote in USD, EUR or INR',
      'Milestone payments: 30% to start, 40% at the halfway demo, 30% on launch',
      'A live link every week and the code in your GitHub from day one',
      'Deployment to your cloud account, store listing or customers’ PCs',
    ],
    capabilities: [
      'SaaS products with subscription billing',
      'Backends and APIs for existing products',
      'Enterprise multi-tenant platforms, built as a team lead',
    ],
    projects: ['tripkoz', 'bazaartop', 'besecure', 'qfact'],
    stack: ['React', 'Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    priceFrom: null,
    priceNote: 'Quoted in USD, EUR or INR after a free call. The INR starting prices on the pricing page are a guide.',
    weeks: '3–10',
    faqs: [
      {
        q: 'Where can I hire a developer directly in India?',
        a: 'Directly from a developer’s own site, like this one, after checking their public work history and code. Hiring directly avoids platform fees and means you talk to the person writing the code.',
      },
      {
        q: 'How do time zones work?',
        a: 'India is UTC+5:30. I overlap with UK and EU mornings and US evenings, so you can have a call at a reasonable hour and see progress overnight.',
      },
      {
        q: 'Do you work as a white-label partner for agencies?',
        a: 'Yes, where the agency is open with its client about who builds what. The same terms apply: written scope, milestones and code in the client’s repository.',
      },
      {
        q: 'Do you have an office abroad?',
        a: 'No. I work remotely from Ahmedabad, India, and say so up front.',
      },
    ],
    related: ['/hire/freelance-developer-ahmedabad', '/services/saas-development', '/pricing'],
  },
]

// ── What a buyer needs to decide ────────────────────────────────────────────
// For every page: my exact role, one real implementation example (a project id from
// projects.js plus what was built), the limits of the offer, the contact-form project type the
// "Discuss your project" button preselects, and optional extra sections for related services
// that do not have enough shipped work for a page of their own (see
// docs/seo/SERVICE-COVERAGE-MAP.csv). Every sentence here must be backed by a case study.
//   role     what I personally do on this kind of project
//   example  { project, text }: one shipped (or clearly labelled) implementation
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
      'No WordPress, Wix or Shopify builds: there are none in the portfolio, so I do not quote for them.',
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
      text: 'Vidyalay runs a group of schools from one portal: admissions, attendance, fees, exams, timetable, library, transport and parent messaging, built for long days on modest PCs and weak internet. Its Android app is still in development.',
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
      text: 'TripKoz is a multi-organisation SaaS for school transport: plans and subscriptions billed through Razorpay, a demo-request funnel, onboarding for solo operators, and web, driver and parent apps on one NestJS and PostgreSQL backend. Its public site is paused at the moment.',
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
    role: 'Kotlin app architecture, Compose screens, maps and notifications, and the backend the app talks to.',
    example: {
      project: 'tripkoz',
      text: 'The TripKoz Android app switches between a driver mode and a parent mode by account role. The driver’s phone uploads live location, which the NestJS backend broadcasts to parents over Socket.io and Redis.',
    },
    limits: [
      'No Flutter or React Native projects are in the portfolio, so I do not quote for them.',
      'TripKoz is not on the Play Store yet (its release is being prepared); the link is added to the case study once it is public.',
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
      'Offline use is designed per project. GenzKRP keeps its data in local SQLite; PharmaDesk connects each shop to a server database and needs internet.',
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
    role: 'API design, authentication and roles, queues, real-time updates and third-party integrations, with documentation so other developers can build on it. Team projects on this page were built with colleagues, and each case study states my part.',
    example: {
      project: 'besecure',
      text: 'As team lead at Binstellar I architected BeSecure’s access-control engine: discrete permission keys, explicit-deny rules, automatic route guards and tenant isolation across more than 30 NestJS modules.',
    },
    extra: [
      {
        heading: 'Payments, webhooks and integrations I have wired up',
        text: 'Integration work is quoted as part of the backend, based on what has actually been connected before:',
        items: [
          'Razorpay subscriptions and payments (TripKoz for a client; BazaarTop, my own product) and Razorpay Route payouts (Velocity, my own product, pre-launch)',
          'Twilio Voice call handling with automatic tickets (Qfact, team project)',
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
        heading: 'AI agents and tool use',
        text: 'The closest shipped evidence is DataPilot, a personal reference build. It reads invoices and PDFs with OCR and GPT-4o, checks the result against a JSON schema and gives every field a confidence score, so a person can see which values to check before they are used. Velocity, my own pre-launch marketplace, uses the Claude SDK for drafting behind a feature flag. Neither is an autonomous agent acting on its own in production, and I describe them only as what they are.',
      },
      {
        heading: 'Calling and voice',
        text: 'Two different things are in the portfolio. Qfact (team project, as team lead) is telephony integration: Twilio Voice inbound and outbound calls for a human-staffed support line, with tickets created automatically. VoxDesk (personal reference build) adds live transcription and GPT-4o call summaries to Twilio calls. I have not shipped an autonomous voice agent that holds a phone conversation by itself.',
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
  'solutions/hospital-management-software': {
    role: 'Aarav Hospital was built alone for a children’s hospital. HMS Enterprise was team work at Qfact, where I contributed to the backend.',
    example: {
      project: 'aarav-hospital',
      text: 'Aarav Hospital’s app runs reception, the OPD queue, doctor consultations, prescriptions, the bed board and the full child vaccination schedule, and is kept fast and simple for busy front-desk staff.',
    },
    limits: ['I do not provide medical device integration or certify regulatory compliance.'],
    contact: 'Web app / SaaS',
  },
  'solutions/pharmacy-management-software': {
    role: 'PharmaDesk was designed, built and is run by me: the Windows app each store installs and the web console that manages every shop.',
    example: {
      project: 'pharmadesk',
      text: 'Each medical store installs a Windows app for GST billing, batch-wise stock and expiry alerts, connected to a server database; every shop is managed from one web console.',
    },
    limits: ['PharmaDesk needs an internet connection; a fully offline version would be a different build, quoted separately.'],
    contact: 'Desktop software',
  },
  'solutions/school-management-software': {
    role: 'Vidyalay is built alone: database, API, web portal and the Android app now in development.',
    example: {
      project: 'vidyalay',
      text: 'One portal for a group of schools: admissions, attendance, fees (with an optional payment gateway), exams and report cards, timetable, library, transport and parent messaging, with an audit log of every change.',
    },
    limits: ['The Vidyalay Android app is still in development; the web portal is the finished part.'],
    contact: 'Web app / SaaS',
  },
  'solutions/school-bus-tracking-software': {
    role: 'TripKoz is built alone: backend, web console, and the Android app for drivers and parents.',
    example: {
      project: 'tripkoz',
      text: 'The office plans routes and stops and assigns drivers and vehicles; drivers run a pre-trip checklist and manifest; parents watch the bus arrive on a live map and get boarding alerts.',
    },
    limits: ['GPS comes from the driver’s phone. Hardware trackers installed in the bus are integrated case by case and quoted separately.'],
    contact: 'Mobile app',
  },
  'hire/freelance-developer-ahmedabad': {
    role: 'You hire me directly: one developer from the first call to launch, with no agency or marketplace in between.',
    example: {
      project: 'president-hotel',
      text: 'A website for a hotel and a resort in Surendranagar, Gujarat, with booking enquiries that land on WhatsApp.',
    },
    extra: [
      {
        heading: 'How working together runs',
        text: 'These are the same terms that appear on the pricing and FAQ pages:',
        items: [
          'Based in Ahmedabad (IST, UTC+5:30); calls in Gujarati, Hindi or English',
          'A free 30-minute first call on Google Meet or WhatsApp',
          'A fixed written quote within 48 hours of that call',
          'Payment in three milestones: 30% to start, 40% at the halfway demo, 30% on launch',
          'Invoices in INR, or USD and EUR for clients abroad',
          'Code in your GitHub from day one; servers, domain and store accounts in your name',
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
    contact: 'Not sure yet',
  },
}
// The date these sections were added to every page (sitemap <lastmod>).
const DECISIONS_ADDED = '2026-12-07'
for (const l of landings) Object.assign(l, { updated: DECISIONS_ADDED }, decisions[`${l.section}/${l.slug}`])

export { landingPath, serviceLanding } from './landing-links.js'
export const landingsIn = (section) => landings.filter((l) => l.section === section)
export const landingsForProject = (id) => landings.filter((l) => l.projects.includes(id))
export const getLanding = (section, slug) => landings.find((l) => l.section === section && l.slug === slug)
