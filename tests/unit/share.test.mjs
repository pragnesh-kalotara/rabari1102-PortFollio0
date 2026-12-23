// Guards the pictures shown when a link is shared: every page has one, and what is written on it is
// what the page says today.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { shareCards, shareFile, shareImage } from '../../src/seo/share.js'
import { allPaths, metaFor } from '../../src/seo/routes.js'
import { getProject, kindOf } from '../../src/data/projects.js'
import { profile } from '../../src/data/site.js'

const pub = new URL('../../public', import.meta.url)

test('every card belongs to a page and is drawn from its current words', () => {
  for (const [path, card] of Object.entries(shareCards)) {
    assert.ok(allPaths().includes(path), path)
    const file = new URL(`${pub}/share/${shareFile(card)}`)
    assert.ok(existsSync(file), `${path}: the words changed or the card is new; run "npm run share" and commit public/share`)
    // WhatsApp ignores a large picture.
    assert.ok(readFileSync(file).length < 300_000, `${path}: ${shareFile(card)} is too heavy for a link preview`)
  }
  const wanted = Object.values(shareCards).map(shareFile).sort()
  assert.deepEqual(readdirSync(new URL(`${pub}/share`)).sort(), wanted, 'public/share holds a card nobody uses; run "npm run share"')
})

test('pages without a card of their own keep the general one', () => {
  assert.equal(shareImage('/about').path, '/og.jpg')
  assert.equal(shareImage('/not-a-page').path, '/og.jpg')
  for (const path of allPaths()) {
    const image = shareImage(path)
    assert.ok(existsSync(new URL(`${pub}${image.path}`)), path)
    assert.ok(image.alt.length > 30 && !/[*]|undefined/.test(image.alt), `${path}: "${image.alt}"`)
  }
})

test('a card claims nothing its page does not', () => {
  for (const [path, card] of Object.entries(shareCards)) {
    const { project } = metaFor(path)
    if (!project) continue
    const status = JSON.stringify(project.status || [])
    if (/Solo client project/.test(card.foot)) assert.equal(kindOf(project).short, 'Solo client project', path)
    if (/My own/.test(card.foot)) assert.equal(project.kind, 'personal', path)
    if (/Not launched/.test(card.foot)) assert.match(status, /not (been )?launched|before launch|pre-launch/i, path)
    else assert.doesNotMatch(status, /not launched/i, `${path}: the card has to say it is not launched`)
  }
  for (const { name } of getProject('experiments').links) assert.ok(shareCards['/work/experiments'].sub.includes(name), name)
  for (const language of shareCards['/hire/freelance-developer-ahmedabad'].foot.split(' · ')) assert.ok(profile.languages.includes(language), language)
})
