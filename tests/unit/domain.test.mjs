import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SITE, abs, jsonLd, metaFor } from '../../src/seo/routes.js'
import { groupCounts, groupOf, projects } from '../../src/data/projects.js'

const read = (f) => readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')

// Production answers on www and sends the bare domain there with a 308 (checked 2026-12-05).
// Canonicals that point at the bare domain would point every search engine at a redirect.
test('the canonical host is www, the one production serves', () => {
  assert.equal(SITE, 'https://www.thepragnesh.in')
  assert.equal(abs('/work'), 'https://www.thepragnesh.in/work')
  assert.ok(!JSON.stringify(jsonLd(metaFor('/'))).includes('https://thepragnesh.in'), 'structured data uses the bare domain')
})

test('the bare domain redirects permanently to www, keeping the path', () => {
  const { redirects = [] } = JSON.parse(read('vercel.json'))
  const r = redirects.find((x) => x.has?.some((h) => h.type === 'host' && h.value === 'thepragnesh.in'))
  assert.ok(r, 'no host redirect for thepragnesh.in')
  assert.equal(r.permanent, true)
  assert.equal(r.source, '/:path*')
  assert.equal(r.destination, `${SITE}/:path*`)
})

test('robots.txt and the static HTML shell name the canonical host', () => {
  assert.match(read('public/robots.txt'), new RegExp(`^Sitemap: ${SITE}/sitemap.xml$`, 'm'))
  assert.ok(!/https:\/\/thepragnesh\.in/.test(read('index.html')), 'index.html still names the bare domain')
})

test('client work is counted apart from own products and team work', () => {
  assert.equal(groupCounts.client + groupCounts.own + groupCounts.team, projects.length)
  // Experiments and own products never count as client projects.
  assert.equal(groupOf(projects.find((p) => p.id === 'experiments')), 'own')
  assert.equal(groupOf(projects.find((p) => p.id === 'velocity')), 'own')
  assert.ok(!/shipped/i.test(metaFor('/work').title), 'the work page title calls every entry shipped')
})

test('a site that is offline is not offered as a live link', () => {
  for (const p of projects) {
    if (p.offlineUrl) assert.equal(p.liveUrl, undefined, p.id)
    if (p.liveUrl) assert.match(p.liveUrl, /^https:\/\//, p.id)
  }
})
