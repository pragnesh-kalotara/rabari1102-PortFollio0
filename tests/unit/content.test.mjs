// Guards the content files: a typo in an id here would otherwise only show up as a broken page.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { categories, featured, featuredIds, getProject, liveLink, portfolioStats, projectTopic, projects, relatedProjects } from '../../src/data/projects.js'
import { faqs, process as steps, services, toolbox } from '../../src/data/services.js'
import { heroFacts, protections, verifyChecks } from '../../src/data/site.js'
import { experience } from '../../src/data/experience.js'

test('project ids are unique and safe to use in a URL', () => {
  const ids = projects.map((p) => p.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/)
})

test('every project has what its page needs', () => {
  const cats = new Set(categories.map((c) => c.id))
  for (const p of projects) {
    for (const key of ['title', 'tagline', 'sector', 'year', 'summary', 'problem', 'solution']) assert.ok(p[key], `${p.id}.${key}`)
    assert.ok(['freelance', 'team', 'personal'].includes(p.kind), `${p.id}.kind`)
    assert.ok(['web', 'site', 'desktop', 'phone', 'combo'].includes(p.platform), `${p.id}.platform`)
    assert.match(p.accent, /^#[0-9a-f]{6}$/i, `${p.id}.accent`)
    assert.ok(p.features.length >= 3, `${p.id}.features`)
    assert.ok(p.numbers.length >= 2, `${p.id}.numbers`)
    assert.ok(Object.keys(p.stack).length >= 1, `${p.id}.stack`)
    for (const c of p.categories) assert.ok(cats.has(c), `${p.id} has unknown category "${c}"`)
  }
})

test('the home page features real client projects', () => {
  assert.equal(featured.length, featuredIds.length)
  for (const p of featured) assert.equal(p.kind, 'freelance')
})

test('related projects never include the project itself', () => {
  for (const p of projects) {
    const related = relatedProjects(p)
    assert.ok(related.length <= 3)
    assert.ok(!related.includes(p))
  }
})

test('each service points at projects that exist and says what the client gets', () => {
  for (const s of services) {
    for (const id of s.examples) assert.ok(getProject(id), `${s.id} → ${id}`)
    for (const key of ['title', 'problem', 'blurb', 'audience', 'weeks']) assert.ok(s[key], `${s.id}.${key}`)
    assert.ok(s.deliverables.length >= 3, `${s.id}.deliverables`)
    assert.equal(s.from, undefined, `${s.id} must not carry a price`)
  }
})

test('the headline number of portfolio entries matches the project list', () => {
  assert.equal(heroFacts[0].value, String(projects.length))
  assert.match(heroFacts[0].label, /portfolio entries/)
})

test('every project has a readable topic for its page title', () => {
  for (const p of projects) {
    assert.ok(p.topic, `${p.id}.topic is missing (the title would fall back to "${projectTopic(p)}")`)
    assert.doesNotMatch(projectTopic(p), /undefined|null/)
  }
  // A project without a topic falls back to its platform, never to "undefined".
  assert.equal(projectTopic({ platform: 'web' }), 'web app')
  assert.equal(projectTopic({}), 'software')
})

test('a public link is shown only while it is marked live, and every link says its state', () => {
  for (const p of projects) {
    if (p.liveUrl) {
      assert.ok(['live', 'paused', 'offline'].includes(p.liveStatus), `${p.id}.liveStatus`)
      assert.match(p.liveChecked || '', /^\d{4}-\d{2}-\d{2}$/, `${p.id}.liveChecked`)
    }
    assert.equal(liveLink(p), p.liveStatus === 'live' ? p.liveUrl : null, p.id)
    if (p.walkthrough) assert.ok(existsSync(new URL(`../../public${p.walkthrough}`, import.meta.url)), `${p.id}.walkthrough file missing`)
  }
})

test('portfolio counts add up and separate client, team and personal work', () => {
  const s = portfolioStats()
  assert.equal(s.entries, projects.length)
  assert.equal(s.client + s.team + s.personal, s.entries)
  assert.equal(getProject('experiments').kind, 'personal')
  // The owner's own products are not client work.
  for (const id of ['bazaartop', 'velocity']) assert.equal(getProject(id).kind, 'personal', id)
  for (const c of s.categories) assert.equal(c.count, projects.filter((p) => p.categories.includes(c.id)).length)
})

test('featured summaries are complete sentences', () => {
  for (const p of featured) assert.match(p.summary, /^[A-Z].*\.$/, p.id)
})

test('supporting content is present', () => {
  assert.ok(faqs.length >= 5)
  assert.equal(steps.length, 5)
  assert.ok(toolbox.length >= 6)
  assert.equal(verifyChecks.length, 5)
  assert.equal(protections.length, 6)
  assert.equal(experience.filter((e) => e.current).length, 1)
})
