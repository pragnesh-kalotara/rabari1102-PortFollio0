// Guards the public professional facts: one source, computed honestly, never stale.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { experience, employmentSpans, experienceYears } from '../../src/data/experience.js'
import { SITE_URL, availabilityOn, isAvailable, profile } from '../../src/data/site.js'
import { BUILD_DAY, dayInIndia } from '../../src/lib/today.js'
import { portfolioStats, projects } from '../../src/data/projects.js'
import { landings } from '../../src/data/landing.js'
import { jsonLd, metaFor } from '../../src/seo/routes.js'

const DAY = 864e5
const MONTH = /\b20\d\d\b|January|February|March|April|May|June|July|August|September|October|November|December/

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
  // Counted on the day of the build, so every page, the metadata and the text files agree.
  assert.equal(profile.yearsExperience, String(experienceYears(Date.parse(BUILD_DAY))))
})

test('the availability line is true on any day, or has an end date', () => {
  if (!profile.available) return
  assert.equal(isAvailable(), true)
  if (profile.availableUntil) return assert.match(profile.availableUntil, /^\d{4}-\d{2}-\d{2}$/)
  // Without an end date it must not name a month or a year, or it would go stale.
  assert.doesNotMatch(profile.availability, MONTH)
  assert.deepEqual(availabilityOn('2030-01-01'), { open: true, text: profile.availability })
})

test('the day changes at midnight in India, wherever the visitor or the build is', () => {
  const at = (time) => dayInIndia(Date.parse(time))
  assert.equal(at('2026-12-31T23:59:59+05:30'), '2026-12-31')
  assert.equal(at('2027-01-01T00:00:00+05:30'), '2027-01-01')
  // The same second, written from London and New York.
  assert.equal(at('2026-12-31T18:29:59Z'), '2026-12-31')
  assert.equal(at('2026-12-31T13:30:00-05:00'), '2027-01-01')
  // A leap day and the first of a month, for good measure.
  assert.equal(at('2028-02-29T00:10:00+05:30'), '2028-02-29')
  assert.equal(at('2027-02-28T19:00:00Z'), '2027-03-01')
})

test('after the last day a dated availability line is neutral, without a stale month', () => {
  const note = {
    available: true,
    availability: 'Taking 2 new projects for March 2027',
    availableUntil: '2027-03-31',
    availabilityLater: profile.availabilityLater,
  }
  const last = Date.parse(`${note.availableUntil}T23:59:59+05:30`)
  assert.deepEqual(availabilityOn(dayInIndia(last), note), { open: true, text: note.availability })
  const next = availabilityOn(dayInIndia(last + 1000), note)
  assert.deepEqual(next, { open: false, text: profile.availabilityLater })
  assert.doesNotMatch(next.text, MONTH)
  assert.equal(availabilityOn('2027-03-01', { ...note, available: false }).text, profile.availabilityLater)
  // The month in the site's own text and the date it ends on belong together: changing one means changing both.
  if (!profile.availableUntil) return
  const month = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(profile.availableUntil))
  assert.ok(profile.availability.includes(month), `"${profile.availability}" ends in ${month}`)
})

test('live demo claims are dated, and only "live" links are published', () => {
  for (const p of projects) {
    if (!p.liveUrl) continue
    assert.ok(['live', 'paused', 'offline'].includes(p.liveStatus), `${p.id}: liveStatus`)
    assert.match(p.liveChecked || '', /^\d{4}-\d{2}-\d{2}$/, `${p.id}: liveChecked`)
  }
  const llms = readFileSync(new URL('../../public/llms-full.txt', import.meta.url), 'utf8')
  for (const p of projects.filter((x) => x.liveUrl && x.liveStatus !== 'live'))
    assert.ok(!llms.includes(p.liveUrl), `${p.id}: a non-working demo is advertised`)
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
