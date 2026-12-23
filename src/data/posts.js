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
        p: 'The app is built with Electron and starts its own local Express API. The screen never talks to the database directly, and Admin and Cashier permissions are enforced on the server side, even though that API runs on the same PC. The database itself is on a server, one for each shop, so the current version needs an internet connection for billing.',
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
