// Checks the built site in dist/ for SEO regressions. Runs at the end of `npm run build`, so a
// deploy with a critical problem fails instead of going live. Reads only local files: no
// network, no ranking services.
//
// Errors (fail the build): missing or duplicate titles and descriptions, wrong or missing
// canonical, accidental noindex, not exactly one <h1>, invalid JSON-LD, internal links to pages
// that do not exist, images without alt, a share picture that is missing or the wrong size, sitemap
// out of step with the pages, robots.txt that blocks the site or forgets the sitemap, a 404 page that
// is indexable, orphan pages, a page with next to no text before JavaScript, FAQ data or a line of
// llms-full.txt that the page itself does not say, and the text of the service pages in the script
// that every visitor downloads.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, abs, allPaths, metaFor } from '../src/seo/routes.js'
import { isAvailable, profile } from '../src/data/site.js'
import { landings } from '../src/data/landing.js'
import { projects } from '../src/data/projects.js'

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

// Width and height from a JPEG's frame header.
function jpegSize(buf) {
  for (let i = 2; i < buf.length - 9 && buf[i] === 0xff; i += 2 + buf.readUInt16BE(i + 2)) {
    if (buf[i + 1] >= 0xc0 && buf[i + 1] <= 0xc3) return `${buf.readUInt16BE(i + 7)}x${buf.readUInt16BE(i + 5)}`
  }
  return 'not a JPEG'
}

const paths = allPaths()
const titles = new Map()
const descriptions = new Map()
const inbound = new Map(paths.map((p) => [p, 0]))
const ids = new Map()
const fragments = []

// What a visitor can read on a page, reduced to its letters and digits, so that markup between two
// words, curly quotes or line breaks never hide a match.
const readable = new Map()
const letters = (s) =>
  decode(s)
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, '')
const visibleText = (html) => html.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
const says = (path, words) => readable.get(path).includes(letters(words))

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
  if (!robots || /noindex/.test(robots)) fail(path, `robots is "${robots}" on an indexable page`)
  if ((head.match(/<title>/g) || []).length !== 1) fail(path, 'more than one <title>')
  // The social card says what the page's own title and description say, and its picture is there.
  const social = Object.fromEntries([...head.matchAll(/<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]*)"/g)].map((m) => [m[1], m[2]]))
  for (const [tag, want] of Object.entries({ 'og:title': title, 'twitter:title': title, 'og:description': desc, 'twitter:description': desc, 'twitter:image': social['og:image'], 'twitter:image:alt': social['og:image:alt'], 'twitter:card': 'summary_large_image' })) {
    if (!social[tag] || social[tag] !== want) fail(path, `${tag} is "${social[tag]}", expected "${want}"`)
  }
  const picture = social['og:image']?.startsWith(`${SITE}/`) ? resolve(dist, social['og:image'].slice(SITE.length + 1)) : ''
  if (!picture || !existsSync(picture)) fail(path, `share picture missing: ${social['og:image']}`)
  else {
    const size = jpegSize(readFileSync(picture))
    if (size !== `${social['og:image:width']}x${social['og:image:height']}`) fail(path, `share picture is ${size}`)
  }

  if (title) titles.set(title, [...(titles.get(title) || []), path])
  if (desc) descriptions.set(desc, [...(descriptions.get(desc) || []), path])

  const h1s = (body.match(/<h1[\s>]/g) || []).length
  if (h1s !== 1) fail(path, `${h1s} <h1> elements`)

  const main = body.match(/<main[\s\S]*<\/main>/)?.[0] || ''
  const words = visibleText(main).split(/\s+/).filter(Boolean).length
  if (words < 150) fail(path, `only ${words} words in <main> before any JavaScript runs`)
  readable.set(path, letters(visibleText(body)))

  for (const m of head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1])
      if (data['@context'] !== 'https://schema.org' || !Array.isArray(data['@graph'])) fail(path, 'JSON-LD has no schema.org @graph')
      for (const node of data['@graph']) if (!node['@type']) fail(path, 'JSON-LD node without @type')
      if (/aggregateRating|"Review"/.test(m[1])) fail(path, 'JSON-LD contains ratings or reviews; only add these with real, visible reviews')
      // The questions given to search engines are the ones a visitor reads, answer included.
      for (const q of data['@graph'].flatMap((n) => (n['@type'] === 'FAQPage' ? n.mainEntity : []))) {
        for (const words of [q.name, q.acceptedAnswer.text]) if (!says(path, words)) fail(path, `FAQ data says something the page does not: "${words.slice(0, 80)}"`)
      }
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

// #fragment links must land on an element with that id.
for (const { from, to, frag } of fragments) {
  if (!ids.has(to)) continue
  if (!ids.get(to).has(frag)) fail(from, `link to ${to}#${frag}, but that page has no id="${frag}"`)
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
if (profile.available && !isAvailable()) warnings.push(`availability "${profile.availability}" expired on ${profile.availableUntil}: the pages say "${profile.availabilityLater}" instead; update src/data/site.js`)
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

// llms-full.txt repeats the pages in plain text. Every statement in a section headed "Title (URL)"
// has to be on that page, so the file cannot drift into saying more than the site does.
if (existsSync(resolve(dist, 'llms-full.txt'))) {
  // Its own headings, and the labels in front of a line.
  const own = ['---', 'What the client gets:', 'Not included:']
  const label = /^(My role|Example, [^:]+|Note|Public code|Stack|Live|Q|A): /
  for (const section of readFileSync(resolve(dist, 'llms-full.txt'), 'utf8').split(/^#{2,3} /m).slice(1)) {
    const [heading, ...lines] = section.split('\n')
    const path = heading.match(/\((https?:[^)]+)\)$/)?.[1].slice(SITE.length)
    if (!path) continue
    if (!readable.has(path)) {
      fail('llms-full.txt', `describes ${path}, which is not a page`)
      continue
    }
    for (const line of lines.map((l) => l.trim()).filter((l) => l && !own.includes(l))) {
      const plain = line.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/https?:\/\/\S+/g, '')
      const body = plain.replace(/^(- |\d+\. )/, '').replace(label, '')
      // A list line is joined from its parts ("name: state; next part"), so each part is looked up.
      const parts = says(path, body) ? [] : body.split(/: |; | · |, |\. /)
      const missing = parts.find((part) => !says(path, part))
      if (missing) fail('llms-full.txt', `says "${missing.slice(0, 90)}" about ${path}, but the page does not`)
    }
  }
}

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

// The text of the service pages is downloaded with them (landing.js). Imported by something that is on
// every page, it would add some 40 KB to every visit; landing-links.js is the light list for that.
const everyPage = attr(readFileSync(fileFor('/'), 'utf8'), /<script type="module"[^>]* src="\/([^"]+)"/)
const main = everyPage && readFileSync(resolve(dist, everyPage), 'utf8')
if (!main) fail('/', 'has no script')
else if (landings.some((l) => main.includes(l.description.slice(0, 40)))) fail(everyPage, 'every visitor downloads the text of the service pages with it')

for (const w of warnings) console.warn(`  warn  ${w}`)
if (errors.length) {
  for (const e of errors) console.error(`  error ${e}`)
  console.error(`SEO check failed: ${errors.length} error(s).`)
  process.exit(1)
}
console.log(`SEO check passed: ${paths.length} pages, ${warnings.length} warning(s).`)
