// /technologies names every tool of the site once, next to work that really used it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { alsoKnown, isListed, technologies } from '../../src/data/technologies.js'
import { toolbelt, universeTools } from '../../src/data/cinema.js'
import { experience } from '../../src/data/experience.js'
import { projects } from '../../src/data/projects.js'
import { marqueeWords } from '../../src/data/site.js'

const all = technologies.flatMap((g) => g.items)

test('every tool named by a project, a job or the home page is on the technologies page', () => {
  const named = [
    ...projects.flatMap((p) => Object.values(p.stack).flat()),
    ...experience.flatMap((e) => e.technologies),
    ...universeTools.map((t) => t.name),
    ...toolbelt,
    ...marqueeWords,
  ]
  assert.deepEqual(
    [...new Set(named)].filter((n) => !isListed(n)),
    [],
    'add it to src/data/technologies.js',
  )
})

test('a technology is listed once', () => {
  const names = [...all.map((t) => t.name), ...alsoKnown.flatMap((g) => g.items)]
  assert.equal(new Set(names).size, names.length)
})

test('each technology shows where it was used; the ones that cannot are listed apart', () => {
  for (const t of all) assert.ok(t.projects.length || t.jobs.length, `${t.name} has no project or job: move it to alsoKnown`)
  const inUse = new Set(projects.flatMap((p) => Object.values(p.stack).flat()).concat(experience.flatMap((e) => e.technologies)))
  for (const n of alsoKnown.flatMap((g) => g.items)) assert.ok(!inUse.has(n), `${n} is in use now: move it to a group`)
})

test('no page or script links to a CV', () => {
  const src = new URL('../../src/', import.meta.url)
  for (const f of readdirSync(src, { recursive: true }).filter((f) => /\.jsx?$/.test(f)))
    assert.doesNotMatch(readFileSync(new URL(f.replaceAll('\\', '/'), src), 'utf8'), /drive\.google\.com|profile\.resume|résumé|\bthe CV\b/i, f)
})
