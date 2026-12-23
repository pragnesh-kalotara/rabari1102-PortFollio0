// The quick search: what it knows, and what it puts first.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { prepare, search, wordsOf } from '../../src/lib/search.js'
import { askMe, searchIndex } from '../../src/data/search-index.js'
import { landingPath, landings } from '../../src/data/landing.js'
import { projects } from '../../src/data/projects.js'
import { profile } from '../../src/data/site.js'
import { allPaths } from '../../src/seo/routes.js'

const index = prepare(searchIndex)
const at = (e) => e.to || e.href
const find = (text) => search(index, text).found.map(at)

const AHMEDABAD = '/hire/freelance-developer-ahmedabad'
const REMOTE = '/hire/remote-developer-india'
const API = '/services/api-development'
const BOOKING = '/services/appointment-booking-system-development'

test('the questions people ask lead to the right pages first', () => {
  const rows = [
    [
      ['freelancer', 'freelance', 'hire me'],
      [AHMEDABAD, REMOTE],
    ],
    [['node.js', 'nodejs', 'nestjs'], [API]],
    [
      ['pharmacy', 'billing', 'pharmadesk'],
      ['/work/pharmadesk', '/solutions/pharmacy-management-software'],
    ],
    [
      ['clinic', 'appointment', 'vedhasaya'],
      [BOOKING, '/work/vedhasaya'],
    ],
    [
      ['school bus', 'gps', 'tripkoz'],
      ['/solutions/school-bus-tracking-software', '/work/tripkoz'],
    ],
    [['ahmedabad', 'local developer'], [AHMEDABAD]],
  ]
  for (const [questions, pages] of rows) for (const q of questions) assert.deepEqual(find(q).slice(0, pages.length).sort(), [...pages].sort(), q)
  // A product's own name puts the product before the page about its trade.
  for (const id of ['pharmadesk', 'vedhasaya', 'tripkoz']) assert.equal(find(id)[0], `/work/${id}`)
})

test('capitals, accents, punctuation, spacing and plurals make no difference', () => {
  const same = [
    ['node.js', 'nodejs', 'Node.js', 'NODE JS', 'node-js', '  node   js ', 'node_js!!', '“Node.js”?'],
    ['e-commerce', 'ecommerce', 'E Commerce', 'E-COMMERCE'],
    ['cafe', 'café', 'CAFÉ', 'cafe\u0301'],
    ['school bus', 'School-Bus', 'school  bus.', 'SCHOOLBUS'],
    ['clinic', 'clinics', 'Clinics?'],
    ['pharmacy', 'pharmacies'],
    ['hire me', 'Hire me!', 'hire, me'],
    ['resume', 'résumé'],
    ['ai & automation', 'AI and automation', 'ai/automation'],
  ]
  for (const [first, ...others] of same) {
    assert.ok(find(first).length, first)
    for (const o of others) assert.deepEqual(find(o), find(first), `${o} = ${first}`)
  }
  // Punctuation that is part of a name keeps two names apart.
  assert.deepEqual([wordsOf('C++'), wordsOf('C#'), wordsOf('C')], [['cpp'], ['csharp'], ['c']])
})

test('the city is found under every way of writing it', () => {
  for (const city of ['Ahmedabad', 'Amdavad', 'Ahemdabad', 'Ahmadabad', 'અમદાવાદ', 'अहमदाबाद', 'gandhinagar', 'Surat', 'gujarat'])
    assert.equal(find(city)[0], AHMEDABAD, city)
})

test('whole sentences work', () => {
  const first = {
    'I need a website for my hotel': '/work/president-hotel',
    'how much does it cost?': '/faq',
    'who owns the source code': '/faq',
    'clinic booking app': BOOKING,
    'hire a node developer': API,
    'react developer': '/services/frontend-development',
    'freelance web developer': '/services/website-development',
    'app developer': '/services/mobile-app-development',
    'school erp software': '/solutions/school-management-software',
    'restaurant billing software': '/solutions/restaurant-pos-software',
    'software developer in india': REMOTE,
  }
  for (const [q, page] of Object.entries(first)) assert.equal(find(q)[0], page, q)
})

test('results are already useful while a word is being typed', () => {
  for (const q of ['pharm', 'pharma', 'pharmac']) assert.ok(find(q).slice(0, 2).includes('/solutions/pharmacy-management-software'), q)
  for (const q of ['ahm', 'freel', 'hire m', 'local dev']) assert.equal(find(q)[0], AHMEDABAD, q)
  assert.equal(find('school b')[0], '/solutions/school-bus-tracking-software')
  assert.equal(find('desk').includes('/work/pharmadesk'), true, 'the end of a name')
})

test('every page is in the search once, under a name that finds it', () => {
  const listed = searchIndex.filter((e) => e.to && !e.to.includes('#')).map((e) => e.to)
  assert.deepEqual([...listed].sort(), allPaths().sort(), 'add the page (or article) to src/data/search-index.js')
  assert.equal(new Set(searchIndex.map(at)).size, searchIndex.length)
  assert.equal(new Set(searchIndex.map((e) => e.label)).size, searchIndex.length)
  for (const e of searchIndex) assert.equal(find(e.label)[0], at(e), e.label)
})

test('every tool, trade and task of a project or service page leads to it', () => {
  const missing = []
  const check = (page, words) => words.forEach((w) => !find(w).includes(page) && missing.push(`${w} → ${page}`))
  for (const p of projects) check(`/work/${p.id}`, [...Object.values(p.stack).flat(), ...p.sector.split(' · '), p.topic, p.id, p.title])
  for (const l of landings) check(landingPath(l), [...l.stack.flatMap((t) => t.split(/ or | \/ | \(/)), l.crumb])
  assert.deepEqual(missing, [])
})

test('a name I do not work with leads to the page that says so', () => {
  for (const [name, page] of [
    ['WordPress', '/services/website-development'],
    ['Wix', '/services/website-development'],
    ['Shopify', '/services/ecommerce-website-development'],
    ['WooCommerce', '/services/ecommerce-website-development'],
    ['Magento', '/services/ecommerce-website-development'],
    ['Flutter', '/services/android-app-development'],
    ['React Native', '/services/android-app-development'],
  ]) {
    assert.ok(find(name).slice(0, 2).includes(page), name)
    const { limits = [], faqs = [] } = landings.find((l) => landingPath(l) === page)
    assert.match(JSON.stringify([limits, faqs]), new RegExp(`(No|instead of)[^"]*${name}`), `${page} no longer mentions ${name}`)
  }
})

test('unknown terms find nothing, and the contact options take over', () => {
  for (const q of ['zebra', 'xyzzy', 'blockchain casino', 'c++', 'salary', '日本語', '🦓 zebra', '0000000', 'a'.repeat(5000)]) {
    const r = search(index, q)
    assert.deepEqual([r.asked, r.found, r.close], [true, [], []], q)
  }
  // The brief comes first: it stays on the site, so Enter never opens another app unasked.
  assert.deepEqual(askMe.map(at), ['/contact#brief', `https://wa.me/${profile.whatsapp}`, `mailto:${profile.email}`, profile.phoneHref])
})

test('when only a part of the question is known, the closest pages are offered', () => {
  const r = search(index, 'blockchain developer in Ahmedabad')
  assert.deepEqual(r.found, [])
  assert.equal(at(r.close[0]), AHMEDABAD)
  assert.ok(r.close.length <= 3)
  // A single letter or digit, or a word that fits half of the site, is no reason to suggest anything.
  assert.deepEqual(search(index, 'blockchain 1 x').close, [])
  assert.deepEqual(search(index, 'blockchain developer').close, [])
})

test('only spaces or punctuation is no question', () => {
  for (const q of ['', '   ', '?!', '...', '—', '\t\n']) assert.deepEqual(search(index, q), { asked: false, found: [], close: [] }, JSON.stringify(q))
})
