// Guards the landing-page content: every claim must point at real work, and no page shows a price.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { landings, landingPath, serviceLanding } from '../../src/data/landing.js'
import { getProject, projects } from '../../src/data/projects.js'
import { profile } from '../../src/data/site.js'
import * as cinema from '../../src/data/cinema.js'
import { services } from '../../src/data/services.js'
import { allPaths } from '../../src/seo/routes.js'
import { faqGroups } from '../../src/data/faq.js'
import { posts } from '../../src/data/posts.js'
import { TYPES } from '../../src/lib/brief.js'

// Every string in a module that marks a word with asterisks.
const scenes = (value) => {
  if (typeof value === 'string') return value.includes('*') ? [value] : []
  return value && typeof value === 'object' ? Object.values(value).flatMap(scenes) : []
}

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

test('every page tells a buyer my role, a real example, the limits and the next step', () => {
  for (const l of landings) {
    assert.ok(l.role && l.role.length > 40, `${l.slug}: role`)
    assert.ok(l.examples.length >= 1, `${l.slug}: a real example`)
    for (const x of l.examples) assert.ok(getProject(x.project) && x.text.length > 40, `${l.slug}: example "${x.project}" must be a real project`)
    assert.ok(l.limits?.length >= 1, `${l.slug}: scope limits`)
    assert.ok(TYPES.includes(l.contact), `${l.slug}: contact type "${l.contact}" is not on the form`)
    assert.match(l.updated, /^\d{4}-\d{2}-\d{2}$/)
  }
})

// Texts may hold links, written [label](/path or https://…).
const linksIn = (value) => [...JSON.stringify(value).matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1])

test('the part only one page has is complete, and its links work', () => {
  const pages = new Set(allPaths())
  // Outside this site: only my public code, and what a visitor can check about me.
  const known = new Set(projects.flatMap((p) => (p.links || []).map((x) => x.url)).concat(profile.github, profile.linkedin, profile.resume))
  assert.ok(landings.filter((l) => l.guides.length).length >= 5)
  for (const l of landings) {
    for (const g of l.guides) {
      assert.ok(g.label && g.title, `${l.slug}: a guide needs a label and a title`)
      assert.ok((g.items || g.steps || g.table?.rows)?.length >= 2 || getProject(g.project)?.status?.length, `${l.slug}: "${g.title}" is empty`)
      for (const c of [...(g.items || []), ...(g.steps || [])]) {
        assert.ok(c.title && (c.text || c.rows || c.list), `${l.slug}: "${g.title}" has an empty card`)
        if (c.link) assert.ok(pages.has(c.link.to) || known.has(c.link.to), `${l.slug} → ${c.link.to}`)
      }
      // The clinic, the times and the names in a worked example are invented, and the page says so.
      if (g.example) assert.match(`${g.label} ${g.intro}`, /made[- ]up|invented|example/i, l.slug)
    }
    for (const to of linksIn([l.more, l.guides, l.extra])) assert.ok(to.startsWith('/') ? pages.has(to) : known.has(to), `${l.slug} links to ${to}`)
  }
})

test('the pages the enquiries should come through lead with the right project', () => {
  const first = (path) => landings.find((l) => landingPath(l) === path)
  const lead = (path, ...ids) =>
    assert.deepEqual(
      first(path)
        .examples.map((x) => x.project)
        .slice(0, ids.length),
      ids,
      path,
    )
  lead('/hire/freelance-developer-ahmedabad', 'vedhasaya', 'aurra-green', 'president-hotel')
  lead('/services/website-development', 'president-hotel')
  lead('/services/appointment-booking-system-development', 'vedhasaya')
  lead('/solutions/school-bus-tracking-software', 'tripkoz')
  assert.match(JSON.stringify(first('/services/website-development').guides), /\/work\/krishna-stone/)
  // The Vasna flats are sample data and the site is not launched: said where the project is used.
  const vasna = first('/hire/freelance-developer-ahmedabad').examples.find((x) => x.project === 'aurra-green').text
  assert.match(vasna, /sample/i)
  assert.match(vasna, /not (been )?launched|before launch|pre-launch/i)
})

test('a highlighted title marks one word per pair of asterisks', () => {
  // Kinetic splits a title into words, so "*two words*" would print its asterisks.
  const titles = landings.flatMap((l) => [l.h1, ...l.guides.map((g) => g.title)]).concat(Object.values(scenes(cinema)))
  assert.ok(titles.some((t) => t.includes('*')))
  for (const t of titles)
    for (const word of t.split(/\s+/))
      assert.ok(!word.includes('*') || /^\*[^*]+\*[.,!?:;]?$/.test(word) || /^\*[^*]+[.,!?]\*$/.test(word), `"${word}" in "${t}"`)
})

test('specialist claims stay within the evidence', () => {
  const text = JSON.stringify(landings)
  // Technologies with no shipped project in the portfolio must not be offered as services.
  assert.doesNotMatch(
    text,
    /React Native app|Flutter app|Spring Boot|WordPress (site|development)|Shopify (store|development)|n8n workflows? (I|we) (built|delivered)/i,
  )
  // Personal and pre-launch work is labelled wherever it is used as evidence.
  for (const l of landings) {
    for (const c of l.capabilities) {
      if (/DataPilot|VoxDesk/.test(c)) assert.match(c, /personal/i, c)
      if (/Velocity/.test(c)) assert.match(c, /pre-launch/i, c)
      // BazaarTop, Velocity and Kirana Desk are the owner's own products, never presented as client work.
      if (/BazaarTop|Velocity|Kirana/.test(c)) assert.match(c, /own product/i, c)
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
  for (const [i, l] of landings.entries()) assert.equal(landingLinks[i].about, `${l.intro.split('. ')[0].replace(/\.$/, '')}.`, `about of ${l.slug}`)
  assert.equal(blogLive, publishedPosts().length > 0, 'set blogLive in landing-links.js when the first article is published')
})
