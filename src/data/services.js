import { existingProducts } from './projects.js'

// The services offered. Prices are not published: every project is quoted after a free call.
// problem      the situation the client is in, in their words
// blurb        what gets built
// deliverables what they actually receive
// audience     who usually asks for this
export const services = [
  {
    id: 'web',
    title: 'Web apps & SaaS',
    problem: 'Your team runs on spreadsheets, WhatsApp groups and three tools that do not talk to each other.',
    deliverables: [
      'Admin dashboard and user portal',
      'Logins, roles and permissions',
      'Online payments and subscriptions',
      'Reports and exports',
      'Deployed in your own cloud account',
    ],
    audience: 'Schools, clinics, operators and founders launching a SaaS product',
    blurb: 'Dashboards, portals, booking systems, CRMs, multi-tenant SaaS with subscriptions and payments.',
    // Shown on the service's card on the home page.
    links: [
      { label: 'restaurant POS software', to: '/solutions/restaurant-pos-software' },
      { label: 'school management software', to: '/solutions/school-management-software' },
    ],
    stack: ['React', 'Next.js', 'NestJS', 'PostgreSQL', 'Razorpay / Stripe'],
    weeks: '4–8',
    examples: ['tripkoz', 'vidyalay', 'aarav-hospital'],
  },
  {
    id: 'mobile',
    title: 'Mobile apps',
    problem: 'Your customers, drivers or field staff need it in their pocket, not on a desktop.',
    deliverables: [
      'Native Android app in Kotlin; iOS planned per project',
      'Push notifications, maps and live location',
      'The API and admin panel behind it',
      'Play Store release under your account',
    ],
    audience: 'Businesses with customers, parents or staff on the move',
    blurb: 'Native Android apps with Kotlin & Compose, and the API behind them. iOS is planned with you, project by project.',
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase / FCM', 'Google Maps', 'Kotlin Multiplatform'],
    weeks: '6–10',
    examples: ['tripkoz', 'vidyalay'],
  },
  {
    id: 'desktop',
    title: 'Desktop software',
    problem: 'Billing at the counter is slow, and the ready-made software does not fit how you work.',
    deliverables: ['Windows app with a one-click installer', 'Billing, stock and reports', 'Data kept on the PC or on a server', 'Backups and automatic updates'],
    audience: 'Shops, pharmacies, clinics and offices',
    blurb: 'Windows apps for shops, clinics and offices: billing, stock, automation. The data stays on the PC or on a server, as the work needs.',
    stack: ['Electron', 'Java', 'SQLite / PostgreSQL', 'Auto-update'],
    weeks: '4–8',
    examples: ['pharmadesk', 'genzkrp'],
  },
  {
    id: 'website',
    title: 'Business websites',
    problem: 'Your catalogue lives in PDFs, the old site is slow, and Google cannot find you.',
    deliverables: [
      'Fast pages that search engines can read',
      'Product or service catalogue',
      '3D or animated showcases where they earn their place',
      'A way to edit the content yourself',
    ],
    audience: 'Companies that win customers through their website',
    blurb: 'Fast, good-looking sites that search engines can read: from a 5-page company site to 3D product showcases.',
    stack: ['Next.js', 'Three.js', 'GSAP', 'SEO', 'CMS'],
    weeks: '1–3',
    examples: ['allmarc'],
  },
  {
    id: 'backend',
    title: 'APIs & backend',
    problem: 'The app in front looks fine. The engine behind it is slow, fragile or missing.',
    deliverables: [
      'Documented APIs',
      'Authentication, roles and tenant isolation',
      'Background jobs and queues',
      'Real-time updates',
      'Integrations: payments, voice, chat, IoT devices',
    ],
    audience: 'Teams that need a backend built, or an existing one audited and rescued',
    blurb: 'The engine behind your app: APIs, auth, roles, queues, real-time, third-party integrations.',
    stack: ['Node.js', 'NestJS', 'Redis', 'BullMQ', 'Socket.io / MQTT'],
    weeks: '3–6',
    examples: ['besecure', 'kirana-desk', 'telep-eco'],
  },
  {
    id: 'ai',
    title: 'AI features & automation',
    problem: 'Your staff repeat the same clicks and copy-paste hundreds of times a day.',
    deliverables: [
      'Bulk automation of repetitive portal and data-entry work',
      'Chat and search over your own documents',
      'Document reading and extraction',
      'Scripts that connect the tools you already use',
    ],
    audience: 'Operations teams with repetitive, rule-based work',
    blurb: 'Chatbots on your own data, document reading, smart search, and scripts that kill repetitive work.',
    stack: ['OpenAI', 'Gemini', 'Claude', 'OCR', 'Python / Node'],
    weeks: '1–4',
    examples: ['genzkrp', 'kirana-desk', 'experiments'],
  },
]

export const aiHonesty = {
  does: [
    'Boilerplate: forms, CRUD screens, API wiring',
    'First drafts of tests and documentation',
    'Searching big codebases and explaining old code',
    'Turning a design into a first layout',
  ],
  doesnt: [
    'Decide your architecture or database design',
    'Handle security, payments or roles without review',
    'Ship code I have not read line by line',
    'Talk to you. You always get me.',
  ],
}

export const process = [
  {
    step: 'Free call',
    time: 'Day 0',
    text: '30 minutes on Google Meet or WhatsApp. You explain the idea in your own words, I ask the awkward questions.',
  },
  {
    step: 'Fixed quote',
    time: 'Within 48 hours',
    text: 'A written scope with screens, features and dates, agreed before any work starts.',
  },
  {
    step: 'Weekly demos',
    time: 'Every week',
    text: 'You get a live link from week one and see real progress, not slides. Change your mind early, when it is cheap.',
  },
  {
    step: 'Launch',
    time: 'Go-live',
    text: 'I deploy to your server, Play Store or customers’ PCs, and stay on call during the first days.',
  },
  {
    step: 'Handover',
    time: '+30 days free fixes',
    text: 'You own 100% of the code and every account. Optional monthly care plan after that.',
  },
]

export const payment = [
  { pct: 30, label: 'to start' },
  { pct: 40, label: 'at the halfway demo' },
  { pct: 30, label: 'on launch' },
]

export const faqs = [
  {
    q: 'How do I know you are not a scam?',
    a: 'Do not take my word for it. Check my LinkedIn and GitHub, get on a free video call, and ask to see a product I have shipped. Then start small: you never pay 100% upfront, and the code sits in your own GitHub from day one, so you can walk away at any milestone with everything you have paid for.',
  },
  {
    q: 'Who actually writes the code?',
    a: 'I do. There is no office, no sales team and no layers of managers. You get a developer who has led teams and built enterprise systems, writing and reviewing every line.',
  },
  {
    q: 'Does AI write my app?',
    a: 'AI writes the boring parts faster: forms, boilerplate, first drafts of tests. I design the system, write the important logic, and read every line before it ships. Think of it as a very fast junior that I supervise closely.',
  },
  {
    q: 'Who owns the code?',
    a: `You do, fully, for everything I build for you. Source code, servers, domain, Play Store and payment accounts are all in your name, and the intellectual property is assigned to you in writing when the final milestone is paid. I sign your NDA first if you ask. No lock-in, no licence fees to me. ${existingProducts}`,
  },
  {
    q: 'What if you get sick or disappear?',
    a: 'Code lives in your GitHub from day one, with a README that another developer can pick up. Weekly demos mean you always know exactly where things stand.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. I work in English and Hindi / Gujarati, overlap with UK and EU mornings and US evenings, and invoice in USD, EUR or INR. Payment from abroad is by international bank transfer (SWIFT), PayPal or Payoneer, and US clients get a signed W-8BEN form on request.',
  },
  {
    q: 'What happens after launch?',
    a: '30 days of free bug fixes. After that, an optional monthly care plan covers updates, backups, small changes and monitoring, or you can take it in-house.',
  },
  {
    q: 'Can you fix or finish an app someone else started?',
    a: 'Usually, yes. I start with a paid audit of a few days, tell you honestly what is worth keeping, then quote the rest.',
  },
]

export const toolbox = [
  { group: 'Web', items: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Redux Toolkit', 'TanStack Query', 'Vite', 'Three.js', 'GSAP', 'Angular'] },
  { group: 'Mobile', items: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Retrofit', 'Google Maps SDK', 'React Native', 'FCM'] },
  { group: 'Desktop', items: ['Electron', 'Java (Swing / FlatLaf)', 'SQLite', 'Auto-update', 'Installers'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Python', 'BullMQ', 'Socket.io', 'MQTT', 'Kafka', 'OpenAPI'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prisma', 'Drizzle', 'TypeORM', 'DynamoDB'] },
  { group: 'Cloud', items: ['AWS (S3, Lambda, SQS, SES)', 'Vercel', 'Render', 'Neon', 'Docker', 'NGINX'] },
  { group: 'Payments & comms', items: ['Razorpay', 'Stripe', 'Twilio', 'SAML / OAuth 2.0', 'Email & SMS'] },
  { group: 'AI in my workflow', items: ['Claude Code', 'Cursor', 'ChatGPT', 'Gemini', 'OpenAI API', 'RAG'] },
]
