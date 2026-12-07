// Guards the public professional facts: one source, computed honestly, never stale.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { experience, employmentSpans, experienceYears } from '../../src/data/experience.js'
import { SITE_URL, isAvailable, profile } from '../../src/data/site.js'
import { portfolioStats, projects } from '../../src/data/projects.js'
import { landings } from '../../src/data/landing.js'
import { jsonLd, metaFor } from '../../src/seo/routes.js'

const DAY = 864e5

test('experience merges overlapping jobs and skips gaps', () => {
  const spans = employmentSpans(Date.parse('2026-12-07'))
  for (let i = 1; i < spans.length; i++) assert.ok(spans[i][0] > spans[i - 1][1], 'spans must not overlap after merging')
  // Jan 2023 → 15 Dec 2025, then 15 Jan 2026 → 7 Dec 2026: about 3.85 years, shown as 3.8.
  assert.equal(experienceYears(Date.parse('2026-12-07')), 3.8)
  // Counting from the first day without gaps would say 3.9: the site must not.
  assert.ok(experienceYears(Date.parse('2026-12-07')) < (Date.parse('2026-12-07') - Date.UTC(2023, 0, 1)) / (365.25 * DAY))
})

test('every job period can be read and exactly one job is current', () => {
  assert.equal(experience.filter((e) => e.current).length, 1)
  for (const e of experience) assert.match(e.period, /^(\d{1,2} )?[A-Z][a-z]{2} \d{4} – ((\d{1,2} )?[A-Z][a-z]{2} \d{4}|Present)$/, e.company)
  assert.equal(profile.yearsExperience, String(experienceYears()))
})

test('availability disappears after its date', () => {
  if (!profile.available) return
  assert.match(profile.availableUntil, /^\d{4}-\d{2}-\d{2}$/, 'availableUntil must be set when available is true')
  const end = Date.parse(`${profile.availableUntil}T12:00:00+05:30`)
  assert.equal(isAvailable(end), true)
  assert.equal(isAvailable(end + 2 * DAY), false)
})

test('live demo claims are dated, and only "live" links are published', () => {
  for (const p of projects) {
    if (!p.liveUrl) continue
    assert.ok(['live', 'paused', 'offline'].includes(p.liveStatus), `${p.id}: liveStatus`)
    assert.match(p.liveChecked || '', /^\d{4}-\d{2}-\d{2}$/, `${p.id}: liveChecked`)
  }
  const llms = readFileSync(new URL('../../public/llms-full.txt', import.meta.url), 'utf8')
  for (const p of projects.filter((x) => x.liveUrl && x.liveStatus !== 'live')) assert.ok(!llms.includes(p.liveUrl), `${p.id}: a non-working demo is advertised`)
})

test('the AI fact files state the same facts as the pages', () => {
  const llms = readFileSync(new URL('../../public/llms.txt', import.meta.url), 'utf8')
  const stats = portfolioStats()
  assert.ok(llms.includes(`${profile.yearsExperience} years`), 'years of experience')
  assert.ok(llms.includes(`${stats.entries} portfolio entries`), 'entry count')
  assert.ok(llms.includes(`${stats.client} solo client projects`), 'client count')
  assert.ok(llms.includes(profile.linkedin) && llms.includes(profile.github), 'profiles')
  assert.ok(metaFor('/work').description.includes(`${stats.entries} portfolio entries`))
  for (const l of landings) assert.ok(llms.includes(`${SITE_URL}/${l.section}/${l.slug}`), `${l.slug} missing from llms.txt`)
})

test('the Person entity is consistent and only links verified profiles', () => {
  const person = jsonLd(metaFor('/about'))['@graph'].find((n) => n['@type'] === 'Person')
  assert.equal(person.name, profile.name)
  assert.equal(person['@id'], `${SITE_URL}/#pragnesh`)
  assert.deepEqual(person.sameAs, [profile.linkedin, profile.github])
  assert.ok(person.image.url.startsWith(SITE_URL))
  assert.equal(person.worksFor?.name, experience.find((e) => e.current).company)
  // Employment and freelance are separate facts: no employer is credited with the freelance work.
  for (const p of projects.filter((x) => x.kind !== 'team')) {
    const work = jsonLd(metaFor(`/work/${p.id}`))['@graph'].find((n) => n['@type'] === 'CreativeWork')
    assert.ok(work.creator && !work.contributor, `${p.id} is solo work`)
  }
  for (const p of projects.filter((x) => x.kind === 'team')) {
    const work = jsonLd(metaFor(`/work/${p.id}`))['@graph'].find((n) => n['@type'] === 'CreativeWork')
    assert.ok(work.contributor && !work.creator, `${p.id} is team work: never claimed as solo`)
  }
})
