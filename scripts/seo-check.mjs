// Checks the built site in dist/ for SEO regressions. Runs at the end of `npm run build`, so a
// deploy with a critical problem fails instead of going live. Reads only local files: no
// network, no ranking services.
//
// Errors (fail the build): missing or duplicate titles and descriptions, wrong or missing
// canonical, accidental noindex, not exactly one <h1>, invalid JSON-LD, internal links to pages
// that do not exist, images without alt, sitemap out of step with the pages, robots.txt that
// blocks the site or forgets the sitemap, a 404 page that is indexable, orphan pages.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, abs, allPaths, metaFor } from '../src/seo/routes.js'
import { isAvailable, profile } from '../src/data/site.js'
import { projects } from '../src/data/projects.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const errors = []
const warnings = []
const fail = (path, msg) => errors.push(`${path}: ${msg}`)
// The broad role phrases people search for, and how often one page may use each.
const STUFFING_PHRASES = ['freelance developer', 'full-stack developer', 'mobile app developer', 'web developer', 'software developer']
const STUFFING_MAX = 10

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
const ids = new Map()
const fragments = []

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
  const ogUrl = attr(head, /<meta property="og:url" content="([^"]*)"/)
  if (ogUrl !== canon) fail(path, `og:url is ${ogUrl}, expected the canonical ${canon}`)
  // Every absolute URL of this site in the head (Open Graph, JSON-LD url / @id / item) uses SITE.
  const host = new URL(SITE).host
  const bare = host.replace(/^www\./, '')
  for (const m of head.matchAll(/https?:\/\/(?:www\.)?([a-z0-9.-]+)[^"'\s<]*/gi)) {
    if (m[1] === bare && !m[0].startsWith(`${SITE}/`) && m[0] !== SITE) fail(path, `URL ${m[0]} does not use ${SITE}`)
  }
  // A generator that read a missing field writes "undefined" (or null / NaN) into the page.
  // (The head's JSON-LD is included; the body's scripts are code, not content.)
  const visible = `${head}\n${body.replace(/<script[\s\S]*?<\/script>/g, '')}`
  const placeholder = visible.match(/[^\n<>"]{0,40}\b(undefined|NaN)\b[^\n<>"]{0,20}|\[object Object\]|>\s*null\s*</)
  if (placeholder) fail(path, `placeholder value in the page: "${placeholder[0].trim()}"`)
  // Keyword stuffing is a Google spam policy violation: the role phrases are used where they read
  // naturally (title, description, intro), never repeated to game rankings. Today's maximum is 6.
  const pageText = body
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .toLowerCase()
  for (const phrase of STUFFING_PHRASES) {
    const n = pageText.split(phrase).length - 1
    if (n > STUFFING_MAX) fail(path, `"${phrase}" appears ${n} times (limit ${STUFFING_MAX}): this reads as keyword stuffing`)
    if (title && title.toLowerCase().split(phrase).length - 1 > 1) fail(path, `"${phrase}" is repeated in the title`)
  }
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

  // Every @id the graph points at must be a node in the same graph.
  for (const m of head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const graph = JSON.parse(m[1])['@graph'] || []
      const nodeIds = new Set(graph.map((n) => n['@id']).filter(Boolean))
      const refs = [...m[1].matchAll(/\{"@id":"([^"]+)"\}/g)].map((r) => r[1])
      for (const r of refs) if (!nodeIds.has(r)) fail(path, `JSON-LD points at ${r}, which is not in the page's graph`)
    } catch {
      // reported above
    }
  }

  const h1Text = (body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  if (h1s === 1 && h1Text.length < 3) fail(path, `the <h1> says "${h1Text}", which is not a meaningful heading`)

  for (const m of body.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(m[0])) fail(path, `image without alt: ${m[0].slice(0, 80)}`)
    const src = m[0].match(/\bsrc="(\/[^"?#]+)"/)?.[1]
    if (src && !existsSync(resolve(dist, src.slice(1)))) fail(path, `image file missing: ${src}`)
  }

  ids.set(path, new Set([...body.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])))

  for (const m of body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = decode(m[1])
    if (!href.startsWith('/') || href.startsWith('//')) continue
    const target = href.split(/[?#]/)[0] || '/'
    const clean = target.length > 1 ? target.replace(/\/$/, '') : target
    if (!pageExists(clean)) fail(path, `link to missing page ${href}`)
    else if (inbound.has(clean) && clean !== path) inbound.set(clean, inbound.get(clean) + 1)
    const frag = href.split('#')[1]
    if (frag) fragments.push({ from: path, to: clean, frag })
  }
}

// #fragment links must land on an element with that id. Sections that render only in the browser
// (inside <Island>, the deferred-hydration wrapper) are not in the HTML, so they are listed in
// CLIENT_IDS and checked by the end-to-end tests instead.
const CLIENT_IDS = new Set(['estimate', 'contact', 'questions', 'verify'])
for (const { from, to, frag } of fragments) {
  if (!ids.has(to)) continue
  if (!ids.get(to).has(frag) && !CLIENT_IDS.has(frag)) fail(from, `link to ${to}#${frag}, but that page has no id="${frag}"`)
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
const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10)
for (const m of sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(m[1])) fail('sitemap.xml', `bad lastmod ${m[1]}`)
  else if (m[1] > tomorrow) fail('sitemap.xml', `lastmod ${m[1]} is in the future`)
}
// Each lastmod is the page's own content date from src/seo/routes.js, never the build date.
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
  const p = m[1].slice(SITE.length) || '/'
  if (metaFor(p).updated !== m[2]) fail('sitemap.xml', `${m[1]} lastmod ${m[2]} differs from the page's date ${metaFor(p).updated}`)
}

// Facts that go stale on their own: say so at build time, so the owner updates them.
if (profile.available && !isAvailable()) warnings.push(`availability "${profile.availability}" expired on ${profile.availableUntil}: it is hidden; update src/data/site.js`)
for (const p of projects) {
  if (p.liveStatus === 'live' && (!p.liveChecked || Date.now() - Date.parse(p.liveChecked) > 120 * 864e5))
    warnings.push(`/work/${p.id}: live link last checked ${p.liveChecked || 'never'}; run npm run check:demos`)
}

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

for (const f of ['llms.txt', 'llms-full.txt']) if (!existsSync(resolve(dist, f))) warnings.push(`${f} missing`)

// The machine-readable files link only to SITE, never to the other form of the domain.
const bareHost = new URL(SITE).host.replace(/^www\./, '')
for (const f of ['sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt']) {
  if (!existsSync(resolve(dist, f))) continue
  const text = readFileSync(resolve(dist, f), 'utf8')
  for (const m of text.matchAll(/https?:\/\/(?:www\.)?([a-z0-9.-]+)[^\s)\]<"]*/gi)) {
    if (m[1] === bareHost && !m[0].startsWith(`${SITE}/`) && m[0] !== SITE) fail(f, `links to ${m[0]}, not ${SITE}`)
  }
  if (/\bundefined\b|\[object Object\]/.test(text)) fail(f, 'contains a placeholder value (undefined / [object Object])')
}

for (const w of warnings) console.warn(`  warn  ${w}`)
if (errors.length) {
  for (const e of errors) console.error(`  error ${e}`)
  console.error(`SEO check failed: ${errors.length} error(s).`)
  process.exit(1)
}
console.log(`SEO check passed: ${paths.length} pages, ${warnings.length} warning(s).`)
