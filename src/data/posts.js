// Articles for /blog.
//
// Editorial rule: an article is only published after the author has read it, checked every
// figure against real work and set `status: 'published'` with the real publication date.
// Drafts are never built, linked or listed in the sitemap, RSS feed or llms.txt
// (set SHOW_DRAFTS=1 to preview them in a local build).
//
// Body blocks: { h: 'Heading' } | { p: 'Text' } | { ul: [...] } | { ol: [...] }
//              | { table: { head: [...], rows: [[...], ...] } } | { code: '...', lang: 'js' }
//              | { note: 'Callout text' }
// Inline links in text: [label](/path) — only internal paths or https:// URLs are turned into links.

export const posts = [
  {
    slug: 'website-and-app-development-cost-ahmedabad',
    status: 'draft',
    title: 'How much do a website and an app cost in Ahmedabad? (2026)',
    description:
      'Real starting prices from one freelance developer in Ahmedabad for websites, web apps, mobile apps and desktop software, and what makes a quote go up.',
    published: null,
    updated: null,
    category: 'Pricing',
    tags: ['pricing', 'Ahmedabad', 'website cost', 'app cost'],
    services: ['/services/website-development', '/services/mobile-app-development', '/services/web-application-development'],
    projects: ['krishna-stone', 'tripkoz'],
    body: [
      {
        p: 'Short answer: with me, a small business website starts at ₹15,000, an API or backend at ₹40,000, Windows desktop software at ₹50,000, a web application at ₹60,000 and a mobile app at ₹80,000. Those are starting prices for a small first version. Here is what moves the number, so you can read any quote, mine or anyone else’s, with confidence.',
      },
      { h: 'Starting prices by type of project' },
      {
        table: {
          head: ['Project', 'Starts at', 'Typical first version'],
          rows: [
            ['Business website', '₹15,000', '1–3 weeks'],
            ['AI feature or automation', '₹25,000', '1–4 weeks'],
            ['API / backend', '₹40,000', '3–6 weeks'],
            ['Desktop software (Windows)', '₹50,000', '4–8 weeks'],
            ['Web app or SaaS', '₹60,000', '4–8 weeks'],
            ['Mobile app with its API', '₹80,000', '6–10 weeks'],
          ],
        },
      },
      { h: 'What makes the price go up' },
      {
        ul: [
          'Number of screens. Small is 3–5 screens, medium 6–15, large 15 or more.',
          'Logins with different roles (admin, staff, customer), because every screen must respect them.',
          'Online payments, which need careful handling of failed and repeated payments.',
          'Live features such as tracking or chat.',
          'Both Android and iOS instead of one platform.',
          'Content and integrations you do not have yet.',
        ],
      },
      { h: 'Why freelancer and agency quotes differ so much' },
      {
        p: 'An agency quote carries office rent, sales commissions, project and account managers and a margin. A freelancer’s does not. That is not a reason to pick the cheapest quote; it is a reason to ask every bidder what exactly you pay for. The breakdown on my [services page](/services#pricing) shows the comparison line by line.',
      },
      { h: 'How to compare quotes' },
      {
        ol: [
          'Ask for a written scope listing screens and features, not a single number.',
          'Ask who owns the code and the accounts. It should be you.',
          'Ask how payment is split. Never pay 100% upfront.',
          'Ask to see a live product the developer built.',
        ],
      },
      {
        note: 'Try the [project cost estimator](/pricing#estimate) for a rough number in a minute, then book a free call for a fixed quote.',
      },
    ],
  },
  {
    slug: 'pharmacy-billing-software-development-guide',
    status: 'draft',
    title: 'Building pharmacy billing software: lessons from PharmaDesk',
    description:
      'What Indian medical-store billing software must get right (GST, batches, FEFO, expiry, Schedule H) and how PharmaDesk keeps its rules in one place.',
    published: null,
    updated: null,
    category: 'Case notes',
    tags: ['pharmacy software', 'GST billing', 'desktop software', 'Electron'],
    services: ['/solutions/pharmacy-management-software', '/services/desktop-software-development'],
    projects: ['pharmadesk'],
    body: [
      {
        p: 'Pharmacy software looks like ordinary billing until you meet batches and expiry dates. These are the decisions that mattered most while building [PharmaDesk](/work/pharmadesk), desktop billing and stock software for Indian medical stores.',
      },
      { h: '1. Stock is per batch, not per product' },
      {
        p: 'The same medicine arrives in batches with different expiry dates and sometimes different prices. PharmaDesk stores stock per batch and allocates sales FEFO: first expiry, first out. The cashier types the product; the software picks the batch.',
      },
      { h: '2. Put the rules in one place' },
      {
        p: 'GST maths and FEFO allocation live in one shared package used by both the screen and the local API, so the number on the screen and the number in the database can never disagree.',
      },
      { h: '3. The screen never touches the database' },
      {
        p: 'The app is built with Electron and starts its own local Express API. The screen never talks to the database directly, and Admin and Cashier permissions are enforced on the server side, even though the server runs on the same PC.',
      },
      { h: '4. Registers are part of the product' },
      {
        ul: [
          'Schedule H / H1 register for regulated medicines',
          'Expiry alerts before stock goes bad',
          'Daily, GST and stock reports',
          'One-click backup and restore',
        ],
      },
      {
        note: 'Need something like this for your store? See [pharmacy management software](/solutions/pharmacy-management-software).',
      },
    ],
  },
  {
    slug: 'freelancer-vs-agency-for-software',
    status: 'draft',
    title: 'Freelancer or agency for your software project?',
    description:
      'An honest comparison of hiring a freelance developer or a software agency: cost, speed, risk and how to protect yourself either way.',
    published: null,
    updated: null,
    category: 'Hiring',
    tags: ['hiring', 'freelancer', 'agency'],
    services: ['/hire/freelance-developer-ahmedabad', '/hire/remote-developer-india'],
    projects: [],
    body: [
      {
        p: 'Short answer: for a focused product that one experienced person can build in weeks, a freelancer is usually faster and cheaper. For work that needs several people full time for months, an agency or a small team is safer. Most of the risk in either choice can be managed with the same four protections.',
      },
      { h: 'Where a freelancer is the better choice' },
      {
        ul: [
          'A first version (MVP) of a product',
          'Internal tools: billing, scheduling, dashboards',
          'A website or a mobile app with a clear scope',
          'Rescuing or finishing an existing codebase',
        ],
      },
      { h: 'Where an agency is the better choice' },
      {
        ul: [
          'Several apps built in parallel on a hard deadline',
          'Round-the-clock support with guaranteed response times',
          'Procurement rules that require a registered company',
        ],
      },
      { h: 'Four protections that work with either' },
      {
        ol: [
          'Code in your own GitHub from day one.',
          'Every account (server, domain, store, payment gateway) in your name.',
          'Milestone payments, never 100% upfront.',
          'A live link to working software every week.',
        ],
      },
    ],
  },
]

// Only published articles exist on the site unless drafts are explicitly requested at build time.
// `process.env.SHOW_DRAFTS` is replaced at build time in the browser bundle (vite.config.js) and
// read directly by Node scripts, so the server render and the browser always agree.
const showDrafts = (() => {
  try {
    return process.env.SHOW_DRAFTS === '1'
  } catch {
    return false
  }
})()
export const publishedPosts = () =>
  posts
    .filter((p) => p.status === 'published' || showDrafts)
    .sort((a, b) => String(b.published || '').localeCompare(String(a.published || '')))
export const getPost = (slug) => publishedPosts().find((p) => p.slug === slug)

// Words per minute for the reading-time estimate.
const WPM = 220
const blockText = (b) => [b.h, b.p, b.note, b.code, ...(b.ul || []), ...(b.ol || []), ...(b.table ? [...b.table.head, ...b.table.rows.flat()] : [])].filter(Boolean).join(' ')
export const readingMinutes = (post) => Math.max(1, Math.round(post.body.map(blockText).join(' ').split(/\s+/).length / WPM))
export const headingId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
