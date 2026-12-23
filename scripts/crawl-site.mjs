// Crawls every page of a running site and reports what a search engine would see: final status,
// redirects, canonical and og:url, title and description (both unique), the one H1, robots meta,
// X-Robots-Tag, structured data that parses, and text that is there before any JavaScript. It follows
// every internal link (with #fragments) and fetches every file the pages, their styles and their share
// cards name, so broken links, missing pictures, redirect chains and soft 404s show up. The list of
// pages comes from the source (src/seo/routes.js), and the sitemap has to agree with it, dates
// included. Read-only; a few requests at a time.
//
//   npm run preview                                 (in another terminal: serves dist/ on 4173)
//   npm run check:crawl                             crawls http://127.0.0.1:4173
//   npm run check:crawl -- https://www.thepragnesh.in   crawls production (after a deploy)
//   add  --report docs/seo/crawl.csv                writes the per-URL table as CSV
//
// Exit code 1 if anything above is wrong.
import { writeFileSync } from 'node:fs'
import { SITE, abs, allPaths, metaFor } from '../src/seo/routes.js'

const args = process.argv.slice(2)
const base = (args.find((a) => /^https?:\/\//.test(a)) || 'http://127.0.0.1:4173').replace(/\/$/, '')
const reportAt = args.includes('--report') ? args[args.indexOf('--report') + 1] : null
const toBase = (u) => (u.startsWith(SITE) ? base + u.slice(SITE.length) : u)

const text = (html, re) =>
  (html.match(re)?.[1] || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")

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
const dates = new Map([...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]))
const locs = allPaths().map(abs)
const rows = []
const problems = []
const pages = new Map()
for (const [i, path] of allPaths().entries()) {
  const listed = dates.get(locs[i])
  if (listed !== metaFor(path).updated) problems.push(`sitemap.xml: ${locs[i]} is dated ${listed || 'nowhere'}, the source says ${metaFor(path).updated}`)
}
for (const u of dates.keys()) if (!locs.includes(u)) problems.push(`sitemap.xml: lists ${u}, which the source does not have`)

const seen = { title: new Map(), description: new Map() }
const unique = (what, value, loc) => {
  if (!value) problems.push(`${loc}: no ${what}`)
  else if (seen[what].has(value)) problems.push(`${loc}: same ${what} as ${seen[what].get(value)}`)
  else seen[what].set(value, loc)
}
// Every file a page needs, with the page that asks for it first.
const files = new Map()
const need = (url, from) => {
  const u = decode(url.trim())
  if (!u || /^(data:|#|%23|mailto:|tel:)/.test(u)) return
  const full = new URL(u, SITE).href
  if (full.startsWith(`${SITE}/`) && !files.has(full)) files.set(full, from)
}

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
      // Its name for a screen reader: the label if the letters are split up for an animation.
      const headings = r.body.match(/<h1\b[\s\S]*?<\/h1>/g) || []
      const h1 = decode(headings[0]?.match(/^<h1\b[^>]*\baria-label="([^"]*)"/)?.[1] || text(headings[0] || '', /<h1[^>]*>([\s\S]*?)<\/h1>/))
      const main = (r.body.match(/<main[\s\S]*<\/main>/)?.[0] || '').replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
      const words = main.split(/\s+/).filter(Boolean).length
      const meta = (name) => head.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1]
      const indexable = r.status === 200 && !/noindex/i.test(robots) && !/noindex/i.test(r.xRobots) && canonical === loc
      rows.push({ url: loc, status: r.status, redirects: r.chain.length, canonical, title, h1, words, robots, xRobots: r.xRobots, indexable })
      pages.set(loc, r.body)
      if (r.status !== 200) problems.push(`${loc}: HTTP ${r.status}${r.chain.length ? ` after ${r.chain.join(' → ')}` : ''}`)
      else if (r.chain.length) problems.push(`${loc}: redirects (${r.chain.join(' → ')})`)
      if (canonical !== loc) problems.push(`${loc}: canonical is "${canonical}"`)
      if (/noindex/i.test(robots) || /noindex/i.test(r.xRobots)) problems.push(`${loc}: noindex`)
      if (meta('og:url') !== loc) problems.push(`${loc}: og:url is "${meta('og:url')}"`)
      unique('title', title, loc)
      unique('description', meta('description'), loc)
      if (headings.length !== 1 || h1.length < 3) problems.push(`${loc}: ${headings.length} H1, "${h1}"`)
      if (words < 150) problems.push(`${loc}: only ${words} words before JavaScript`)
      const data = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      if (!data.length) problems.push(`${loc}: no structured data`)
      for (const [, json] of data) {
        try {
          JSON.parse(json)
        } catch (e) {
          problems.push(`${loc}: structured data does not parse (${e.message})`)
        }
      }
      for (const tag of r.body.matchAll(/<(?:img|source|script|link|video)\b[^>]*>/g)) {
        if (/\brel="(canonical|alternate)"/.test(tag[0])) continue
        for (const [, value] of tag[0].matchAll(/\s(?:src|href|poster)="([^"]+)"/g)) need(value, loc)
        for (const [, set] of tag[0].matchAll(/\s(?:imagesrcset|srcset)="([^"]+)"/gi)) set.split(',').forEach((s) => need(s.trim().split(/\s+/)[0], loc))
      }
      for (const [, , url] of r.body.matchAll(/url\((&quot;|&#x27;|["']?)([^)"'&]+)\1\)/g)) need(url, loc)
      for (const name of ['og:image', 'twitter:image']) need(meta(name) || '/no-share-picture', loc)
    }
  }),
)

// Internal links and #fragments found on the crawled pages.
const ids = new Map([...pages].map(([u, html]) => [u, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]))]))
const checked = new Map()
for (const [from, html] of pages) {
  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = decode(m[1])
    if (!href.startsWith('/') || href.startsWith('//')) continue
    const [path, frag] = href.split('#')
    const target = `${SITE}${path === '/' ? '/' : path.replace(/\/$/, '')}`
    if (!checked.has(target)) checked.set(target, pages.has(target) ? 200 : (await get(toBase(target))).status)
    if (checked.get(target) !== 200) problems.push(`${from}: link to ${href} answers ${checked.get(target)}`)
    else if (frag && ids.has(target) && !ids.get(target).has(frag)) problems.push(`${from}: link to ${href} but no id="${frag}" there`)
  }
}

// Every file those pages name, and what the styles name in turn, arrives as what it is.
const KIND = {
  js: 'javascript',
  css: 'text/css',
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  svg: 'image/svg',
  ico: 'image/',
  woff2: 'font',
  webmanifest: 'json',
}
for (const extra of ['/llms.txt', '/llms-full.txt', '/robots.txt', '/site.webmanifest', '/favicon.ico']) need(extra, 'the site')
const todo = [...files]
await Promise.all(
  Array.from({ length: 5 }, async () => {
    while (todo.length) {
      const [url, from] = todo.shift()
      const res = await fetch(toBase(url), { redirect: 'manual' })
      const body = Buffer.from(await res.arrayBuffer())
      const type = res.headers.get('content-type') || ''
      const kind = KIND[new URL(url).pathname.split('.').pop()] || ''
      if (res.status !== 200 || !body.length || !type.includes(kind)) problems.push(`${from}: ${url} answers ${res.status}, ${body.length} bytes, ${type}`)
      if (type.includes('text/css'))
        for (const [, u] of body.toString().matchAll(/url\(["']?([^)"']+)["']?\)/g)) {
          const before = files.size
          need(/^(data:|%23|#)/.test(u) ? u : new URL(u, url).href, url)
          if (files.size > before) todo.push([...files].at(-1))
        }
      // The text files for AI tools link only to pages that exist.
      if (/llms(-full)?\.txt$/.test(url))
        for (const [link] of body.toString().matchAll(/https?:\/\/[^\s)\]>"]+/g))
          if (link.startsWith(SITE) && !pages.has(link.split('#')[0].replace(/[.,]$/, '')) && !files.has(link.replace(/[.,]$/, '')) && link !== SITE) {
            const { status } = await get(toBase(link.replace(/[.,]$/, '')))
            if (status !== 200) problems.push(`${url}: link to ${link} answers ${status}`)
          }
    }
  }),
)

// A made-up URL must answer 404, not a "soft 404" 200.
const soft = await get(`${base}/this-page-does-not-exist-${Date.now()}`)
if (soft.status !== 404) problems.push(`unknown URL answers ${soft.status}, expected 404`)
if (!/<meta name="robots" content="[^"]*noindex/.test(soft.body) || !/<h1/.test(soft.body) || !/href="\/contact"/.test(soft.body))
  problems.push('the 404 page needs noindex, a heading and a way to reach me')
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
console.log(
  `Crawled ${rows.length} pages at ${base}; ${checked.size} internal link targets and ${files.size} files checked; unknown URL → ${soft.status}; /WORK → ${variant.status}.`,
)
console.log(`Indexable: ${rows.filter((r) => r.indexable).length}/${rows.length}.`)
if (reportAt) {
  const csv = (v) => `"${String(v).replace(/"/g, '""')}"`
  writeFileSync(
    reportAt,
    [
      'url,status,redirects,canonical,title,h1,words,robots,x_robots_tag,indexable',
      ...rows.map((r) => [r.url, r.status, r.redirects, r.canonical, r.title, r.h1, r.words, r.robots, r.xRobots, r.indexable].map(csv).join(',')),
    ].join('\n') + '\n',
  )
  console.log(`Report written to ${reportAt}`)
}
if (problems.length) {
  for (const p of [...new Set(problems)]) console.error(`  error ${p}`)
  process.exit(1)
}
console.log('Crawl check passed.')
