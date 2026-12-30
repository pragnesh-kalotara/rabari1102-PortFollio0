import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SITE, allPaths, canonical, headHtml, headTags, jsonLd, metaFor } from '../../src/seo/routes.js'
import { projects } from '../../src/data/projects.js'
import { landingPath, landings } from '../../src/data/landing.js'
import { homeFaqs } from '../../src/data/home-faqs.js'
import { publishedPosts } from '../../src/data/posts.js'

const STATIC = ['/', '/work', '/services', '/solutions', '/faq', '/about', '/contact', '/privacy']

test('there is a URL for every page, landing page and project', () => {
  const paths = allPaths()
  const blog = publishedPosts().length ? 1 + publishedPosts().length : 0
  assert.equal(paths.length, STATIC.length + landings.length + projects.length + blog)
  for (const p of STATIC) assert.ok(paths.includes(p), p)
  assert.ok(paths.includes('/services/saas-development'))
  assert.ok(paths.includes('/hire/freelance-developer-ahmedabad'))
  assert.equal(new Set(paths).size, paths.length)
})

test('the home page says who, what and where', () => {
  const m = metaFor('/')
  assert.match(m.title, /^Pragnesh Kalotara \| .*Developer in Ahmedabad$/)
  assert.match(m.description, /freelance full-stack developer in Ahmedabad/)
})

test('`npm run dev` starts from the same title and description as the published home page', () => {
  const dev = readFileSync(new URL('../../index.html', import.meta.url), 'utf8')
  const built = headHtml(metaFor('/'))
  const read = (html) =>
    ['<title>([^<]*)<', 'name="description" content="([^"]*)"', 'property="og:title" content="([^"]*)"', 'name="twitter:description" content="([^"]*)"'].map(
      (re) => html.match(new RegExp(re))[1],
    )
  assert.deepEqual(read(dev), read(built))
})

test('every indexable page has a lastmod date', () => {
  for (const p of allPaths()) assert.match(metaFor(p).updated, /^\d{4}-\d{2}-\d{2}$/, p)
})

test('draft articles are not published', () => {
  for (const p of allPaths()) assert.ok(!p.startsWith('/blog') || publishedPosts().length, p)
})

// The owner chose these summaries word for word (30 December 2026), longer than a search result shows:
// Google cuts them after about 160 characters. Every other page keeps to 165.
const LONG_DESCRIPTIONS = {
  '/': 215,
  '/services/android-app-development': 180,
  '/services/api-development': 180,
  '/services/appointment-booking-system-development': 180,
  '/solutions/pharmacy-management-software': 185,
  '/solutions/restaurant-pos-software': 180,
  '/solutions/school-management-software': 190,
}

test('titles and descriptions are unique and a sensible length', () => {
  const metas = allPaths().map(metaFor)
  assert.equal(new Set(metas.map((m) => m.title)).size, metas.length)
  assert.equal(new Set(metas.map((m) => m.description)).size, metas.length)
  for (const m of metas) {
    assert.ok(m.title.length >= 20 && m.title.length <= 70, `${m.path} title is ${m.title.length} chars`)
    assert.ok(
      m.description.length >= 70 && m.description.length <= (LONG_DESCRIPTIONS[m.path] || 165),
      `${m.path} description is ${m.description.length} chars`,
    )
  }
})

test('the production address is the www host the domain redirects to', () => {
  assert.equal(SITE, 'https://www.thepragnesh.in')
  for (const p of allPaths()) {
    const head = headHtml(metaFor(p))
    for (const m of head.matchAll(/https?:\/\/(www\.)?thepragnesh\.in[^"\s]*/g)) assert.ok(m[0].startsWith(SITE), `${p}: ${m[0]}`)
  }
})

test('descriptions are whole sentences, never cut off', () => {
  for (const p of allPaths()) assert.match(metaFor(p).description, /^[\p{Lu}\d][^…]*[.?]$/u, p)
})

test('the social card repeats the page, in the HTML and after a click', () => {
  for (const p of [...allPaths(), '/nope']) {
    const m = metaFor(p)
    const tags = Object.fromEntries(headTags(m).map(([, name, content]) => [name, content]))
    assert.equal(tags['og:title'], m.title, p)
    assert.equal(tags['twitter:title'], m.title, p)
    assert.equal(tags['og:description'], m.description, p)
    assert.equal(tags['twitter:description'], m.description, p)
    assert.equal(tags['og:url'], canonical(m), p)
    assert.equal(tags['twitter:image'], tags['og:image'], p)
    // Every tag of the list is in the built HTML, once.
    const html = headHtml(m)
    for (const [attr, name] of headTags(m)) assert.equal(html.split(`<meta ${attr}="${name}"`).length, 2, `${p}: ${name}`)
  }
})

test('no page title or description contains a placeholder', () => {
  for (const p of allPaths()) {
    const m = metaFor(p)
    assert.doesNotMatch(`${m.title} ${m.description}`, /\bundefined\b|\bnull\b|NaN|\[object Object\]/, p)
    const page = jsonLd(m)['@graph'].find((g) => g['@id']?.endsWith('#page'))
    assert.equal(page.name, m.title, p)
  }
})

test('canonical URLs are absolute, without a trailing slash (except the home page)', () => {
  assert.equal(canonical(metaFor('/')), `${SITE}/`)
  assert.equal(canonical(metaFor('/work/tripkoz/')), `${SITE}/work/tripkoz`)
  assert.equal(canonical(metaFor('/services?utm=x#estimate')), `${SITE}/services`)
})

test('unknown URLs are "not found": noindex and no canonical', () => {
  for (const path of ['/nope', '/work/not-a-project', '/work/tripkoz/extra']) {
    const m = metaFor(path)
    assert.equal(m.found, false, path)
    assert.equal(m.noindex, true, path)
    const head = headHtml(m)
    assert.match(head, /noindex/)
    assert.doesNotMatch(head, /rel="canonical"/)
  }
})

test('structured data describes the page and only uses supported types', () => {
  const types = (path) => jsonLd(metaFor(path))['@graph'].map((g) => g['@type'])
  assert.deepEqual(types('/'), ['Person', 'WebSite', 'WebPage', 'ProfessionalService', 'FAQPage'])
  const home = jsonLd(metaFor('/'))['@graph']
  assert.equal(home.find((g) => g['@type'] === 'ProfessionalService').founder['@id'], home[0]['@id'])
  assert.deepEqual(
    home.find((g) => g['@type'] === 'FAQPage').mainEntity.map((x) => [x.name, x.acceptedAnswer.text]),
    homeFaqs.map((f) => [f.q, f.a]),
  )
  for (const l of landings) {
    const service = jsonLd(metaFor(landingPath(l)))['@graph'].find((g) => g['@type'] === 'Service')
    assert.equal(service.description, l.description, l.slug)
    assert.equal(service.provider['@id'], `${SITE}/#pragnesh`, l.slug)
  }
  assert.deepEqual(types('/services/saas-development'), ['Person', 'WebSite', 'BreadcrumbList', 'WebPage', 'Service', 'FAQPage'])
  assert.deepEqual(types('/faq'), ['Person', 'WebSite', 'BreadcrumbList', 'FAQPage'])
  assert.deepEqual(types('/about'), ['Person', 'WebSite', 'BreadcrumbList', 'ProfilePage'])
  assert.deepEqual(types('/work/tripkoz'), ['Person', 'WebSite', 'BreadcrumbList', 'WebPage', 'CreativeWork'])
  // Client work credits a creator; team work only a contributor.
  const work = (path) => jsonLd(metaFor(path))['@graph'].find((g) => g['@type'] === 'CreativeWork')
  assert.ok(work('/work/tripkoz').creator)
  assert.ok(work('/work/besecure').contributor)
  assert.equal(work('/work/besecure').creator, undefined)
  // Never ratings or reviews without real, visible reviews behind them.
  for (const p of allPaths()) assert.doesNotMatch(JSON.stringify(jsonLd(metaFor(p))), /aggregateRating|"Review"/, p)
})

test('service and solution breadcrumbs go through their hub page', () => {
  const crumbs = (p) =>
    jsonLd(metaFor(p))
      ['@graph'].find((g) => g['@type'] === 'BreadcrumbList')
      .itemListElement.map((i) => i.item)
  assert.deepEqual(crumbs('/services/api-development'), [`${SITE}/`, `${SITE}/services`, `${SITE}/services/api-development`])
  assert.deepEqual(crumbs('/solutions/school-management-software'), [`${SITE}/`, `${SITE}/solutions`, `${SITE}/solutions/school-management-software`])
})

test('unknown landing pages are not found', () => {
  for (const p of ['/services/nope', '/hire/x', '/solutions/a/b', '/blog/not-a-post']) assert.equal(metaFor(p).found, false, p)
})

test('breadcrumbs lead back to the home page', () => {
  const crumbs = jsonLd(metaFor('/work/pharmadesk'))['@graph'].find((g) => g['@type'] === 'BreadcrumbList')
  assert.deepEqual(
    crumbs.itemListElement.map((i) => i.item),
    [`${SITE}/`, `${SITE}/work`, `${SITE}/work/pharmadesk`],
  )
})

test('head tags are escaped', () => {
  const head = headHtml({ ...metaFor('/'), title: 'A "quoted" <title> & more' })
  assert.match(head, /<title>A &quot;quoted&quot; &lt;title&gt; &amp; more<\/title>/)
  assert.doesNotMatch(head.split('<script')[0], /<title> & more/)
})
