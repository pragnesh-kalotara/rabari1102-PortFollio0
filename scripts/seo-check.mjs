// Checks the built site in dist/ for SEO regressions. Runs at the end of `npm run build`, so a
// deploy with a critical problem fails instead of going live. Reads only local files: no
// network, no ranking services.
//
// Errors (fail the build): missing or duplicate titles and descriptions, wrong or missing
// canonical, accidental noindex, not exactly one <h1>, invalid JSON-LD, internal links to pages
// that do not exist, images without alt, sitemap out of step with the pages, robots.txt that
// blocks the site or forgets the sitemap, a 404 page that is indexable, orphan pages.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, abs, allPaths } from '../src/seo/routes.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const errors = []
const warnings = []
const fail = (path, msg) => errors.push(`${path}: ${msg}`)

const fileFor = (path) => (path === '/' ? resolve(dist, 'index.html') : resolve(dist, path.slice(1), 'index.html'))
const attr = (html, re) => html.match(re)?.[1]
const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')

const paths = allPaths()
const titles = new Map()
const descriptions = new Map()
const inbound = new Map(paths.map((p) => [p, 0]))

const pageExists = (path) => paths.includes(path) || existsSync(resolve(dist, path.slice(1)))

for (const path of paths) {
  const file = fileFor(path)
  if (!existsSync(file)) {
    fail(path, 'no prerendered HTML file')
    continue
  }
  const html = readFileSync(file, 'utf8')
  const head = html.slice(0, html.indexOf('</head>'))
  const body = html.slice(html.indexOf('<body'))

  const title = attr(head, /<title>([^<]*)<\/title>/)
  const desc = attr(head, /<meta name="description" content="([^"]*)"/)
  const canon = attr(head, /<link rel="canonical" href="([^"]*)"/)
  const robots = attr(head, /<meta name="robots" content="([^"]*)"/)

  if (!title) fail(path, 'missing <title>')
  else if (title.length > 70) warnings.push(`${path}: title is ${title.length} characters`)
  if (!desc) fail(path, 'missing meta description')
  else if (desc.length < 50 || desc.length > 170) warnings.push(`${path}: description is ${desc.length} characters`)
  if (canon !== abs(path)) fail(path, `canonical is ${canon}, expected ${abs(path)}`)
  if (!robots || /noindex/.test(robots)) fail(path, `robots is "${robots}" on an indexable page`)
  if ((head.match(/<title>/g) || []).length !== 1) fail(path, 'more than one <title>')
  for (const prop of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card']) {
    if (!head.includes(`"${prop}"`)) fail(path, `missing ${prop}`)
  }

  if (title) titles.set(title, [...(titles.get(title) || []), path])
  if (desc) descriptions.set(desc, [...(descriptions.get(desc) || []), path])

  const h1s = (body.match(/<h1[\s>]/g) || []).length
  if (h1s !== 1) fail(path, `${h1s} <h1> elements`)

  for (const m of head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1])
      if (data['@context'] !== 'https://schema.org' || !Array.isArray(data['@graph'])) fail(path, 'JSON-LD has no schema.org @graph')
      for (const node of data['@graph']) if (!node['@type']) fail(path, 'JSON-LD node without @type')
      if (/aggregateRating|"Review"/.test(m[1])) fail(path, 'JSON-LD contains ratings or reviews; only add these with real, visible reviews')
    } catch (e) {
      fail(path, `invalid JSON-LD: ${e.message}`)
    }
  }

  for (const m of body.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(m[0])) fail(path, `image without alt: ${m[0].slice(0, 80)}`)
  }

  for (const m of body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = decode(m[1])
    if (!href.startsWith('/') || href.startsWith('//')) continue
    const target = href.split(/[?#]/)[0] || '/'
    const clean = target.length > 1 ? target.replace(/\/$/, '') : target
    if (!pageExists(clean)) fail(path, `link to missing page ${href}`)
    else if (inbound.has(clean) && clean !== path) inbound.set(clean, inbound.get(clean) + 1)
  }
}

for (const [t, ps] of titles) if (ps.length > 1) fail(ps.join(', '), `duplicate title "${t}"`)
for (const [d, ps] of descriptions) if (ps.length > 1) fail(ps.join(', '), `duplicate description "${d.slice(0, 50)}…"`)
for (const [p, n] of inbound) if (p !== '/' && n === 0) fail(p, 'orphan page: no internal link points to it')

// Sitemap must list exactly the indexable pages.
const sitemap = readFileSync(resolve(dist, 'sitemap.xml'), 'utf8')
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const expected = paths.map(abs)
for (const u of expected) if (!locs.includes(u)) fail('sitemap.xml', `missing ${u}`)
for (const u of locs) if (!expected.includes(u)) fail('sitemap.xml', `lists ${u}, which is not an indexable page`)
if (new Set(locs).size !== locs.length) fail('sitemap.xml', 'duplicate URLs')
for (const m of sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) if (!/^\d{4}-\d{2}-\d{2}$/.test(m[1])) fail('sitemap.xml', `bad lastmod ${m[1]}`)

const robots = readFileSync(resolve(dist, 'robots.txt'), 'utf8')
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt', 'does not point to the sitemap')
const active = robots
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'))
let inStar = false
for (const l of active) {
  if (/^user-agent:/i.test(l)) inStar = /^user-agent:\s*\*\s*$/i.test(l)
  else if (inStar && /^disallow:\s*\/\s*$/i.test(l)) fail('robots.txt', 'blocks the whole site for every crawler')
}

const notFound = readFileSync(resolve(dist, '404.html'), 'utf8')
if (!/<meta name="robots" content="noindex/.test(notFound)) fail('404.html', 'is indexable')
if (/rel="canonical"/.test(notFound)) fail('404.html', 'has a canonical URL')

// The Content-Security-Policy in vercel.json allows inline scripts only by their SHA-256 hash.
// If an inline script in index.html changes, its hash must change in vercel.json too, or the
// browser would refuse to run it on the live site. Every built page is checked.
const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8'))
const csp = vercel.headers?.flatMap((r) => r.headers).find((h) => h.key === 'Content-Security-Policy')?.value || ''
if (!csp) fail('vercel.json', 'no Content-Security-Policy header')
const scriptSrc = csp.split(';').find((d) => d.trim().startsWith('script-src')) || ''
const htmlFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(resolve(dir, e.name)) : e.name.endsWith('.html') ? [resolve(dir, e.name)] : [],
  )
const missing = new Set()
for (const file of htmlFiles(dist)) {
  for (const [, attrs, body] of readFileSync(file, 'utf8').matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/src=|application\/ld\+json/.test(attrs)) continue
    const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`
    if (!scriptSrc.includes(hash)) missing.add(hash)
  }
}
for (const h of missing) fail('vercel.json', `Content-Security-Policy script-src lacks ${h} (an inline script in index.html changed)`)

for (const f of ['llms.txt', 'llms-full.txt']) if (!existsSync(resolve(dist, f))) warnings.push(`${f} missing`)

for (const w of warnings) console.warn(`  warn  ${w}`)
if (errors.length) {
  for (const e of errors) console.error(`  error ${e}`)
  console.error(`SEO check failed: ${errors.length} error(s).`)
  process.exit(1)
}
console.log(`SEO check passed: ${paths.length} pages, ${warnings.length} warning(s).`)
