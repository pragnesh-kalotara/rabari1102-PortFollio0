// Crawls every URL in the sitemap of a running site and reports what a search engine would see:
// final status, redirects, canonical, title, H1, robots meta, X-Robots-Tag and indexability. It also
// follows every internal link on those pages (with #fragments), so broken links, missing anchors,
// redirect chains and soft 404s show up. Read-only; a few requests at a time.
//
//   npm run preview                                 (in another terminal: serves dist/ on 4173)
//   npm run check:crawl                             crawls http://127.0.0.1:4173
//   npm run check:crawl -- https://www.thepragnesh.in   crawls production (after a deploy)
//   add  --report docs/seo/crawl.csv                writes the per-URL table as CSV
//
// Exit code 1 if any sitemap URL is not a 200, indexable page whose canonical is itself, or if any
// internal link or #fragment is broken.
import { writeFileSync } from 'node:fs'
import { SITE } from '../src/seo/routes.js'

const args = process.argv.slice(2)
const base = (args.find((a) => /^https?:\/\//.test(a)) || 'http://127.0.0.1:4173').replace(/\/$/, '')
const reportAt = args.includes('--report') ? args[args.indexOf('--report') + 1] : null
const toBase = (u) => (u.startsWith(SITE) ? base + u.slice(SITE.length) : u)

const text = (html, re) => (html.match(re)?.[1] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")

async function get(url) {
  const chain = []
  let current = url
  for (let hop = 0; hop < 6; hop++) {
    const res = await fetch(current, { redirect: 'manual', headers: { 'User-Agent': 'portfolio-crawl-check/1.0' } })
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      chain.push(`${res.status} ${current}`)
      current = new URL(res.headers.get('location'), current).href
      continue
    }
    const body = (res.headers.get('content-type') || '').includes('text/html') ? await res.text() : ''
    return { status: res.status, url: current, chain, body, xRobots: res.headers.get('x-robots-tag') || '' }
  }
  return { status: 0, url: current, chain, body: '', xRobots: '', loop: true }
}

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text())
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const rows = []
const problems = []
const pages = new Map()

const queue = [...locs]
await Promise.all(
  Array.from({ length: 5 }, async () => {
    while (queue.length) {
      const loc = queue.shift()
      const r = await get(toBase(loc))
      const head = r.body.slice(0, r.body.indexOf('</head>'))
      const canonical = head.match(/<link rel="canonical" href="([^"]*)"/)?.[1] || ''
      const robots = head.match(/<meta name="robots" content="([^"]*)"/)?.[1] || ''
      const title = text(head, /<title>([\s\S]*?)<\/title>/)
      const h1 = text(r.body, /<h1[^>]*>([\s\S]*?)<\/h1>/)
      const indexable = r.status === 200 && !/noindex/i.test(robots) && !/noindex/i.test(r.xRobots) && canonical === loc
      rows.push({ url: loc, status: r.status, redirects: r.chain.length, canonical, title, h1, robots, xRobots: r.xRobots, indexable })
      pages.set(loc, r.body)
      if (r.status !== 200) problems.push(`${loc}: HTTP ${r.status}${r.chain.length ? ` after ${r.chain.join(' → ')}` : ''}`)
      else if (r.chain.length) problems.push(`${loc}: redirects (${r.chain.join(' → ')})`)
      if (canonical !== loc) problems.push(`${loc}: canonical is "${canonical}"`)
      if (/noindex/i.test(robots) || /noindex/i.test(r.xRobots)) problems.push(`${loc}: noindex`)
      if (!title) problems.push(`${loc}: no title`)
      if (!h1) problems.push(`${loc}: no H1`)
    }
  }),
)

// Internal links and #fragments found on the crawled pages.
const ids = new Map([...pages].map(([u, html]) => [u, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]))]))
const checked = new Map()
const CLIENT_IDS = new Set(['estimate', 'contact', 'questions', 'verify']) // rendered in the browser only
for (const [from, html] of pages) {
  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = decode(m[1])
    if (!href.startsWith('/') || href.startsWith('//')) continue
    const [path, frag] = href.split('#')
    const target = `${SITE}${path === '/' ? '/' : path.replace(/\/$/, '')}`
    if (!checked.has(target)) checked.set(target, pages.has(target) ? 200 : (await get(toBase(target))).status)
    if (checked.get(target) !== 200) problems.push(`${from}: link to ${href} answers ${checked.get(target)}`)
    else if (frag && ids.has(target) && !ids.get(target).has(frag) && !CLIENT_IDS.has(frag)) problems.push(`${from}: link to ${href} but no id="${frag}" there`)
  }
}

// A made-up URL must answer 404, not a "soft 404" 200.
const soft = await get(`${base}/this-page-does-not-exist-${Date.now()}`)
if (soft.status !== 404) problems.push(`unknown URL answers ${soft.status}, expected 404`)
// Case and trailing-slash variants must not serve a second copy.
// (Vercel answers 404 for /WORK; a case-insensitive local disk serves the page, whose canonical
// still names /work, which is equally safe.)
const variant = await get(`${base}/WORK`)
const variantCanonical = variant.body.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
if (variant.status === 200 && variantCanonical !== `${SITE}/work`) problems.push(`/WORK serves a copy of /work with canonical ${variantCanonical}`)
const query = await get(`${base}/work?utm_source=test`)
const queryCanonical = query.body.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
if (query.status === 200 && queryCanonical !== `${SITE}/work`) problems.push(`/work?utm_source=… has canonical ${queryCanonical}`)

rows.sort((a, b) => locs.indexOf(a.url) - locs.indexOf(b.url))
console.log(`Crawled ${rows.length} sitemap URLs at ${base}; ${checked.size} internal link targets checked; unknown URL → ${soft.status}; /WORK → ${variant.status}.`)
console.log(`Indexable: ${rows.filter((r) => r.indexable).length}/${rows.length}.`)
if (reportAt) {
  const csv = (v) => `"${String(v).replace(/"/g, '""')}"`
  writeFileSync(
    reportAt,
    ['url,status,redirects,canonical,title,h1,robots,x_robots_tag,indexable', ...rows.map((r) => [r.url, r.status, r.redirects, r.canonical, r.title, r.h1, r.robots, r.xRobots, r.indexable].map(csv).join(','))].join('\n') + '\n',
  )
  console.log(`Report written to ${reportAt}`)
}
if (problems.length) {
  for (const p of [...new Set(problems)]) console.error(`  error ${p}`)
  process.exit(1)
}
console.log('Crawl check passed.')
