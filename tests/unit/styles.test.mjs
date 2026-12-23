import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const dir = new URL('../../src/styles/', import.meta.url)
const sheets = readdirSync(dir).map((name) => [name, readFileSync(new URL(name, dir), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')])

// A scene waits, hidden, until the script says it has been reached (.is-live). If the script never
// arrives nobody says so, and `scripting: enabled` is still true: only .js on <html>, which
// index.html takes back in that case, keeps the scene from staying hidden for good. (A rule that only
// pauses an animation until then hides nothing.)
test('nothing waits hidden for a script that may never arrive', () => {
  const loose = []
  let waiting = 0
  for (const [name, css] of sheets)
    for (const [, selectors, rules] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g))
      for (const one of /^\s*animation-play-state: paused( !important)?;\s*$/.test(rules) ? [] : selectors.split(/,(?![^(]*\))/))
        if (one.includes(':not(.is-live)')) {
          waiting++
          if (!/(^|[\s(])\.js\b/.test(one)) loose.push(`${name}: ${one.trim()}`)
        }
  assert.ok(waiting > 20, `only ${waiting} rules found: has the class been renamed?`)
  assert.deepEqual(loose, [])
})
