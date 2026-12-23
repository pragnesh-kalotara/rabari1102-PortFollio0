import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  LIMITS,
  LINK_LIMIT,
  briefText,
  chatLink,
  fitsInLink,
  isEmail,
  isPhone,
  mailLink,
  onPendingBrief,
  setPendingBrief,
  takePendingBrief,
  validateBrief,
} from '../../src/lib/brief.js'
import { profile } from '../../src/data/site.js'

const good = { name: 'Priya Shah', reach: 'priya@example.com', type: '', timeline: '', message: 'We need a booking system for three clinics.' }

test('a complete brief has no errors', () => {
  assert.deepEqual(validateBrief(good), {})
})

test('name, contact and message are required', () => {
  const e = validateBrief({ ...good, name: '  ', reach: '', message: '' })
  assert.deepEqual(Object.keys(e).sort(), ['message', 'name', 'reach'])
})

test('the contact field accepts an email address or a phone number, nothing else', () => {
  for (const ok of ['a@b.co', 'first.last+tag@sub.example.org', '+91 74360 61528', '07436061528', '(079) 2658-1234']) {
    assert.deepEqual(validateBrief({ ...good, reach: ok }), {}, ok)
  }
  for (const bad of ['priya', 'priya@', '@example.com', 'a@b', '12345', 'call me maybe', '+91 74360 61528 99999 00000']) {
    assert.ok(validateBrief({ ...good, reach: bad }).reach, bad)
  }
  assert.equal(isEmail('a@b.co'), true)
  assert.equal(isPhone('a@b.co'), false)
})

test('phone numbers are accepted the way people write them around the world', () => {
  for (const ok of [
    '+44 (0)20 7946 0958',
    '+1 (415) 555-0132',
    '06.12.34.56.78', // France
    '030/901820', // Germany
    '00971 50 123 4567',
    '\u202a+91 98765 43210\u202c', // copied out of WhatsApp, with invisible direction marks
    '+91\u00a098765\u201143210', // no-break space and no-break hyphen
    '\uff0b91 98765 43210', // full-width plus
    '\u0aef\u0aee\u0aed\u0aec\u0aeb \u0aea\u0ae9\u0ae8\u0ae7\u0ae6', // Gujarati digits
  ]) {
    assert.equal(isPhone(ok), true, JSON.stringify(ok))
  }
  for (const bad of ['123456', '1234567890123456', '+91 98765 4321O', '++', '...', '98765 43210 (Priya)']) assert.equal(isPhone(bad), false, bad)
  assert.equal(isEmail('\u200eना‍म@example.com '), true)
})

test('a brief is one plain message, and empty lines are left out', () => {
  assert.equal(
    briefText({ ...good, type: 'Website', timeline: 'Just exploring' }, 'API & backend'),
    "Hi Pragnesh, I'm Priya Shah.\nAbout: API & backend\nProject: Website\nTimeline: Just exploring\nReach me at: priya@example.com\n\nWe need a booking system for three clinics.",
  )
  assert.equal(briefText({ message: ' Only this. ' }), 'Only this.')
  assert.equal(briefText({}), '')
  assert.equal(briefText({ name: ' ', reach: '', message: '\n' }), '')
})

test('links are made from the shared contact details and carry the brief word for word', () => {
  assert.equal(chatLink(), `https://wa.me/${profile.whatsapp}`)
  assert.equal(mailLink(), `mailto:${profile.email}?subject=Project%20enquiry`)
  const text = 'ગુજરાતી & हिन्दी 🏥\n50% #1 + "ok"?'
  assert.equal(new URL(chatLink(text)).searchParams.get('text'), text)
  // Mail links use the line ending email itself uses.
  assert.equal(new URL(mailLink(text)).searchParams.get('body'), text.replace('\n', '\r\n'))
  // Half an emoji would make the whole link fail.
  assert.doesNotThrow(() => chatLink(briefText({ message: 'cut off in the middle of \ud83c' })))
})

test('a link is only used while every step on the way can carry it', () => {
  const link = (n, letter = 'a') => chatLink(letter.repeat(n))
  assert.equal(fitsInLink(link(1900), false), true)
  assert.equal(fitsInLink(link(2100), false), false)
  assert.equal(fitsInLink(link(2100), true), true)
  // The limit is on the finished link: one Gujarati letter takes nine characters of it.
  assert.equal(fitsInLink(link(300, 'ક'), false), false)
  assert.equal(fitsInLink(link(300, 'ક'), true), true)
  // Windows refuses longer links to apps, web servers longer addresses.
  assert.ok(LINK_LIMIT.mouse <= 2048 && LINK_LIMIT.touch <= 8000)
})

test('length limits are enforced', () => {
  assert.ok(validateBrief({ ...good, name: 'x'.repeat(LIMITS.name + 1) }).name)
  assert.ok(validateBrief({ ...good, message: 'x'.repeat(LIMITS.message + 1) }).message)
  assert.ok(validateBrief({ ...good, message: 'too short' }).message)
})

test('a draft from a service page is delivered once', () => {
  let calls = 0
  const off = onPendingBrief(() => calls++)
  setPendingBrief({ brief: 'Estimate…', type: 'Mobile app' })
  assert.equal(calls, 1)
  assert.deepEqual(takePendingBrief(), { brief: 'Estimate…', type: 'Mobile app' })
  assert.equal(takePendingBrief(), null)
  off()
  setPendingBrief({ brief: 'again' })
  assert.equal(calls, 1)
  takePendingBrief()
})
