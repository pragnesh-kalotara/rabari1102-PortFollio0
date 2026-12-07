// Analytics must name traffic sources honestly and never carry personal data.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { sourceOf } from '../../src/lib/track.js'

test('referrers are reduced to a source label', () => {
  assert.equal(sourceOf('https://www.google.co.in/'), 'google')
  assert.equal(sourceOf('https://www.bing.com/search?q=x'), 'bing')
  assert.equal(sourceOf('https://chatgpt.com/'), 'chatgpt')
  assert.equal(sourceOf('https://www.perplexity.ai/search/abc'), 'perplexity')
  assert.equal(sourceOf('https://claude.ai/chat/1'), 'claude')
  assert.equal(sourceOf('https://gemini.google.com/app'), 'gemini')
  assert.equal(sourceOf('https://copilot.microsoft.com/'), 'copilot')
  assert.equal(sourceOf('https://www.linkedin.com/feed/'), 'linkedin')
  assert.equal(sourceOf('https://example.org/blog'), 'other')
  assert.equal(sourceOf('https://www.thepragnesh.in/work', 'www.thepragnesh.in'), 'internal')
})

test('no referrer is "direct", never assumed to be AI', () => {
  assert.equal(sourceOf(''), 'direct')
  assert.equal(sourceOf(undefined), 'direct')
  assert.equal(sourceOf('not a url'), 'other')
})

test('contact events never include what the visitor typed', () => {
  const src = readFileSync(new URL('../../src/components/Contact.jsx', import.meta.url), 'utf8')
  for (const m of src.matchAll(/track\('[a-z_]+',\s*(\{[^}]*\})/g)) {
    assert.doesNotMatch(m[1], /form\.(name|reach|message)|profile\.(email|phone)|\breach\b|\bmessage\b/, `personal data in ${m[0]}`)
  }
  for (const e of ['contact_started', 'contact_submitted', 'contact_success']) assert.ok(src.includes(`'${e}'`), e)
})
