import { test } from 'node:test'
import assert from 'node:assert/strict'
import { SITE, allPaths, canonical, headHtml, jsonLd, metaFor } from '../../src/seo/routes.js'
import { projects } from '../../src/data/projects.js'
import { landings } from '../../src/data/landing.js'
import { publishedPosts } from '../../src/data/posts.js'

const STATIC = ['/', '/work', '/services', '/solutions', '/pricing', '/faq', '/about', '/contact', '/privacy']

test('there is a URL for every page, landing page and project', () => {
  const paths = allPaths()
  const blog = publishedPosts().length ? 1 + publishedPosts().length : 0
  assert.equal(paths.length, STATIC.length + landings.length + projects.length + blog)
  for (const p of STATIC) assert.ok(paths.includes(p), p)
  assert.ok(paths.includes('/services/saas-development'))
  assert.ok(paths.includes('/hire/freelance-developer-ahmedabad'))
  assert.equal(new Set(paths).size, paths.length)
})

test('the home page targets the main local query', () => {
  const m = metaFor('/')
  assert.match(m.title, /Freelance Developer in Ahmedabad, Gujarat/)
  assert.match(m.description, /Ahmedabad, Gujarat/)
})

test('every indexable page has a lastmod date', () => {
  for (const p of allPaths()) assert.match(metaFor(p).updated, /^\d{4}-\d{2}-\d{2}$/, p)
})

test('draft articles are not published', () => {
  for (const p of allPaths()) assert.ok(!p.startsWith('/blog') || publishedPosts().length, p)
})

test('titles and descriptions are unique and a sensible length', () => {
  const metas = allPaths().map(metaFor)
  assert.equal(new Set(metas.map((m) => m.title)).size, metas.length)
  assert.equal(new Set(metas.map((m) => m.description)).size, metas.length)
  for (const m of metas) {
    assert.ok(m.title.length >= 20 && m.title.length <= 70, `${m.path} title is ${m.title.length} chars`)
    assert.ok(m.description.length >= 70 && m.description.length <= 165, `${m.path} description is ${m.description.length} chars`)
  }
})

test('the production address is the www host the domain redirects to', () => {
  assert.equal(SITE, 'https://www.thepragnesh.in')
  for (const p of allPaths()) {
    const head = headHtml(metaFor(p))
    for (const m of head.matchAll(/https?:\/\/(www\.)?thepragnesh\.in[^"\s]*/g)) assert.ok(m[0].startsWith(SITE), `${p}: ${m[0]}`)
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
  assert.deepEqual(types('/'), ['Person', 'WebSite', 'WebPage'])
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
