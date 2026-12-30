// Guards the proof: what is finished, what needs the internet, who owns what, and which links a
// visitor can open. Each fact has one source in src/data/projects.js; these tests read every text on
// the site, so a page that says something else by hand fails here.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  caseAction,
  existingProducts,
  getProject,
  liveLink,
  projects,
  statusLine,
  statusOf,
  statusText,
  usingIt,
  windowsStorage,
} from '../../src/data/projects.js'
import { landings, landingPath } from '../../src/data/landing.js'
import { services } from '../../src/data/services.js'
import { faqGroups } from '../../src/data/faq.js'
import { homeFaqs } from '../../src/data/home-faqs.js'
import * as cinema from '../../src/data/cinema.js'
import * as site from '../../src/data/site.js'
import { posts } from '../../src/data/posts.js'
import { allPaths, metaFor } from '../../src/seo/routes.js'

// Every sentence the site can show, with where it comes from.
const strings = (value, at) => {
  if (typeof value === 'string') return [[at, value]]
  return value && typeof value === 'object' ? Object.entries(value).flatMap(([k, v]) => strings(v, `${at}.${k}`)) : []
}
const sources = {
  landings,
  projects,
  services,
  faqGroups,
  homeFaqs,
  cinema: { ...cinema },
  site: { ...site },
  posts,
  meta: allPaths().map((p) => metaFor(p).description),
}
const everything = Object.entries(sources).flatMap(([name, value]) => strings(value, name))
const sentences = everything.flatMap(([at, text]) => text.split(/(?<=[.?!])\s+/).map((s) => [at, s]))

test('nothing says that PharmaDesk, or all my Windows software, works without internet', () => {
  // GenzKRP is the one that keeps its working data on the PC; the pharmacy app needs a connection.
  const claim =
    /\b(works?|working|runs?|running|bills?|billing|keeps?)\b[^.?!]{0,40}\b(offline|without (the )?internet|when the internet (does not|is down|stops))/i
  const honest = /cannot|does not|not in its|would need|separate design|designed per project|PWA|\?$/i
  for (const [at, s] of sentences) if (claim.test(s)) assert.match(s, honest, `${at}: ${s}`)
  assert.match(windowsStorage, /current version of PharmaDesk requires internet for billing/)
  assert.match(statusText('pharmadesk', 'Internet'), /^Needed for billing/)
  for (const path of ['/services/desktop-software-development', '/solutions/pharmacy-management-software'])
    assert.match(
      JSON.stringify(landings.find((l) => landingPath(l) === path)),
      /requires internet for billing|billing needs an internet connection|cannot bill without internet/,
      path,
    )
})

test('a release that has not happened is never reported as done', () => {
  assert.equal(statusLine('tripkoz', 'Android app'), 'The TripKoz Android app is not on the Play Store yet.')
  for (const [at, s] of sentences) {
    if (s.endsWith('?')) continue
    if (/TripKoz/.test(s) && /Play Store/i.test(s)) assert.match(s, /not on the Play Store yet/, `${at}: ${s}`)
    if (/Vidyalay/.test(s) && /Android/.test(s)) assert.match(s, /in development|design system|being built/i, `${at}: ${s}`)
    if (/Velocity/.test(s) && /launch/i.test(s)) assert.match(s, /pre-launch|before launch|not (been )?launched|has not launched/i, `${at}: ${s}`)
  }
})

test('the state of a public site follows liveStatus everywhere', () => {
  for (const p of projects.filter((x) => x.liveUrl)) {
    const row = statusOf(p).find(([part]) => part === 'Public site')
    if (liveLink(p)) assert.equal(row, undefined, p.id)
    else assert.match(row[1], p.liveStatus === 'paused' ? /paused/ : /offline/, p.id)
  }
  // An address that does not open is not printed anywhere, not even as text.
  for (const p of projects.filter((x) => x.liveUrl && !liveLink(x))) {
    const host = new URL(p.liveUrl).host
    for (const [at, s] of sentences) if (!at.endsWith('.liveUrl')) assert.ok(!s.includes(host), `${at}: ${s}`)
  }
})

test('using an existing product is kept apart from owning custom work', () => {
  const products = projects.filter((p) => p.product)
  assert.deepEqual(products.map((p) => p.id).sort(), ['genzkrp', 'pharmadesk', 'tripkoz'])
  for (const p of products) {
    assert.ok(existingProducts.includes(p.title), p.id)
    assert.match(usingIt(p), /separate agreement/)
    assert.ok(
      statusOf(p).some(([part]) => part === 'Using it'),
      p.id,
    )
  }
  // Wherever the site promises full ownership, it says for what.
  for (const [at, s] of sentences)
    if (/^You (do|own)[^.]*\b(fully|everything|all of it)\b/i.test(s)) assert.match(s, /build for you|made for your project|built for you/i, `${at}: ${s}`)
  const code = faqGroups.flatMap((g) => g.items).find((f) => /owns the source code/i.test(f.q))
  assert.ok(code.a.includes(existingProducts))
})

test('the public code is exactly the three verified repositories', () => {
  assert.deepEqual(
    getProject('experiments').links.map((x) => [x.name, x.url]),
    [
      ['DataPilot', 'https://github.com/pragnesh-kalotara/DataPilot'],
      ['TelemetryOS', 'https://github.com/pragnesh-kalotara/TelemetryOS'],
      ['VoxDesk', 'https://github.com/pragnesh-kalotara/voxdesk'],
    ],
  )
  // Any other repository would be a private client's, or one that does not exist.
  const allowed = new Set(getProject('experiments').links.map((x) => x.url))
  for (const [at, s] of everything) for (const [url] of s.matchAll(/https:\/\/github\.com\/[\w-]+\/[\w.-]+/g)) assert.ok(allowed.has(url), `${at}: ${url}`)
})

test('every case study ends with a step that can really be taken', () => {
  for (const p of projects) {
    const a = caseAction(p)
    for (const key of ['label', 'text', 'about']) assert.ok(a[key], `${p.id}.${key}`)
    assert.ok(a.label.length <= 60, `${p.id}: "${a.label}" is long for a button`)
    // A former employer's product is not mine to demonstrate.
    if (p.kind === 'team') assert.doesNotMatch(`${a.label} ${a.about}`, /walkthrough|demo/i, p.id)
    // Nobody is promised a client's private data.
    if (p.kind === 'freelance') assert.match(a.text, /If I cannot show this one/, p.id)
  }
  assert.equal(new Set(projects.map((p) => caseAction(p).about)).size, projects.length, 'the enquiry has to name the project')
})

test('drawn previews never pass as screenshots', () => {
  // Only these pictures show the running software. Adding one here is a statement of fact.
  const screenshots = [
    'tripkoz',
    'vidyalay',
    'aarav-hospital',
    'genzkrp',
    'allmarc',
    'president-hotel',
    'aapnu-kathiyawad',
    'vadwala-dham',
    'pharmadesk',
    'aurra-green',
    'kirana-desk',
  ]
  assert.deepEqual(
    projects
      .filter((p) => p.image && p.imageKind !== 'illustration')
      .map((p) => p.id)
      .sort(),
    screenshots.sort(),
  )
  // Large covers carry the label on the picture itself, and every one of them in its alternative text.
  const cover = readFileSync(new URL('../../src/components/ProjectCover.jsx', import.meta.url), 'utf8')
  assert.match(cover, /imageKind === 'illustration' && <span className="cover-note">Interface preview<\/span>/)
  assert.match(cover, /interface preview drawn from the project's features/)
})
