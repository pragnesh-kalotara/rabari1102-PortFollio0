// Guards the landing-page content: every claim must point at real work, and no page shows a price.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { landings, landingPath, serviceLanding } from '../../src/data/landing.js'
import { getProject } from '../../src/data/projects.js'
import { services } from '../../src/data/services.js'
import { allPaths } from '../../src/seo/routes.js'
import { faqGroups } from '../../src/data/faq.js'
import { posts } from '../../src/data/posts.js'

test('landing pages are unique and complete', () => {
  const paths = landings.map(landingPath)
  assert.equal(new Set(paths).size, paths.length)
  for (const l of landings) {
    assert.ok(['services', 'solutions', 'hire'].includes(l.section), l.slug)
    assert.match(l.slug, /^[a-z0-9-]+$/)
    for (const k of ['title', 'description', 'h1', 'intro', 'answer', 'crumb', 'serviceType', 'weeks']) assert.ok(l[k], `${l.slug}.${k}`)
    assert.ok(l.problems.length >= 2 && l.offer.length >= 3 && l.capabilities.length >= 2, l.slug)
    assert.ok(l.faqs.length >= 2, `${l.slug} needs real questions`)
  }
})

test('every landing page is backed by projects that exist', () => {
  for (const l of landings) {
    assert.ok(l.projects.length >= 1, l.slug)
    for (const id of l.projects) assert.ok(getProject(id), `${l.slug} → ${id}`)
  }
})

test('no landing page, FAQ or article shows a price', () => {
  const money = /₹|\bRs\.?\s?\d|\bINR\s?\d|\$\s?\d/
  for (const l of landings) {
    assert.equal(l.priceFrom, undefined, l.slug)
    assert.doesNotMatch(JSON.stringify(l), money, l.slug)
  }
  assert.doesNotMatch(JSON.stringify(faqGroups), money)
  assert.doesNotMatch(JSON.stringify(services), money)
  assert.doesNotMatch(JSON.stringify(posts), money)
})

test('related links point at real pages', () => {
  const all = new Set(allPaths())
  for (const l of landings) for (const r of l.related) assert.ok(all.has(r), `${l.slug} → ${r}`)
  for (const path of Object.values(serviceLanding)) assert.ok(all.has(path), path)
  for (const s of services) assert.ok(serviceLanding[s.id], `no landing page for service ${s.id}`)
})

test('every page tells a buyer my role, a real example, the limits and the next step', async () => {
  const src = await import('node:fs').then((fs) => fs.readFileSync(new URL('../../src/components/Contact.jsx', import.meta.url), 'utf8'))
  const contactTypes = JSON.parse(src.match(/const types = (\[[^\]]+\])/)[1].replace(/'/g, '"'))
  for (const l of landings) {
    assert.ok(l.role && l.role.length > 40, `${l.slug}: role`)
    assert.ok(l.example && getProject(l.example.project), `${l.slug}: example must be a real project`)
    assert.ok(l.limits?.length >= 1, `${l.slug}: scope limits`)
    assert.ok(contactTypes.includes(l.contact), `${l.slug}: contact type "${l.contact}" is not on the form`)
    assert.match(l.updated, /^\d{4}-\d{2}-\d{2}$/)
  }
})

test('specialist claims stay within the evidence', () => {
  const text = JSON.stringify(landings)
  // Technologies with no shipped project in the portfolio must not be offered as services.
  assert.doesNotMatch(text, /React Native app|Flutter app|Spring Boot|WordPress (site|development)|Shopify (store|development)|n8n workflows? (I|we) (built|delivered)/i)
  // Personal and pre-launch work is labelled wherever it is used as evidence.
  for (const l of landings) {
    for (const c of l.capabilities) {
      if (/DataPilot|VoxDesk/.test(c)) assert.match(c, /personal/i, c)
      if (/Velocity/.test(c)) assert.match(c, /pre-launch/i, c)
      // BazaarTop and Velocity are the owner's own products, never presented as client work.
      if (/BazaarTop|Velocity/.test(c)) assert.match(c, /own product/i, c)
      if (/BeSecure|Qfact|Telep|HMS/.test(c)) assert.match(c, /team|as team lead/i, c)
    }
  }
})

test('no superlatives that cannot be proven', () => {
  const text = JSON.stringify(landings) + JSON.stringify(faqGroups)
  assert.doesNotMatch(text, /\b(best|no\.? ?1|number one|#1|top-rated|guaranteed? (ranking|results))\b/i)
})

test('FAQ answers are complete', () => {
  for (const g of faqGroups) for (const f of g.items) assert.ok(f.q.endsWith('?') && f.a.length > 20, f.q)
})

test('articles have what their page needs', () => {
  for (const p of posts) {
    assert.ok(['draft', 'published'].includes(p.status), p.slug)
    if (p.status === 'published') assert.match(p.published, /^\d{4}-\d{2}-\d{2}$/, `${p.slug} needs a publication date`)
    assert.ok(p.body.length >= 3, p.slug)
  }
})

test('the light link index matches the full landing data', async () => {
  const { landingLinks, blogLive } = await import('../../src/data/landing-links.js')
  const { publishedPosts } = await import('../../src/data/posts.js')
  const pick = (l) => ({ section: l.section, slug: l.slug, crumb: l.crumb, label: l.label, projects: l.projects })
  assert.deepEqual(landingLinks.map(pick), landings.map(pick))
  assert.equal(blogLive, publishedPosts().length > 0, 'set blogLive in landing-links.js when the first article is published')
})
