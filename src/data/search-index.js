// What the quick search (Ctrl / ⌘ K) can find: every page of the site once, and the direct ways to
// reach me. The matching itself is in src/lib/search.js.
//
// Projects bring their own words (title, topic, sector, stack) from projects.js. What people call the
// other pages is written here: roles, places, trades, tasks and tools. List only words that the page
// itself deals with. That includes names it says I do not work with (WordPress, Shopify, Flutter): the
// page is then the honest answer. tests/unit/search.test.mjs fails when a page or one of its tools is
// missing.
//
// This file is downloaded with the search, on its first use, so it reads the small page list and not
// the full page texts (landing.js).
import { landingLinks, landingPath } from './landing-links.js'
import { toolbelt, universeTools } from './cinema.js'
import { categories, kindOf, platformLabels, projects } from './projects.js'
import { profile } from './site.js'
import { technologyNames } from './technologies.js'

const list = (text) => text.split(',').map((s) => s.trim())

const pages = [
  { to: '/', label: 'Home', called: list('Start page, Pragnesh Kalotara') },
  {
    to: '/work',
    label: 'Work',
    hint: `${projects.length} portfolio entries`,
    called: list('Portfolio, projects, case studies, case study, examples, past work, clients, proof'),
  },
  { to: '/services', label: 'Services', hint: 'What I build', called: list('What I do, what do you do, all services, process, how it works') },
  {
    to: '/technologies',
    label: 'Technologies',
    hint: 'Every tool, and the projects it was used in',
    called: list('Technology, tech stack, stack, skills, toolbox, tools and frameworks, programming languages'),
    mentions: technologyNames,
  },
  { to: '/solutions', label: 'Industries', hint: 'Software by industry', called: list('Solutions, sectors, industry solutions') },
  {
    to: '/faq',
    label: 'FAQ',
    hint: 'Price, payment, ownership, support',
    called: list(
      'Questions, answers, price, pricing, cost, how much does it cost, rates, budget, payment, milestones, advance, timeline, how long does it take, who owns the code, source code ownership, NDA, contract, maintenance, support, after launch, retainer, scam, trust, vet a developer, DevOps, CI/CD, cloud setup, Kubernetes, fractional CTO',
    ),
  },
  {
    to: '/about',
    label: 'About',
    hint: 'Experience and how I work',
    called: list('Experience, background, who is Pragnesh, who are you, team lead, career, job history'),
  },
  {
    to: '/contact',
    label: 'Contact',
    hint: 'Send a brief',
    called: list(
      'Contact form, brief, send a brief, enquiry, inquiry, quote, get a quote, quotation for my project, estimate, free call, book a call, consultation, meeting, start a project, discuss a project, get in touch',
    ),
  },
  {
    to: '/#universe',
    label: 'Tools',
    hint: 'The whole toolbox, on the home page',
    called: list('Toolbox, tools'),
    mentions: [...universeTools.map((t) => t.name), ...toolbelt],
  },
  { to: '/privacy', label: 'Privacy', hint: 'What this website collects', called: list('Privacy policy, data protection, cookies, analytics, delete my data') },
]

// By address. `called`: what people type for it. `tools`: what it is made with, and names that would
// otherwise pull a search their way ("React" is not a question about phone apps).
const words = {
  '/hire/freelance-developer-ahmedabad': {
    called:
      'Freelancer, freelance, hire me, hire a developer, hire a freelancer, local developer, developer near me, programmer, coder, software engineer, software developer Ahmedabad, web developer Ahmedabad, app developer Ahmedabad, full-stack developer, MERN stack developer, Ahmedabad, Amdavad, Ahemdabad, Ahmadabad, અમદાવાદ, अहमदाबाद, Gandhinagar, Gujarat, Surat, Vadodara, Rajkot, availability, available, Gujarati speaking developer, Hindi speaking developer',
    tools: 'React, Next.js, Node.js, NestJS, Kotlin, Electron, PostgreSQL',
  },
  '/hire/remote-developer-india': {
    called:
      'Freelancer, freelance, hire me, hire a developer, hire a remote developer, hire a developer in India, remote work, offshore developer, offshore, outsource, outsourcing, software engineer, full-stack developer, contract developer, India, UK, United Kingdom, London, USA, United States, Canada, Europe, Germany, Australia, Middle East, Dubai, time zone, Upwork alternative, Toptal alternative, Fiverr alternative, GDPR, HIPAA, DPDP, SOC 2, compliance',
    tools: 'React, Next.js, NestJS, TypeScript, PostgreSQL, AWS, Docker',
  },
  '/services/website-development': {
    called:
      'Web developer, freelance web developer, website developer, website design, business website, company website, small business website, catalogue website, catalog, product catalogue, hotel website, landing page, redesign, website redesign, SEO, Google ranking, WordPress, Wix',
    tools: 'HTML, CSS, JavaScript, JS, Next.js, React, Three.js, GSAP, Vercel',
  },
  '/services/3d-website-development': {
    called: '3D, 3D website developer, Three.js, Three.js developer, WebGL, 3D product viewer, 3D model, interactive website, scroll animation, 3D walkthrough',
    tools: 'Three.js, GSAP, Lenis, Node.js, Vercel',
  },
  '/services/frontend-development': {
    called: 'Frontend developer, front end, React, React developer, Next.js, Next.js developer, user interface, UI, UI developer, admin dashboard, TypeScript, Tailwind CSS',
    tools: 'React, Next.js, TypeScript, Tailwind CSS, TanStack Query, Three.js, GSAP',
  },
  '/services/web-application-development': {
    called: 'Web app, web application, web app developer, dashboard, admin panel, portal, customer portal, internal tool, CRM, full-stack developer',
    tools: 'React, Next.js, NestJS, Express, PostgreSQL, Prisma, Redis',
  },
  '/services/saas-development': {
    called: 'SaaS, SaaS developer, MVP, MVP development, startup, multi-tenant, subscriptions, subscription product, technical cofounder',
    tools: 'Next.js, NestJS, TypeScript, PostgreSQL, Prisma, Razorpay, Stripe, Docker',
  },
  '/services/mobile-app-development': {
    called: 'Mobile app, mobile app developer, app developer, phone app, iOS, iPhone app, iOS app, Play Store, PWA, progressive web app, push notifications, driver app, field staff app, Flutter, cross-platform app',
    tools: 'React Native, Kotlin, Jetpack Compose, Hilt, Retrofit, Google Maps SDK, Firebase, FCM, Kotlin Multiplatform',
  },
  '/services/android-app-development': {
    called: 'Android, Android app, Android developer, Kotlin, Kotlin developer, Jetpack Compose, native app, Play Store, maps app, Flutter',
    tools: 'React Native, Kotlin, Jetpack Compose, Hilt, Retrofit, Google Maps SDK, Firebase Cloud Messaging, Maestro',
  },
  '/services/desktop-software-development': {
    called:
      'Desktop app, desktop application, Windows, Windows software, Windows app, PC software, Electron, Electron developer, offline software, works offline, billing software, back office, counter software, installer',
    tools: 'Electron, React, Java, SQLite, PostgreSQL, auto-update',
  },
  '/services/custom-software-development': {
    called: 'Custom software, software developer, software development, software development company, software company, business software, small business software, ERP, CRM, accounting, Tally, internal software, bespoke software',
    tools: 'React, Node.js, NestJS, Electron, Kotlin, PostgreSQL',
  },
  '/services/api-development': {
    called:
      'API, API development, REST API, backend, backend developer, back end, Node.js, Node.js developer, NestJS, NestJS developer, Express, integration, integrations, API integration, payment gateway integration, Razorpay integration, WhatsApp API, webhooks, voice calls, background jobs, database, access control, microservices, backend audit, rescue a project, Stripe, PayPal, UPI, PhonePe, Paytm, Cashfree, Zoho, Salesforce',
    tools: 'Node.js, NestJS, Express, TypeScript, PostgreSQL, Redis, BullMQ, Socket.io, MQTT',
  },
  '/services/ai-development': {
    called:
      'AI, artificial intelligence, AI developer, automation, business automation, workflow automation, RPA, bot, chatbot, AI agent, RAG, OpenAI, ChatGPT, GPT, Claude, OCR, document extraction, PDF extraction, data entry, Excel automation, n8n',
    tools: 'OpenAI API, Claude SDK, Gemini, Twilio, Python, Node.js, Java',
  },
  '/services/ecommerce-website-development': {
    called: 'E-commerce, e-commerce developer, online store, online shop, shop, store, shopping cart, checkout, order tracking, cash on delivery, COD, payment gateway, UPI, PhonePe, Paytm, PayPal, Cashfree, sell online, D2C, Shopify, WooCommerce, Magento',
    tools: 'Next.js, TypeScript, Tailwind CSS, Prisma, SQLite, PostgreSQL, Razorpay, Vercel',
  },
  '/services/appointment-booking-system-development': {
    called:
      'Appointment, appointment booking, appointment system, booking, online booking, clinic, clinic booking, doctor, doctor appointment, salon, salon booking, consultant, coach, co-working space, slots, calendar, schedule, holidays, booking reminders, SMS, Vedhasaya',
    tools: 'React, Node.js, Express, MongoDB, PostgreSQL, Vercel',
  },
  '/services/multilingual-website-development': {
    called: 'Multilingual, multi-language, bilingual, bilingual website, Gujarati website, Hindi website, translation, languages, Gujarati, Hindi, temple website, trust website, NGO website',
    tools: 'React, Vite, Next.js, Node.js, Express, MongoDB, Cloudinary',
  },
  '/solutions/hospital-management-software': {
    called: 'Hospital, hospital management system, HMS, healthcare, clinic software, clinic management, doctor software, OPD, prescriptions, patient records, beds, vaccination, DPDP',
    tools: 'React, Node.js, Express, NestJS, PostgreSQL',
  },
  '/solutions/pharmacy-management-software': {
    called:
      'Pharmacy, pharmacy billing, billing, GST billing, medical store, medical store software, chemist, medicine, expiry, expiry alerts, batch, stock, inventory, Schedule H, PharmaDesk',
    tools: 'Electron, React, TypeScript, Express, Drizzle ORM, PostgreSQL',
  },
  '/solutions/school-management-software': {
    called: 'School, school ERP, school management system, education, fees, attendance, exams, report cards, timetable, admissions, students, teachers, parents',
    tools: 'React, Express, TypeScript, Prisma, PostgreSQL, Kotlin',
  },
  '/solutions/school-bus-tracking-software': {
    called:
      'School bus, school bus tracking, bus tracking, GPS, GPS tracking, fleet, fleet management, fleet tracking, vehicle tracking, transport, transport software, driver app, parent app, live location, live map, route planning, TripKoz',
    tools: 'Kotlin, Jetpack Compose, Google Maps SDK, NestJS, Socket.io, Redis, PostgreSQL, Next.js',
  },
  '/solutions/restaurant-pos-software': {
    called: 'Restaurant, POS, point of sale, KOT, kitchen display, kitchen orders, QR ordering, QR menu, table ordering, café, cloud kitchen, restaurant billing, thermal printer',
    tools: 'React, Vite, Node.js, Express, PostgreSQL, ESC/POS printing',
  },
  '/solutions/real-estate-website-development': {
    called: 'Real estate, property, property website, builder, builder website, property developer, flats, apartments, 3D walkthrough, RERA, residential project',
    tools: 'Three.js, JavaScript, HTML, CSS, GSAP, static hosting',
  },
}

// Other names for a project, and what it does that its own title and topic do not say.
const alsoCalled = {
  tripkoz: 'School bus, GPS, GPS tracking, live location, fleet, bus tracking, transport, driver app, parent app',
  vidyalay: 'School, school ERP, fees, attendance, exams, parent app, Gujarati',
  pharmadesk: 'Pharmacy, billing, GST billing, medical store, chemist, expiry, stock, inventory',
  'kirana-desk': 'Kirana, grocery, grocery store, supermarket, WhatsApp automation, WhatsApp bot, chatbot, WhatsApp orders, inventory, khata',
  'aarav-hospital': 'Hospital, OPD, doctor, clinic software, prescriptions, vaccination',
  genzkrp: 'Bank, Excel, RPA, bulk upload, Kisan Credit Card, KCC',
  allmarc: '3D, 3D product viewer, engineering company, manufacturing website',
  bazaartop: 'Marketplace, sellers, advertising',
  'president-hotel': 'Hotel, resort, Surendranagar, Gujarat',
  'krishna-stone': 'Stone, catalogue, catalogue website, building materials, Gujarat',
  'aapnu-kathiyawad': 'Restaurant, POS, KOT, QR ordering, kitchen display',
  velocity: 'Marketplace, sponsors, athletes, creators',
  'aurra-green': 'Real estate, 3D walkthrough, flats, property, Vasna, Vasna Ahmedabad',
  'vadwala-dham': 'Temple, mandir, Gujarati, bilingual, trust',
  rect: 'Raika Education Charitable Trust, education trust, NGO',
  'utkal-samaj': 'Community, members, blood donors, Odia community',
  'ganga-dairy': 'Dairy, ghee, online store, e-commerce, food',
  vedhasaya: 'Clinic, appointment, appointment booking, booking, doctor, pain clinic, spine, Ahmedabad clinic',
  'business-websites': 'Jeweller, salon, wedding invitation, hospital website, Surendranagar, Talala, Ahmedabad salon',
  experiments: 'DataPilot, TelemetryOS, VoxDesk, open source, AI, IoT, OCR, call centre',
  besecure: 'Security, access control, multi-tenant, B2B',
  'hms-enterprise': 'Hospital, HMS, healthcare',
  'telep-eco': 'IoT, telemetry, sensors, devices, real-time',
  'telep-ai': 'Video analytics, cameras, CCTV, computer vision',
  helpdesk: 'Tickets, IT support, support desk',
  'bap-tool': 'Quotation, quotes, estimates',
}

const direct = [
  { href: `https://wa.me/${profile.whatsapp}`, label: 'Message on WhatsApp', hint: 'Opens WhatsApp', icon: 'whatsapp', called: list('WhatsApp, chat, message, text me') },
  { href: `mailto:${profile.email}`, label: 'Send an email', hint: profile.email, icon: 'mail', called: list('Email, e-mail, mail, Gmail') },
  { href: profile.phoneHref, label: 'Call me', hint: profile.phone, icon: 'phone', called: list('Call, phone, phone number, mobile number, telephone') },
  { href: profile.github, label: 'GitHub profile', hint: 'Public code', icon: 'out', called: list('GitHub, open source, repositories, source code') },
  { href: profile.linkedin, label: 'LinkedIn profile', hint: 'Experience', icon: 'out', called: list('LinkedIn') },
]

const HEADS = { services: 'Services', solutions: 'Industries', hire: 'Hiring' }
const title = Object.fromEntries(projects.map((p) => [p.id, p.title]))

const landings = ['hire', 'services', 'solutions'].flatMap((section) =>
  landingLinks
    .filter((l) => l.section === section)
    .map((l) => {
      const { called = '', tools = '' } = words[landingPath(l)] || {}
      return {
        to: landingPath(l),
        group: HEADS[section],
        label: l.crumb,
        hint: l.label,
        icon: 'service',
        called: [l.label.split(' · ')[1], ...list(called)],
        also: [...list(tools), ...l.projects.map((id) => title[id])],
      }
    }),
)

const caseStudies = projects.map((p) => ({
  to: `/work/${p.id}`,
  group: 'Projects',
  label: p.title,
  hint: p.tagline,
  icon: 'project',
  called: [p.id, p.topic, p.tagline, ...p.sector.split(' · '), ...list(alsoCalled[p.id] || '')],
  also: [
    ...Object.values(p.stack).flat(),
    ...p.categories.map((id) => categories.find((c) => c.id === id).label),
    platformLabels[p.platform],
    kindOf(p).label,
  ],
}))

// Every entry has an address: `to` is a page of this site, `href` leaves it. Equal matches keep this
// order.
export const searchIndex = [
  ...pages.map((p) => ({ icon: 'page', ...p, group: 'Pages' })),
  ...landings,
  ...caseStudies,
  ...direct.map((d) => ({ ...d, group: 'Contact and profiles' })),
]

// Offered when nothing matches: the brief first, so that Enter never leaves the site unasked.
export const askMe = [
  { to: '/contact#brief', group: 'Ask me directly', label: 'Send a brief', hint: 'The form on the contact page', icon: 'page' },
  ...direct.slice(0, 3).map((d) => ({ ...d, group: 'Ask me directly' })),
]
