// kind: 'freelance' = solo client work: built alone, for a client.
//       'team'      = a team contribution: built while employed / leading a team.
//       'personal'  = my own products and experiments: built alone, in my own time, for no client.
// group: set on an entry that bundles several smaller builds (its number of builds). Counts that
//        include such entries are "portfolio entries", never "projects" or "products".
// topic: what the project is, in the words a searcher would use (used in the page title). If it is
//        missing, the page title falls back to the platform ("web app", "website"…), see projectTopic().
// platform decides which little device frame the cover draws: 'web' | 'phone' | 'desktop' | 'combo'.
// Only put numbers here that you can back up in a client call.
//
// Two optional fields make a project far more convincing. Add them whenever you can:
//   image:   '/shots/tripkoz.webp'  a picture in /public/shots (replaces the drawn cover)
//   imageKind: 'illustration'       set when that picture is an interface preview drawn from the
//                                   project's own features rather than a screenshot
//   liveUrl: 'https://…'            a link the visitor can open and click around
//   liveStatus: 'live'              whether that link works today: 'live' | 'paused' | 'offline'.
//   liveChecked: 'YYYY-MM-DD'       when liveStatus was last checked by hand.
//                                   Only 'live' links are shown anywhere (Live badge, demo button,
//                                   project schema, llms.txt); see liveLink(). A paused or offline
//                                   link stays here so it can be switched back on in one place.
//   updated: 'YYYY-MM-DD'           the day the page last changed (sitemap), when it changed on its own
//   description                     the page's summary for search results and shared links: one or two
//                                   whole sentences, shown nowhere on the page. Never cut off.
//   walkthrough: '/walkthroughs/…'  a real recorded walkthrough in /public (video) that the client has
//                                   approved. Shown on the case study only when set; never point it at
//                                   a file that does not exist.
//   name:    'the Vedhasaya booking system'  how to say the title inside a sentence, where the plain
//                                   title does not read well.
//   links:   [{ name, url, text }]  other addresses a visitor can check, such as public code.
//   status:  [['Android app', '…']] what is finished and what is not, part by part, in whole sentences.
//                                   The first one must make sense alone: pages that mention the
//                                   project quote it (statusLine), or all of it (statusText).
//   product: true                   a product that others can use as it is, not only a build for one
//                                   client. Using it and owning software built for you are different
//                                   agreements, and the site says so (existingProducts, statusOf()).

export const categories = [
  { id: 'all', label: 'Everything' },
  { id: 'saas', label: 'SaaS & web apps' },
  { id: 'mobile', label: 'Mobile apps' },
  { id: 'desktop', label: 'Desktop software' },
  { id: 'website', label: 'Websites' },
  { id: 'iot', label: 'IoT & real-time' },
  { id: 'ai', label: 'AI' },
]

// The public repositories of my personal builds. Checked on 23 December 2026: all three are public.
export const repos = {
  DataPilot: 'https://github.com/pragnesh-kalotara/DataPilot',
  TelemetryOS: 'https://github.com/pragnesh-kalotara/TelemetryOS',
  VoxDesk: 'https://github.com/pragnesh-kalotara/voxdesk',
}

export const projects = [
  {
    id: 'tripkoz',
    updated: '2026-12-30',
    image: '/shots/tripkoz.webp',
    topic: 'school bus tracking app',
    kind: 'freelance',
    product: true,
    title: 'TripKoz',
    tagline: 'School bus & fleet tracking, with driver and guardian roles in one Android app',
    description:
      'See how Pragnesh Kalotara built TripKoz for school transport, with route planning, live bus tracking and driver and guardian roles in one Android app.',
    sector: 'Transport · Education',
    year: '2026',
    platform: 'combo',
    accent: '#E2552B',
    categories: ['saas', 'mobile', 'iot'],
    liveUrl: 'https://www.tripkoz.com',
    liveStatus: 'live', // confirmed by the owner; it runs on the VPS now
    liveChecked: '2026-12-30',
    summary:
      'TripKoz is a SaaS for schools and fleet operators. The office plans routes and stops and assigns drivers and vehicles, and parents watch the bus arrive on a live map.',
    problem:
      'Schools ran transport on phone calls and WhatsApp groups. Parents never knew where the bus was, drivers had no checklist, and the office had no record of who boarded where.',
    solution:
      'I built the whole product end to end: a NestJS API with 30+ modules, one Next.js codebase that serves the marketing site, the school dashboard and the platform console, and one native Android app that switches between Driver and Guardian mode based on the account role. Live GPS flows over Socket.io with a Redis adapter, so broadcasts work across several servers, and subscriptions are billed through Razorpay.',
    features: [
      'Route, stop and pickup-point planning with vehicle and driver assignment',
      'Driver mode: pre-trip safety checklist, stop-by-stop passenger manifest, turn-by-turn route, one-tap SOS',
      'Guardian mode: bus on a live map, ETA to the stop, boarding alerts, trip history, absence reporting',
      'Live location upload and broadcast with Socket.io and Redis',
      'Inspections, maintenance logs, safety reports and notifications',
      'Multi-organisation SaaS with plans, subscriptions and Razorpay billing',
      'Demo-request funnel and solo-operator onboarding',
      'Driver and vehicle documents stored on Cloudflare R2; push alerts through Firebase Cloud Messaging',
    ],
    stack: {
      Web: ['Next.js 15', 'React 19', 'Tailwind CSS 4', 'TanStack Query', 'Leaflet'],
      Mobile: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Retrofit', 'Google Maps SDK', 'Baseline Profiles', 'Maestro'],
      Backend: ['NestJS 11', 'TypeScript', 'Prisma 7', 'Socket.io', 'Razorpay', 'Swagger'],
      Data: ['PostgreSQL', 'Redis', 'Cloudflare R2'],
      Infra: ['Docker', 'Render'],
    },
    numbers: [
      { value: '689', label: 'automated backend tests' },
      { value: '30+', label: 'API modules' },
      { value: '2-in-1', label: 'Android app, driver + parent' },
    ],
    note: 'The backend passed typecheck, lint and all 53 test suites.',
    status: [
      ['Web console and API', 'Built and tested.'],
      ['Android app', 'The TripKoz Android app is not on the Play Store yet. It is built, and its release is being prepared.'],
      ['iPhone app', 'An iPhone version of TripKoz is in progress, not released. It shares its code with the Android app through Kotlin Multiplatform.'],
    ],
  },
  {
    id: 'vidyalay',
    updated: '2026-12-30',
    image: '/shots/vidyalay.webp',
    topic: 'school management software',
    kind: 'freelance',
    title: 'Vidyalay',
    tagline: 'School management system for admins, teachers and parents',
    description:
      'Explore Vidyalay, a school management portal that brings admissions, fees, attendance, exam records and parent communication into one system.',
    sector: 'Education',
    year: '2026',
    platform: 'combo',
    accent: '#2F5D50',
    categories: ['saas', 'mobile'],
    summary:
      'Vidyalay is one portal that runs a group of schools. It covers admissions, attendance, fees, exams, the timetable, the library, transport and parent communication, and it is built for long days on modest PCs and weak internet.',
    problem:
      'The school juggled registers, spreadsheets and three separate apps. Fee reminders went out by hand and report cards took a week every term.',
    solution:
      'A typed Express + Prisma API whose OpenAPI spec is generated from the live router, so every path, request body and required permission comes from the code itself. A test fails the build if a route is missing from the spec or a signed-in route has no permission check, which keeps parents out of admin data. A React portal with a command palette and Gujarati font support sits on top, and an Android app for teachers and parents is being built against the same API.',
    features: [
      'Students, guardians, staff and admissions with bulk Excel import and export',
      'Daily attendance for students and staff, leave requests and approvals',
      'Fee structures, online payments, receipts and dues tracking',
      'Exams, marks entry, report cards, promotions and certificates',
      'Timetable, homework, e-content, study material and a school calendar',
      'Library, transport routes, gallery, circulars and in-app messaging',
      'Audit log of every change, roles and device sessions',
      'Online fee payment through a gateway, off by default, with a mock gateway for testing',
    ],
    stack: {
      Web: ['React 19', 'Tailwind CSS 4', 'Vite', 'TanStack Query', 'React Hook Form', 'MSW'],
      Mobile: ['Kotlin', 'Jetpack Compose', '15 Gradle modules'],
      Backend: ['Node.js', 'Express', 'TypeScript', 'Prisma 7', 'Zod', 'OpenAPI'],
      Data: ['PostgreSQL'],
      Infra: ['Docker Compose', 'Vitest', 'Supertest'],
    },
    numbers: [
      { value: '33', label: 'backend modules in one portal' },
      { value: '150', label: 'API endpoints mapped' },
      { value: '38', label: 'backend test files' },
    ],
    status: [
      ['Web portal and API', 'Built.'],
      ['Android app', 'Vidyalay’s Android app is still in development. Its design system and network layer are done; the feature screens are being built.'],
    ],
  },
  {
    id: 'pharmadesk',
    updated: '2026-12-30',
    image: '/shots/pharmadesk.webp',
    topic: 'pharmacy billing software',
    kind: 'freelance',
    product: true,
    title: 'PharmaDesk',
    tagline: 'Desktop billing & stock software for Indian medical stores',
    description:
      'See how PharmaDesk handles GST billing, batch stock and expiry alerts for medical stores using a Windows app and a separate online database per shop.',
    sector: 'Retail · Healthcare',
    year: '2026',
    platform: 'desktop',
    accent: '#3A6EA5',
    categories: ['desktop', 'saas'],
    summary:
      'PharmaDesk is pharmacy software sold as a service. Each medical store installs a Windows app for GST billing, batch-wise stock and expiry alerts, and I run every shop from one web console.',
    problem:
      'Off-the-shelf pharmacy software was expensive, slow and hard to support. Expired stock was found only when it was too late, and the drug inspector’s registers were kept by hand.',
    solution:
      'It began as a single-shop app for one pharmacy and became a SaaS. A Next.js console lets me create pharmacies, manage subscriptions, suspend or reactivate a shop and reset its admin password. Each shop’s Electron app connects to its own database on the server, so no two stores ever share data. GST maths and FEFO allocation live in one shared package used by both sides.',
    features: [
      'Point-of-sale GST billing with keyboard-first flow and a UPI QR on every bill',
      'Batch-wise stock with FEFO (first expiry, first out) allocation',
      'Purchases, goods receipts, suppliers, shortage book and expiry alerts',
      'Schedule H / H1 register, GST returns and Tally export',
      'Cashbook, accounts, stock count and analysis reports',
      'Backup and restore of the whole database, and auto-update for every installed copy',
      'Operator console: pharmacies, subscriptions, suspensions and an activity log',
    ],
    stack: {
      Desktop: ['Electron', 'electron-vite', 'React 18', 'TypeScript', 'Tailwind', 'Radix UI', 'TanStack Query'],
      Web: ['Next.js'],
      Backend: ['Express', 'Drizzle ORM', 'Zod', 'Vercel'],
      Data: ['PostgreSQL', 'Neon', 'PGlite for tests'],
    },
    numbers: [
      { value: '26', label: 'screens, from billing to GST returns' },
      { value: '1', label: 'database per pharmacy' },
      { value: '34', label: 'automated test files' },
    ],
    status: [
      ['Windows app and web console', 'Built. I run every shop from the console.'],
      ['Internet', 'Needed for billing: each shop’s data is in its own database on the server. Offline billing would need a separate design.'],
    ],
  },
  {
    id: 'kirana-desk',
    image: '/shots/kirana-desk.webp',
    topic: 'WhatsApp ordering for grocery stores',
    kind: 'personal',
    // Shown instead of the generic label on the case-study page.
    kindLabel: 'My own product · built solo, not client work',
    title: 'Kirana Desk',
    tagline: 'WhatsApp orders, packing and stock for neighbourhood grocery stores',
    description:
      'See how Kirana Desk turns WhatsApp messages in Gujarati, Hindi, Marathi and English into grocery orders, then runs packing, pickup and stock.',
    sector: 'Retail · Grocery',
    year: '2026',
    platform: 'web',
    accent: '#5B4BD6',
    categories: ['saas', 'ai'],
    summary:
      'Kirana Desk turns the messages a grocery store gets on WhatsApp into confirmed orders, then takes them through packing, pickup and payment. It reads Gujarati, Hindi, Marathi and English, and the mixed spelling people really type.',
    problem:
      'A kirana store gets its orders as WhatsApp messages in several languages, while the same few people pack, hand over and keep the khata. Items get missed, stock runs out unnoticed, and a careless bulk message can get the shop’s number blocked.',
    solution:
      'A Next.js app on a NestJS API with PostgreSQL. AI reads the message and drafts the order; prices, stock and every change of status are decided by fixed rules on the server, never by the AI. When someone at the shop takes over a chat, the AI stops at once. Messages follow Meta’s rules by default: order updates only, to people who agreed, inside the 24-hour window. A practice mode lets the owner try everything without sending a message or touching real stock.',
    features: [
      'Understands Gujarati, Hindi, Marathi, English, Hinglish and Roman Gujarati, including quantities such as adhi, pav, sava and dodh',
      'Finds the product in steps: exact name, other names, text search, close spelling, and AI only as the last one',
      'Live WhatsApp inbox with staff notes, assignment and one-tap takeover from the AI',
      'Order board and a packing checklist for a tablet, with substitutions approved by the customer and a pickup code',
      'Cash, UPI, split and khata payments, with money counted in whole paise',
      'Stock that cannot go below zero, and Excel import for products and customers',
      'Bulk messages in seven steps, with quiet hours, pause and cancel, and consent checked again before each one is sent',
      'Festival calendar and a poster maker in the browser',
      'Staff roles, an audit log, encrypted keys and signed webhooks',
    ],
    stack: {
      Web: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'TanStack Query', 'Socket.io'],
      Backend: ['NestJS 12', 'Prisma 7', 'BullMQ', 'WhatsApp Cloud API', 'Claude SDK'],
      Data: ['PostgreSQL 17', 'Redis', 'S3 storage'],
      Infra: ['Docker Compose', 'Caddy', 'Vitest', 'Playwright'],
    },
    numbers: [
      { value: '6', label: 'ways of writing understood, from Gujarati to Hinglish' },
      { value: '13', label: 'order statuses, each step checked by the server' },
      { value: '33', label: 'pages in one app' },
    ],
    status: [
      ['The app', 'Built, with a practice mode that works from the first message to pickup.'],
      ['Live WhatsApp', 'Kirana Desk has been tested with simulated WhatsApp messages, not yet with a live shop number. Going live needs the shop’s own Meta account.'],
      ['Voice notes and photos of lists', 'Prepared in the code and tested with simulated answers, not yet with a live service.'],
    ],
  },
  {
    id: 'aarav-hospital',
    updated: '2026-12-30',
    image: '/shots/aarav-hospital.webp',
    topic: 'hospital management software',
    kind: 'freelance',
    title: 'Aarav Hospital',
    name: 'the Aarav Hospital system',
    tagline: "Hospital management for a children's hospital",
    description:
      'See how the Aarav Hospital system connects reception, the outpatient queue, prescriptions and vaccination schedules for a children’s hospital.',
    sector: 'Healthcare',
    year: '2026',
    platform: 'web',
    accent: '#C2407A',
    categories: ['saas'],
    summary:
      'Aarav Hospital’s app runs reception, the OPD queue, doctor consultations, prescriptions, beds and the full child vaccination schedule. It is built to stay fast and simple for busy front-desk staff.',
    problem:
      'Paper OPD slips, doctors re-asking the same history, and vaccination dates tracked in a notebook. Parents missed doses and nobody noticed.',
    solution:
      'A React SPA on an Express + PostgreSQL API. Each doctor sees only their own patients. I also did a full stability and performance pass: added indexes, made every read a single round trip, and found the real bottleneck was a database hosted in Ohio for a hospital in India.',
    features: [
      'Reception registers the child, picks a doctor and sends them to the OPD queue',
      'Doctor screen for vitals, symptoms, history, investigations, diagnosis, Rx, advice and follow-up',
      'Printable prescriptions',
      'Live bed board: vacant, occupied, cleaning, maintenance, with admit, shift and discharge',
      'IAP immunisation schedule generated from date of birth, with overdue and upcoming doses and a printable vaccine card',
      'WhatsApp messages to parents from the hospital’s own number: single messages, broadcasts, a log and retry',
      'Appointments, certificates and analytics',
    ],
    stack: {
      Web: ['React', 'Vite', 'html2pdf'],
      Backend: ['Node.js', 'Express', 'JWT', 'WhatsApp Cloud API'],
      Data: ['PostgreSQL', 'Neon'],
    },
    numbers: [
      { value: '25', label: 'screens' },
      { value: '1', label: 'round trip per screen' },
      { value: 'IAP', label: 'vaccine schedule built in' },
    ],
  },
  {
    id: 'genzkrp',
    image: '/shots/genzkrp.webp',
    topic: 'bank automation tool',
    kind: 'freelance',
    product: true,
    title: 'GenzKRP',
    tagline: 'Bulk automation for bank staff on the government Kisan Rin Portal',
    description:
      'Explore GenzKRP, a Windows application that helps bank staff process batches of Kisan Credit Card loan records and claims from Excel.',
    sector: 'Banking · Agriculture',
    year: '2026',
    platform: 'desktop',
    accent: '#B8860B',
    categories: ['desktop', 'saas'],
    summary:
      'A paid Windows tool that lets bank branch staff upload, approve and download KCC crop loans and interest claims in bulk from Excel, instead of one at a time.',
    problem:
      'Branch staff were entering hundreds of Kisan Credit Card loans and subsidy claims by hand on a slow government portal, one record at a time.',
    solution:
      'A Java desktop app that signs in to the portal as the user and runs the work in bulk from Excel sheets, with maker and checker roles. I also built the business around it: a licensing API on Vercel checks every sign-in against a paid subscription, and an admin portal manages customers, payments and app updates.',
    features: [
      'Bulk upload, approve, delete, fetch and download of loans and claims from Excel',
      'Maker (branch user) and checker (branch head) flows',
      'Interest Subvention and Prompt Repayment Incentive claims',
      'Subscription check on every sign-in, with a sign-in log',
      'Admin portal: customers, payments, stop/resume, publish updates',
      'Auto-update for installed copies',
    ],
    stack: {
      Desktop: ['Java', 'FlatLaf', 'Apache POI', 'SQLite', 'JNA'],
      Backend: ['Node.js', 'Express', 'Vercel'],
      Web: ['React', 'Vite'],
      Data: ['PostgreSQL', 'Neon'],
    },
    numbers: [
      { value: 'Bulk', label: 'instead of one-by-one entry' },
      { value: 'SaaS', label: 'licensed per user' },
      { value: 'Auto', label: 'updates to every install' },
    ],
    status: [
      ['Data', 'The working data stays in a file on the PC.'],
      ['Internet', 'Needed for the government portal and for the subscription check at sign-in.'],
    ],
  },
  {
    id: 'allmarc',
    image: '/shots/allmarc.webp',
    topic: '3D industrial website',
    kind: 'freelance',
    title: 'Allmarc Industries',
    name: 'the Allmarc site',
    tagline: '3D product website for a heavy engineering company',
    description:
      'Explore the Allmarc Industries website, where 150 interactive 3D models help buyers inspect industrial equipment across a 237-page catalogue.',
    sector: 'Oil & gas · Civil engineering',
    year: '2026',
    platform: 'site',
    accent: '#5B5F97',
    categories: ['website'],
    summary:
      'A fast, cinematic website with interactive 3D models of industrial equipment, generated into hundreds of SEO-ready static pages.',
    problem:
      'Their catalogue lived in PDFs. Buyers could not see the equipment, and the old site was slow and invisible on Google.',
    solution:
      'I wrote a small static site generator that turns content into 237 plain HTML pages, then layered Three.js 3D viewers, GSAP scroll animation and Lenis smooth scrolling on top. A tiny Node server handles Brotli/Gzip, video streaming and caching.',
    features: [
      '237 statically generated, SEO-optimised pages',
      'Interactive Three.js viewers for plant modules, chambers and shoring systems',
      'GSAP ScrollTrigger animation synced with Lenis smooth scroll',
      'Instant client-side search across every page',
      'Brotli / Gzip compression, HTTP 206 video streaming and ETag caching',
    ],
    stack: {
      Web: ['Three.js', 'GSAP', 'Lenis', 'HTML/CSS'],
      Build: ['Node.js', 'Cheerio', 'custom static generator'],
      Infra: ['Vercel'],
    },
    numbers: [
      { value: '237', label: 'static pages' },
      { value: '150', label: '3D models in interactive viewers' },
      { value: '0', label: 'framework runtime shipped' },
    ],
  },

  {
    id: 'bazaartop',
    image: '/shots/bazaartop.webp',
    imageKind: 'illustration',
    topic: 'seller leaderboard',
    kind: 'personal',
    // Shown instead of the generic label on the case-study page.
    kindLabel: 'My own product · built solo, not client work',
    title: 'BazaarTop',
    tagline: 'Paid featured-product leaderboard for Indian online sellers',
    description:
      'See how BazaarTop combined a seller directory and paid product rankings in a personal marketplace project whose deployment is currently paused.',
    sector: 'Marketplace · Advertising',
    year: '2026',
    platform: 'web',
    accent: '#D9480F',
    categories: ['saas'],
    liveUrl: 'https://www.bazaartop.in',
    liveStatus: 'paused', // Vercel answers 402: deployment paused
    liveChecked: '2026-12-07',
    summary:
      'A directory where sellers on Instagram, WhatsApp or their own store list a product and pay to rank higher. Shoppers browse the board and buy directly from the seller.',
    problem:
      'Small sellers have no affordable place to get a product noticed, and a "pay to rank" board only works if a payment can never be credited twice, faked or lost.',
    solution:
      'A NestJS API and a Next.js front end in one workspace, sharing a single category list. A rank only moves when a signed Razorpay webhook arrives: the signature is checked on the raw request body, and the payment and the listing total are updated in one database transaction, so a repeated delivery is credited exactly once.',
    features: [
      'Three boards: all-time, today and trending, each also per category and subcategory',
      '21 categories and 105 subcategories, chosen with a searchable icon picker',
      'Razorpay checkout with signed, idempotent webhooks; GST stored separately from the ranking fee',
      'Guest checkout with just an email; optional Google sign-in for "My listings"',
      'Email when a listing is overtaken, rate-limited to one per listing per hour, with one-click unsubscribe',
      'Admin moderation of listings',
      'Sitemap that splits into an index above 50,000 URLs; link rules that reject shorteners and affiliate links',
    ],
    stack: {
      Web: ['Next.js 15', 'React 19', 'Tailwind CSS 4'],
      Backend: ['NestJS 11', 'TypeScript', 'Prisma 6', 'Razorpay'],
      Data: ['PostgreSQL 16'],
      Infra: ['Vercel', 'npm workspaces'],
    },
    numbers: [
      { value: '21', label: 'categories, 105 subcategories' },
      { value: '1×', label: 'each payment credited, however often the webhook repeats' },
      { value: '3', label: 'leaderboards: all-time, today, trending' },
    ],
  },
  {
    id: 'president-hotel',
    image: '/shots/president-hotel.webp',
    topic: 'hotel website',
    kind: 'freelance',
    title: 'President Hotel & Resort',
    name: 'the President Hotel site',
    tagline: 'Scroll-driven website for a hotel and a resort in Surendranagar',
    description:
      'See how President Hotel and Resort presents two properties on one website and sends booking enquiries to WhatsApp with guest details prefilled.',
    sector: 'Hospitality',
    year: '2026',
    platform: 'site',
    accent: '#B08D57',
    categories: ['website'],
    liveUrl: 'https://presidenthotel.vercel.app',
    liveStatus: 'paused', // Vercel answers 402: deployment paused
    liveChecked: '2026-12-07',
    summary:
      'An eight-page website for two properties, a city hotel and a highway resort, with rooms, dining, weddings and events, and booking enquiries that go straight to WhatsApp.',
    problem:
      'Two properties under one name needed one site that shows both, and the owners wanted bookings to reach them on WhatsApp without running a server.',
    solution:
      'Plain HTML, CSS and JavaScript with no framework and no build step, so the folder can be uploaded to any host as it is. The header, menu, footer and booking widgets come from one shared file. Forms open WhatsApp with the guest\u2019s details already written.',
    features: [
      'Eight pages: home, the hotel, the resort, dining, weddings and events, experience, our story, contact',
      'Booking and enquiry forms that open WhatsApp pre-filled',
      'Hero slideshow, an image that grows to full screen, a horizontal "journey" driven by vertical scroll',
      'Stacking cards, drifting photo rows with a lightbox, word-by-word headings',
      'Smooth scrolling with Lenis and a progress line in place of the scrollbar',
      'Responsive at desktop, tablet and phone widths',
    ],
    stack: {
      Web: ['HTML', 'CSS', 'JavaScript', 'Lenis'],
      Infra: ['Vercel'],
    },
    numbers: [
      { value: '8', label: 'pages' },
      { value: '2', label: 'properties on one site' },
      { value: '0', label: 'frameworks or build steps' },
    ],
  },
  {
    id: 'krishna-stone',
    image: '/shots/krishna-stone.webp',
    imageKind: 'illustration',
    topic: 'supplier website',
    kind: 'freelance',
    title: 'Krishna Stone Suppliers',
    name: 'the Krishna Stone site',
    tagline: 'Catalogue website for a stone supplier in Gujarat',
    description:
      'Explore the Krishna Stone Suppliers website, where buyers browse materials and their uses and request a quote by WhatsApp, phone or email.',
    sector: 'Construction materials',
    year: '2026',
    platform: 'site',
    accent: '#C2703D',
    categories: ['website'],
    liveUrl: 'https://krishnastonesupplyers.in',
    liveStatus: 'paused', // Vercel answers 402: deployment paused
    liveChecked: '2026-12-07',
    summary:
      'A fast static site with a materials catalogue, applications, a gallery and a quote request that hands the enquiry to WhatsApp, phone or email.',
    problem:
      'A local supplier needed to be found online and to receive enquiries, with nothing to host, patch or pay for each month.',
    solution:
      'A Next.js site exported to plain HTML, CSS and JavaScript, so there is no server, database or CMS to maintain. Product pages are generated from one list at build time. Fonts are self-hosted, and every animation is done with CSS and Motion rather than a heavier animation library.',
    features: [
      'Materials catalogue with a generated page for each product',
      'Applications, gallery, FAQ and privacy pages',
      'Request-a-quote form that composes the enquiry for WhatsApp, phone or email',
      'Sitemap, robots file and a generated share image',
      'Type checking, linting and build run as one check',
    ],
    stack: {
      Web: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Motion'],
      Infra: ['Static export', 'Vercel'],
    },
    numbers: [
      { value: '9', label: 'product pages, generated from one list' },
      { value: '0', label: 'servers or databases to maintain' },
      { value: '3', label: 'ways to enquire: WhatsApp, phone, email' },
    ],
    status: [['Catalogue', 'The entries and photographs are placeholders until the client supplies their own.']],
  },
  {
    id: 'aapnu-kathiyawad',
    updated: '2026-12-30',
    image: '/shots/aapnu-kathiyawad.webp',
    topic: 'restaurant billing and kitchen orders',
    kind: 'freelance',
    title: 'Aapnu Kathiyawad POS',
    name: 'the Aapnu Kathiyawad POS',
    tagline: 'Restaurant point of sale with KOT, a live kitchen screen and QR ordering',
    description:
      'Follow a restaurant order from QR menu to kitchen ticket, table billing and GST receipt in the browser-based Aapnu Kathiyawad point-of-sale system.',
    sector: 'Restaurant · Hospitality',
    year: '2026',
    platform: 'web',
    accent: '#C8553D',
    categories: ['saas'],
    liveUrl: 'https://aapnu-kathiyavadi.vercel.app',
    liveStatus: 'offline', // Vercel answers 404: DEPLOYMENT_NOT_FOUND
    liveChecked: '2026-12-07',
    summary:
      'A complete point of sale for one restaurant: billing, kitchen tickets, tables, QR ordering by guests, GST bills and reports, opened in a browser on any phone, tablet or PC in the shop.',
    problem:
      'Orders went from waiter to kitchen on paper, guests waited for someone to take their order, and the owner had no clear picture of daily sales or GST.',
    solution:
      'A React app on a Node + Express API with PostgreSQL. Live updates run through the database, so the kitchen screen gets a new ticket within a second and every screen reconnects by itself when the Wi-Fi drops. It runs online on Vercel or on one computer in the restaurant that serves every device on the shop Wi-Fi.',
    features: [
      'Billing: pick a table, tap dishes, send the KOT, then take cash, UPI, card, split or due payments with discounts',
      'Live kitchen display with a sound alert, Start → Ready → Served steps and timers that turn red when an order is late',
      'The waiter’s phone rings with "Food ready · Table 3"',
      'QR ordering: guests scan the table’s code, order from their own phone without an app or login, and track the order',
      'Role-based logins for owner, cashier, waiter and kitchen, each seeing only its own screens',
      'GST invoices with a UPI QR, printed by browser, by the RawBT Android app, or straight to the shop’s LAN thermal printer over ESC/POS',
      'Reports by day, hour, dish, payment method and GST rate; voids need a reason; CSV export and backups',
    ],
    stack: {
      Web: ['React', 'Vite', 'Tailwind CSS 4', 'React Router'],
      Backend: ['Node.js', 'Express', 'ESC/POS printing'],
      Data: ['PostgreSQL', 'Neon'],
      Infra: ['Vercel'],
    },
    numbers: [
      { value: '14', label: 'screens, from POS to QR menu' },
      { value: '4', label: 'staff roles' },
      { value: '3', label: 'ways to print a bill' },
    ],
  },
  {
    id: 'velocity',
    image: '/shots/velocity.webp',
    imageKind: 'illustration',
    topic: 'sponsorship marketplace',
    kind: 'personal',
    kindLabel: 'My own product · pre-launch, not client work',
    title: 'Velocity',
    tagline: 'Sponsorship marketplace for athletes, creators, brands and event organisers',
    description:
      'Explore Velocity, my own pre-launch sponsorship platform, where creators list packages and brands plan campaigns, with administration and finance tools.',
    sector: 'Sports · Creator economy',
    year: '2026',
    platform: 'web',
    accent: '#3B6FD9',
    categories: ['saas', 'ai'],
    summary:
      'An India-first marketplace where athletes and creators sell packages and logo space, and brands, agencies and event organisers run sponsorship campaigns, with an admin console for operations and finance.',
    problem:
      'Sponsorship deals between brands and athletes run on DMs, spreadsheets and trust: no shared contract, no escrow, no record of what was delivered and no clean way to pay many people.',
    solution:
      'A Next.js 16 app on PostgreSQL with Prisma, Better Auth and BullMQ jobs. Every deal moves through explicit states: application, negotiation, two-party signing, funding, deliverable approval and publication. Razorpay Route handles marketplace payouts, and refunds require a second person to approve.',
    features: [
      'Multiple workspaces per account with 18+ onboarding, verification and a workspace switcher',
      'Creator marketplace: packages, add-ons, weekly availability, slot search, quotes, checkout and a delivery studio',
      'Sponsorship campaigns with invitations, shortlists, negotiation and two-party signing',
      'Logo placements: athletes sell space on a 2D body and apparel selector, brands preview their artwork',
      'Agencies manage client brands with per-client access grants; event organisers handle accreditation',
      'Admin console: verifications, payment reconciliation, refunds with separation of duties, payouts, disputes, moderation and audit',
      'AI drafting with the Claude SDK behind a feature flag',
    ],
    stack: {
      Web: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Radix UI'],
      Backend: ['Better Auth', 'Hono', 'BullMQ', 'Razorpay Route', 'Anthropic SDK'],
      Data: ['PostgreSQL 16', 'Prisma 7', 'Redis', 'S3-compatible storage'],
      Infra: ['Docker', 'Vitest', 'Playwright'],
    },
    numbers: [
      { value: '38/38', label: 'unit and integration tests passing' },
      { value: '11/11', label: 'end-to-end tests on desktop, Pixel 7 and iPad' },
      { value: '5', label: 'kinds of user, one account' },
    ],
    status: [['Launch', 'Not live yet. The core flows work end to end; going live waits on live payment keys and KYC, email, storage and a legal review.']],
  },
  {
    id: 'aurra-green',
    image: '/shots/aurra-green.webp',
    topic: 'real-estate 3D walkthrough website',
    kind: 'freelance',
    title: 'Aurra Green',
    name: 'the Aurra Green 3D site',
    tagline: 'Real-estate website with a live 3D walkthrough of every flat',
    description:
      'See a 3D walkthrough for Aurra Green in Vasna, Ahmedabad. The project lets buyers select a floor and explore furnished rooms using sample availability.',
    sector: 'Real estate',
    year: '2026',
    platform: 'site',
    accent: '#4E8A5A',
    categories: ['website'],
    summary:
      'A marketing site for a tower of 3 BHK flats in Vasna, Ahmedabad. Buyers pick a floor on the tower and then walk through the flat in 3D, room by room.',
    problem:
      'Buyers could not picture a flat from a brochure and a floor plan, and the builder wanted the site to sell the home before a site visit.',
    solution:
      'A static site in plain JavaScript modules and Three.js, with 3D assets I made myself: the tower, the furnished interiors and the surrounding city. The camera zooms into the tower, comes in from the street, lands on the balcony and glides through the glass door. Clicking a room walks the camera there through the real doorways, using path-finding over a graph of the rooms.',
    features: [
      'Choose your floor: hover the tower render to see each floor as available, booked or sold',
      'Live 3D walkthrough with furnished, textured interiors and golden-hour lighting',
      'Camera moves through real doorways between rooms, found by path-finding',
      'A surrounding city, a dollhouse view and a switch between the two flats on each floor',
      '2D floor plans, gallery, amenities, specifications, location and WhatsApp enquiry',
      'No backend: availability is edited in one data block',
    ],
    stack: {
      Web: ['Three.js r160', 'JavaScript (ES modules)', 'HTML', 'CSS'],
      Infra: ['Static hosting'],
    },
    numbers: [
      { value: '3D', label: 'walkthrough of every flat' },
      { value: '12', label: 'flats on 6 floors' },
      { value: '0', label: 'servers to run' },
    ],
    status: [
      ['Launch', 'The site is not launched yet.'],
      ['Availability and RERA number', 'The flats shown as available, booked or sold are samples, not real stock, and the RERA number is a placeholder until launch.'],
    ],
  },
  {
    id: 'vadwala-dham',
    image: '/shots/vadwala-dham.webp',
    topic: 'bilingual temple website and CMS',
    kind: 'freelance',
    title: 'Vadwala Mandir, Dudhrej',
    name: 'the Vadwala Dham site',
    tagline: 'Bilingual temple website with an admin panel for every section',
    description:
      'See how the team at Vadwala Mandir manages temple news, festival information and other content across a Gujarati-first site with English support.',
    sector: 'Religious trust',
    year: '2026',
    platform: 'web',
    accent: '#D08A2E',
    categories: ['website'],
    summary:
      'A Gujarati-first website, with English, for Shri Vadwala Mandir at Dudhrej Dham and its trust. The temple team updates every page, from history to festivals to donations, without calling a developer.',
    problem:
      'The temple’s history, activities and festival news lived in pamphlets and WhatsApp forwards, and every website change needed a developer.',
    solution:
      'A React site on an Express + MongoDB API with images on Cloudinary. Every content type has its own admin screen, from the Acharya Parampara pages to homepage banners and per-page SEO. The project went through a first version, a design prototype and a rebuilt second version, now one monorepo.',
    features: [
      'Home, history, Acharya Parampara with a page per guru, activities, festivals, Gaushala, gallery, videos, donate and contact',
      'Dhaja (temple flag) booking, donation items and payment details for devotees',
      'Announcements, homepage banners, per-page SEO and a contact inbox',
      'Admin panel with login, dashboard and an editor for every content type, with image uploads',
      'Dark and light mode, designed for phones first',
    ],
    stack: {
      Web: ['React', 'Vite', 'React Router'],
      Backend: ['Node.js', 'Express', 'JWT', 'Cloudinary'],
      Data: ['MongoDB', 'Mongoose'],
      Infra: ['Vercel'],
    },
    numbers: [
      { value: '21', label: 'data models' },
      { value: '19', label: 'API route groups' },
      { value: '10', label: 'public pages' },
    ],
  },
  {
    id: 'rect',
    image: '/shots/rect.webp',
    imageKind: 'illustration',
    topic: 'education trust website and admin',
    kind: 'freelance',
    title: 'RECT',
    name: 'the Raika Trust site',
    tagline: 'Website and admin system for an education trust',
    description:
      'Explore the Raika Education Charitable Trust site and the publishing tools its team uses for exam notices, results, announcements and video guides.',
    sector: 'Education · NGO',
    year: '2026',
    platform: 'web',
    accent: '#2E6F95',
    categories: ['website', 'saas'],
    summary:
      'A website and content system for the Raika Education Charitable Trust that publishes government exam information, results, announcements and video guides for students.',
    problem:
      'Students heard about exams and results late, by word of mouth, and the trust had no safe way to let several volunteers publish updates.',
    solution:
      'A Next.js front end on an Express + TypeScript API with MongoDB. Admins get roles with fine-grained permissions and every change lands in an audit log. Logout blacklists the token, HTML is sanitised, and inputs are validated with Zod.',
    features: [
      'Government exams and results, each with a list and a detail page',
      'Announcements, video guides, enquiries and feedback',
      'Admin roles with fine-grained permissions',
      'CMS blocks, a media library, SEO entries and site settings',
      'Audit logs, forgot and reset password, and rate limiting',
    ],
    stack: {
      Web: ['Next.js', 'TypeScript', 'Radix UI', 'TanStack Query', 'React Hook Form'],
      Backend: ['Express', 'TypeScript', 'Zod', 'Winston'],
      Data: ['MongoDB', 'Upstash Redis', 'Vercel Blob'],
      Infra: ['Vercel'],
    },
    numbers: [
      { value: '15', label: 'backend modules' },
      { value: '16', label: 'data models' },
      { value: 'RBAC', label: 'permissions for every admin' },
    ],
  },
  {
    id: 'utkal-samaj',
    image: '/shots/utkal-samaj.webp',
    imageKind: 'illustration',
    topic: 'community member portal',
    kind: 'freelance',
    title: 'Utkal Sanskritik Seva Samiti',
    name: 'the Utkal Samaj portal',
    tagline: 'Community portal with member logins, a blood-donor directory and an org chart',
    description:
      'See how the Utkal community portal brings member sign-in, events, local units and an interactive organisation chart into one website.',
    sector: 'Community · Non-profit',
    year: '2026',
    platform: 'web',
    accent: '#B0413E',
    categories: ['website', 'saas'],
    summary:
      'A website and member portal for an Odia cultural and social organisation, with events, its units and an interactive organisation chart.',
    problem:
      'The organisation’s members, events and blood donors were tracked in registers and group chats, so finding a donor in an emergency took phone calls.',
    solution:
      'A Next.js and Material UI front end on an Express + MongoDB API. Members sign in with a one-time code as a second factor, and files upload straight to S3 with presigned URLs.',
    features: [
      'Events, gallery, projects, success stories and a page for each unit',
      'Interactive organisation chart of the team',
      'Member sign-up with two-factor OTP sign-in, profiles and event registration',
      'Blood-group directory and blood-donation records',
      'Admin for content, events, gallery, team, testimonials, donations and a thought of the day',
    ],
    stack: {
      Web: ['Next.js 14', 'React 18', 'Material UI 7', 'Tailwind CSS', 'Framer Motion', 'D3'],
      Backend: ['Express', 'express-validator', 'AWS S3', 'Cloudinary'],
      Data: ['MongoDB', 'Mongoose'],
      Infra: ['Vercel'],
    },
    numbers: [
      { value: '2FA', label: 'OTP sign-in for members' },
      { value: '4', label: 'units with their own pages' },
      { value: 'S3', label: 'direct, presigned uploads' },
    ],
  },
  {
    id: 'ganga-dairy',
    image: '/shots/ganga-dairy.webp',
    imageKind: 'illustration',
    topic: 'dairy e-commerce store',
    kind: 'freelance',
    title: 'Ganga Dairy Farm',
    name: 'the Ganga Dairy store',
    tagline: 'Direct-to-consumer store for a ghee and dairy brand, with its own back office',
    description:
      'Explore Ganga Dairy Farm’s online store, from selecting ghee pack sizes and applying coupons to managing stock, orders and lab reports.',
    sector: 'Food · D2C e-commerce',
    year: '2026',
    platform: 'web',
    accent: '#C99A2E',
    categories: ['website', 'saas'],
    summary:
      'A full online store for a ghee brand: pack-size variants, cart, coupons, checkout and order tracking, plus an admin back office for stock, orders and lab reports.',
    problem:
      'A small dairy brand sold through marketplaces that took a large cut and gave it no customer data, and buyers wanted proof of purity before paying.',
    solution:
      'A Next.js 14 store and admin in one TypeScript app with Prisma. Every stock change needs a reason and is logged, cancelling an order puts the stock back automatically, and lab reports can be searched by batch.',
    features: [
      'Pack sizes from 250 g to 1 kg with instant price, SKU and stock',
      'Mini cart with a free-shipping progress bar, coupons and COD or online checkout',
      '7-stage order tracking and a customer account with orders and addresses',
      'Batch-wise lab report search, Bilona process page, recipes and blog',
      'Admin dashboard: revenue, orders, average order value, low stock, funnel and top sellers',
      'Inventory with reasoned adjustments and movement logs; courier tracking',
    ],
    stack: {
      Web: ['Next.js 14', 'TypeScript', 'Tailwind CSS'],
      Backend: ['Prisma', 'JWT', 'Zod'],
      Data: ['SQLite'],
      Infra: ['Vercel'],
    },
    numbers: [
      { value: '26', label: 'database models' },
      { value: '10', label: 'admin sections' },
      { value: '7', label: 'order tracking stages' },
    ],
    status: [['Online payment', 'Simulated until the client connects a gateway.']],
  },
  {
    id: 'vedhasaya',
    updated: '2026-12-30',
    image: '/shots/vedhasaya.webp',
    imageKind: 'illustration',
    topic: 'clinic booking system',
    kind: 'freelance',
    title: 'Vedhasaya Pain & Spine Center',
    name: 'the Vedhasaya booking system',
    tagline: 'Appointment booking and clinic website for a pain specialist',
    description:
      'See how an Ahmedabad pain clinic manages appointments, weekly schedules, breaks and holidays through the Vedhasaya website and admin portal.',
    sector: 'Healthcare',
    year: '2026',
    platform: 'web',
    accent: '#2F8F8A',
    categories: ['saas', 'website'],
    summary:
      'A clinic website and outpatient booking system for a pain and spine specialist in Ahmedabad, with an admin portal for appointments, availability and content.',
    problem:
      'Patients booked by phone during clinic hours, slots got double-booked, and the doctor’s staff kept the diary on paper.',
    solution:
      'A MERN app. Patients pick from the next 14 working days and see live availability. The server checks every slot in the Indian time zone before it saves a booking, so a time that is already taken is refused. The admin sets weekly templates of shifts, slot lengths and breaks, and blocks holidays.',
    features: [
      'Doctor profile and a page per treatment: sciatica, back pain, neck pain, frozen shoulder and more',
      'Slot booking over the next 14 working days, skipping Sundays and holidays',
      'Booking questionnaire and a confirmation screen listing what to bring',
      'Admin dashboard with pending, confirmed, completed and cancelled counts',
      'Weekly availability templates, holiday and slot blocking',
      'CMS for services, FAQs, testimonials, hero text and SEO',
    ],
    stack: {
      Web: ['React', 'Vite', 'Tailwind CSS 4'],
      Backend: ['Node.js', 'Express', 'JWT'],
      Data: ['MongoDB', 'Mongoose'],
      Infra: ['Vercel'],
    },
    numbers: [
      { value: '14', label: 'days of bookable slots' },
      { value: 'IST', label: 'every slot checked on the server' },
      { value: '5', label: 'treatment pages' },
    ],
  },
  {
    id: 'business-websites',
    image: '/shots/business-websites.webp',
    imageKind: 'illustration',
    topic: 'jeweller, clinic and salon websites',
    kind: 'freelance',
    group: 6,
    kindLabel: 'Six client websites · built solo',
    title: 'More business websites',
    name: 'these websites',
    tagline: 'Jewellers, a hospital, a salon and a wedding invitation',
    description:
      'Explore six small website projects covering jewellery, maternity care, salon services and a personalised wedding invitation.',
    sector: 'Retail · Healthcare · Beauty',
    year: '2026',
    platform: 'site',
    accent: '#A8744F',
    categories: ['website'],
    summary:
      'Smaller sites for local businesses: three jewellers, a maternity hospital, a ladies’ salon and an animated wedding invitation with a personal link for every guest.',
    problem:
      'Each business needed to look trustworthy online and turn visitors into WhatsApp or phone enquiries, quickly and on a small budget.',
    solution:
      'The right size of build for each one. Bhawani Jewellers in Palghar got a Next.js site with an admin panel, a live gold-rate widget and, in its second version, customer login, cart and wishlist. The others are fast React sites, and the wedding invitation is plain HTML with a page that generates a personalised link for each guest.',
    features: [
      'Bhawani Jewellers, Palghar: live 24K / 22K gold rates, collections, enquiries and an admin panel for products, rates and blog',
      'Bhavani Jewellers, Surendranagar, and Somnath Jewellers, Talala: brand sites for gold, silver and diamond collections',
      'Upasana Hospital, Surendranagar: maternity and women’s healthcare services, doctors and facilities',
      'Bellerizza Ladies Salon, Ahmedabad: hair, makeup, bridal and skin services with a gallery',
      'Dhara & Pranjal: an animated wedding invitation with music and a personal link for each guest',
    ],
    stack: {
      Web: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion'],
      Backend: ['Prisma', 'JWT (jose)', 'sharp'],
      Data: ['MongoDB', 'PostgreSQL'],
      Infra: ['Vercel'],
    },
    numbers: [
      { value: '6', label: 'sites for local businesses' },
      { value: '1', label: 'with a full admin panel' },
      { value: 'Live', label: 'gold rates on the jeweller’s home page' },
    ],
    note: 'Some of these sites started from a generated design and were then customised by hand.',
  },
  {
    id: 'experiments',
    image: '/shots/experiments.webp',
    imageKind: 'illustration',
    topic: 'AI and IoT reference builds',
    kind: 'personal',
    group: 6,
    kindLabel: 'Personal experiments · built solo',
    title: 'Experiments & open source',
    tagline: 'AI pipelines, IoT telemetry, a call-centre backend and small tools',
    description:
      'Browse Pragnesh Kalotara’s personal reference builds for document extraction, IoT telemetry, call handling and shared-desk booking.',
    sector: 'Personal · Open source',
    year: '2026',
    platform: 'web',
    accent: '#6B5CA5',
    categories: ['ai', 'iot', 'saas'],
    summary:
      'Smaller projects I build to try ideas end to end: an AI document pipeline, an IoT telemetry platform, an AI call-centre backend, a desk booking system and a family photo cloud.',
    problem:
      'Client work rarely lets me try a new architecture from a blank page, so I build reference versions of the systems I care about in my own time.',
    solution:
      'Each one is small and honest about its size: a working reference implementation with Docker, tests where it matters, and a README that explains the design. None of them is presented as a production system.',
    features: [
      'DataPilot: OCR and GPT-4o extraction from PDFs and invoices, validated against JSON schemas with per-field confidence scores',
      'TelemetryOS: MQTT → Kafka → rule engine and anomaly detection → TimescaleDB, with live WebSocket alerts',
      'VoxDesk: Twilio calls with live transcription, GPT-4o call summaries and automatic support tickets',
      'Co-working booking: desks and rooms where PostgreSQL itself refuses overlapping bookings',
      'Family Storage: a private photo and video cloud on Google Drive, with a separate folder for each family member',
      'An automated video channel: Gemini script, ElevenLabs voice, MoviePy video and scheduled upload',
    ],
    stack: {
      Backend: ['NestJS', 'Node.js', 'Express', 'BullMQ', 'Kafka', 'MQTT', 'Twilio'],
      AI: ['OpenAI', 'Gemini', 'ElevenLabs', 'Deepgram'],
      Data: ['PostgreSQL', 'TimescaleDB', 'MongoDB', 'Redis'],
      Web: ['Next.js', 'React'],
      Infra: ['Docker', 'GitHub Actions', 'Vercel'],
    },
    numbers: [
      { value: '6', label: 'reference projects' },
      { value: '3', label: 'linked to public code on GitHub' },
      { value: 'Docker', label: 'one command to run each' },
    ],
    note: 'These are reference implementations, from a few hundred to about two thousand lines each, not load-tested production systems.',
    links: [
      { name: 'DataPilot', url: repos.DataPilot, text: 'Reads PDFs and invoices and returns checked, structured data.' },
      { name: 'TelemetryOS', url: repos.TelemetryOS, text: 'Takes in device messages, applies rules and sends live alerts.' },
      { name: 'VoxDesk', url: repos.VoxDesk, text: 'Handles phone calls, writes them down and opens support tickets.' },
    ],
  },

  // Built while employed
  {
    id: 'besecure',
    image: '/shots/besecure.webp',
    imageKind: 'illustration',
    topic: 'access governance SaaS',
    kind: 'team',
    title: 'BeSecure',
    tagline: 'Multi-tenant security & access governance platform',
    description:
      'Read about Pragnesh Kalotara’s role on the BeSecure team, including permission checks and separation of data across customer accounts.',
    sector: 'Enterprise B2B · Binstellar',
    year: '2026',
    platform: 'web',
    accent: '#1F7A8C',
    categories: ['saas'],
    summary:
      'An enterprise IAM platform: fine-grained permissions, explicit-deny rules and strict tenant isolation across 30+ backend modules.',
    problem:
      'Enterprise customers need granular permissions, protection against privilege escalation and zero data leakage between tenants.',
    solution:
      'As team lead I designed the access-control engine and the route guards, with in-process snapshot caching backed by database version probes, and built the React admin dashboards.',
    features: [
      'Access-control engine with discrete permission keys and explicit-deny precedence',
      'Sub-millisecond permission checks with snapshot caching',
      'Tenant context derived from authenticated membership across 30+ modules',
      'Time-bound break-glass support access with full state-diff audit',
      'Admin dashboards with PrimeReact and ApexCharts',
      'Excel and PDF audit exports',
    ],
    stack: {
      Web: ['React', 'Vite', 'Redux Toolkit', 'PrimeReact', 'Tailwind CSS'],
      Backend: ['NestJS', 'TypeScript', 'TypeORM', 'SAML 2.0', 'OAuth 2.0'],
      Data: ['PostgreSQL'],
    },
    numbers: [
      { value: '<1ms', label: 'permission check' },
      { value: '30+', label: 'tenant-isolated modules' },
      { value: '100%', label: 'audited support access' },
    ],
  },
  {
    id: 'hms-enterprise',
    image: '/shots/hms-enterprise.webp',
    imageKind: 'illustration',
    topic: 'hospital backend',
    kind: 'team',
    title: 'Hospital Management System',
    name: 'the hospital system',
    tagline: 'Modular healthcare backend with strict data integrity',
    description:
      'Read about a team project connecting patient records, appointments and billing through modular NestJS services and PostgreSQL.',
    sector: 'Healthcare · Team project',
    year: '2025',
    platform: 'web',
    accent: '#3F7D58',
    categories: ['saas'],
    summary: 'Patient records, appointments and billing as modular NestJS services on PostgreSQL.',
    problem: 'Hospitals need transactional consistency across intake, appointments and billing.',
    solution: 'Modular NestJS services, relational PostgreSQL modelling, token auth and Docker for every environment.',
    features: [
      'Patient intake, appointments and billing modules',
      'ACID transactions with TypeORM',
      'Role-based tokens',
      'Dockerised staging and production',
    ],
    stack: {
      Backend: ['NestJS', 'TypeScript', 'TypeORM', 'JWT'],
      Data: ['PostgreSQL'],
      Infra: ['Docker'],
    },
    numbers: [
      { value: '-20%', label: 'patient intake wait' },
      { value: 'ACID', label: 'transactions' },
      { value: 'Docker', label: 'every environment' },
    ],
  },
  {
    id: 'telep-eco',
    image: '/shots/telep-eco.webp',
    imageKind: 'illustration',
    topic: 'IoT telemetry',
    kind: 'team',
    title: 'Telep-Eco',
    tagline: 'Real-time IoT telemetry for 5,000+ devices',
    description:
      'Explore the Telep-Eco team’s live sensor dashboards and the data pipeline that handles telemetry from thousands of connected devices.',
    sector: 'IoT · Rapidise',
    year: '2024',
    platform: 'web',
    accent: '#0E7C66',
    categories: ['iot'],
    summary: 'Ingests and monitors sensor streams from thousands of live devices with live dashboards.',
    problem: 'Thousands of devices streaming at once, over unreliable networks, with little bandwidth to spare.',
    solution: 'Optimised MQTT brokers, event-driven services, WebSocket push to dashboards and time-series storage in MongoDB.',
    features: [
      'MQTT ingestion from 5,000+ concurrent devices',
      'WebSocket push to live dashboards',
      'Time-series aggregation in MongoDB',
      'Event-driven microservices',
    ],
    stack: {
      Backend: ['Node.js', 'MQTT', 'Socket.io'],
      Data: ['MongoDB', 'AWS S3'],
    },
    numbers: [
      { value: '5,000+', label: 'live devices' },
      { value: '99.9%', label: 'uptime' },
      { value: '-25%', label: 'transmission overhead' },
    ],
  },
  {
    id: 'telep-ai',
    image: '/shots/telep-ai.webp',
    imageKind: 'illustration',
    topic: 'AI video analytics',
    kind: 'team',
    title: 'Telep-AI',
    tagline: 'AI video analytics with real-time alerts',
    description:
      'See how the Telep-AI team built cross-platform desktop software to process camera streams and send real-time alerts.',
    sector: 'AI · Rapidise',
    year: '2024',
    platform: 'desktop',
    accent: '#A44A3F',
    categories: ['ai', 'desktop'],
    summary: 'A cross-platform desktop app that reads IP camera streams and raises AI alerts in real time.',
    problem: 'Camera streams needed AI anomaly detection with alerts in well under a second.',
    solution: 'Designed the Electron app core and the RTSP + GStreamer video pipeline feeding the vision model.',
    features: [
      'RTSP camera ingestion and decoding',
      'GStreamer / OpenCV inference pipeline',
      'Cross-platform Electron runtime',
      'Low-latency alert dispatch',
    ],
    stack: {
      Desktop: ['Electron', 'Node.js'],
      AI: ['GStreamer', 'OpenCV', 'RTSP'],
      Data: ['SQLite'],
    },
    numbers: [
      { value: '-50%', label: 'alert latency' },
      { value: '+40%', label: 'frame throughput' },
      { value: '3 OS', label: 'one codebase' },
    ],
  },
  {
    id: 'helpdesk',
    image: '/shots/helpdesk.webp',
    imageKind: 'illustration',
    topic: 'IT helpdesk',
    kind: 'team',
    title: 'Helpdesk System',
    name: 'the helpdesk',
    tagline: 'IT ticketing with Slack and Teams integration',
    description:
      'Explore a team-built helpdesk that routes IT tickets, sends live notifications and connects support staff through chat integrations.',
    sector: 'Internal tools · Rapidise',
    year: '2024',
    platform: 'web',
    accent: '#8C6A1F',
    categories: ['saas'],
    summary: 'Role-based IT ticketing with real-time notifications and chat-bot integrations.',
    problem: 'Ticket routing bottlenecks delayed IT incidents across distributed teams.',
    solution: 'REST APIs, role-based access, WebSocket notifications and Slack / MS Teams webhooks.',
    features: ['Role-based ticket governance', 'Real-time WebSocket notifications', 'Slack and MS Teams integration'],
    stack: {
      Backend: ['Node.js', 'TypeScript', 'WebSockets', 'Slack API', 'MS Teams'],
      Data: ['MongoDB'],
    },
    numbers: [
      { value: '-30%', label: 'response time' },
      { value: '+25%', label: 'operational efficiency' },
      { value: '2', label: 'chat integrations' },
    ],
  },
  {
    id: 'bap-tool',
    image: '/shots/bap-tool.webp',
    imageKind: 'illustration',
    topic: 'quotation engine',
    kind: 'team',
    title: 'BAP-Tool',
    tagline: 'Quotation engine for manufacturing',
    description:
      'Read about BAP-Tool, a team project that automates multi-stage pricing for a manufacturer and creates PDF proposals.',
    sector: 'Manufacturing · Rapidise',
    year: '2023',
    platform: 'web',
    accent: '#4D6A8A',
    categories: ['saas'],
    summary: 'Automated multi-stage pricing and PDF proposals for a manufacturer.',
    problem: 'Manual pricing across manufacturing stages caused slow quotes and billing mistakes.',
    solution: 'An Express pricing engine with token auth and PDF proposals stored on S3.',
    features: ['Multi-stage cost calculation', 'PDF proposal generation on AWS S3', 'JWT authorisation'],
    stack: {
      Web: ['Angular'],
      Backend: ['Node.js', 'Express', 'TypeScript', 'JWT'],
      Data: ['MongoDB', 'AWS S3'],
    },
    numbers: [
      { value: '+40%', label: 'faster proposals' },
      { value: 'S3', label: 'document vault' },
      { value: 'JWT', label: 'secured' },
    ],
  },
]

export const getProject = (id) => projects.find((p) => p.id === id)

// One description per kind of work, used by every page, the metadata and llms.txt alike.
export const KINDS = {
  freelance: {
    label: 'Client project · built solo',
    short: 'Solo client project',
    role: 'Everything: design to deploy',
    roleLine: 'My role: designed and built it alone for the client',
    text: 'solo client work',
  },
  team: {
    label: 'Built inside a team · as engineer / lead',
    short: 'Team project',
    role: 'Engineer / team lead',
    roleLine: 'My role: engineer / team lead inside a product company',
    text: 'team contribution, my part described',
  },
  personal: {
    label: 'My own project · built solo',
    short: 'Own project',
    role: 'Everything: built in my own time',
    roleLine: 'My role: my own project, built alone',
    text: 'my own project, not client work',
  },
}
export const kindOf = (p) => KINDS[p.kind]
export const isSolo = (p) => p.kind !== 'team'

// The words for what a project is, for titles. Falls back to the platform, never to "undefined".
export const platformLabels = { site: 'Website', web: 'Web app', desktop: 'Desktop app', phone: 'Mobile app', combo: 'Web + Android app' }
export const projectTopic = (p) => p.topic || (platformLabels[p.platform] || 'software').toLowerCase()

// The public link, only while it actually works (see liveStatus at the top of this file).
export const liveLink = (p) => (p.liveUrl && p.liveStatus === 'live' ? p.liveUrl : null)

// Whether a visitor can open it today, in one sentence. Pages that mention it use this, so switching
// a project's liveStatus corrects all of them. '' for work that never had a public address.
const reach = { live: 'online for anyone to open', paused: 'paused at the moment', offline: 'offline at the moment' }
export const publicNote = (id) => {
  const p = getProject(id)
  return p.liveUrl ? `Its public site is ${reach[p.liveStatus]}.` : ''
}

// Owning software built for you and using a product that already exists are two different agreements.
// The terms of the second are not published, so the site asks people to ask instead of guessing.
const list = (names) => `${names.slice(0, -1).join(', ')} or ${names.at(-1)}`
export const existingProducts = `Using a product that already exists, such as ${list(projects.filter((p) => p.product).map((p) => p.title))}, is a separate agreement: ask me for its terms.`
export const usingIt = (p) => `Using ${p.title} itself is a separate agreement: ask me for its terms.`

// How my Windows software keeps its data. Every page that speaks about working without internet uses
// this, so none of them can promise more than the products do.
export const windowsStorage =
  'I build Windows software with local storage or a server connection, depending on the workflow. GenzKRP stores its working data on the PC, and goes online for the government portal and the sign-in check. The current version of PharmaDesk requires internet for billing; offline billing would need a separate design.'

// What is finished, what is not, what can be opened and how it can be used: [part, state].
export const statusOf = (p) => [
  ...(p.status || []),
  ...(p.liveUrl && !liveLink(p) ? [['Public site', `Its address is ${reach[p.liveStatus]}, so there is no link to open.`]] : []),
  ...(p.product ? [['Using it', `${p.title} is an existing product. Using it is a separate agreement from having software built: ask me for its terms.`]] : []),
]
// The state of one part, e.g. statusText('tripkoz', 'Android app').
export function statusText(id, part) {
  const row = getProject(id).status?.find(([name]) => name === part)
  if (!row) throw new Error(`projects.js: ${id} has no status "${part}"`)
  return row[1]
}
// Only its first sentence, for a page that mentions the project in passing.
export const statusLine = (id, part) => statusText(id, part).split(/(?<=\.) /)[0]

// The step offered at the end of a case study, and wherever else one project is discussed. It offers
// only what is possible: something I built myself can be shown on a call, a product that belongs to
// a former employer cannot, and public code speaks for itself. `about` names the subject of the
// enquiry on the contact form, which receives nothing but the project's id.
export function caseAction(p) {
  const name = p.name || p.title
  if (p.kind === 'team')
    return {
      label: `Ask about my part in ${name}`,
      text: 'This was built inside a company, so the product is not mine to show. I can explain what I did, how it works and what would carry over to your project.',
      about: `Team project: ${p.title}`,
    }
  if (p.links)
    return {
      label: 'Ask about a build like these',
      text: 'Read the code, or tell me which of these is close to what you need. I will say honestly what it would take to turn it into a product.',
      about: p.title,
    }
  return {
    label: `Request a walkthrough of ${name}`,
    text:
      p.kind === 'personal'
        ? 'It is my own product. Ask to see it on a free 30-minute video call.'
        : 'Ask to see it on a free 30-minute video call. If I cannot show this one, for example because of a client’s data, I say so and show you something else I built.',
    about: `Walkthrough: ${p.title}`,
  }
}

// The figures every page, the metadata and llms.txt quote. Counted here, once.
// `entries` counts portfolio entries: two of them (business-websites, experiments) group several builds.
export function portfolioStats(list = projects) {
  const by = (kind) => list.filter((p) => p.kind === kind)
  return {
    entries: list.length,
    client: by('freelance').length,
    team: by('team').length,
    personal: by('personal').length,
    grouped: list.filter((p) => p.group).length,
    live: list.filter(liveLink).length,
    categories: categories
      .filter((c) => c.id !== 'all')
      .map((c) => ({ ...c, count: list.filter((p) => p.categories.includes(c.id)).length })),
  }
}

// The projects shown large on the home page, in this order. Everything else lives on /work.
export const featuredIds = ['tripkoz', 'vidyalay', 'pharmadesk', 'aarav-hospital']
export const featured = featuredIds.map(getProject).filter(Boolean)

// Up to `n` other projects that share a category with this one, client work first.
export function relatedProjects(project, n = 3) {
  const rank = { freelance: 2, personal: 1, team: 0 }
  return projects
    .filter((p) => p.id !== project.id && p.categories.some((c) => project.categories.includes(c)))
    .sort((a, b) => rank[b.kind] - rank[a.kind])
    .slice(0, n)
}
