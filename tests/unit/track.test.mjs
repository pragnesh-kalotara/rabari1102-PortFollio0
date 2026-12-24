// Events may say what happened and on which page of this site, and nothing else.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { PAGES, track, trackPage } from '../../src/lib/track.js'
import { allPaths } from '../../src/seo/routes.js'

// A browser tab with an analytics tool in it.
function visit(pathname, search = '') {
  const stored = new Map()
  globalThis.window = { location: { pathname, search, href: `https://www.thepragnesh.in${pathname}${search}`, hostname: 'www.thepragnesh.in' }, dataLayer: [] }
  globalThis.sessionStorage = { getItem: (k) => stored.get(k) ?? null, setItem: (k, v) => stored.set(k, v) }
  return { events: window.dataLayer, stored }
}

test('an event is its name and addresses of pages on this site', () => {
  const { events } = visit('/services/api-development', '?utm_source=letter&email=priya@example.com')
  trackPage('/services/api-development')
  window.location.pathname = '/contact'
  track('contact_started', { from: '/services/api-development' })
  assert.deepEqual(events, [
    { event: 'service_view', page_path: '/services/api-development', landing_page: '/services/api-development' },
    { event: 'contact_started', page_path: '/contact', landing_page: '/services/api-development', from: '/services/api-development' },
  ])
})

test('anything else is dropped, whoever passes it', () => {
  const { events } = visit('/contact')
  track('contact_started', {
    name: 'Priya Shah',
    email: 'priya@example.com',
    phone: '+91 98765 43210',
    message: 'We need a booking system.',
    project_type: 'Website',
    link: 'https://wa.me/910000000000?text=We%20need',
    from: 'https://www.example.com/?q=priya',
  })
  track('contact_started', { from: '/services/api-development?email=priya@example.com' })
  track('priya@example.com')
  track('made_up_event')
  assert.deepEqual(events, [
    { event: 'contact_started', page_path: '/contact', landing_page: '/contact' },
    { event: 'contact_started', page_path: '/contact', landing_page: '/contact' },
  ])
})

test('the list of pages an event may name is the real list of pages', () => {
  assert.deepEqual([...PAGES].sort(), allPaths().sort(), 'a page is missing from PAGES in src/lib/track.js, or no longer exists')
})

test('an address that is not a page of the site is never repeated', () => {
  const { events, stored } = visit('/9876543210/priya@example.com')
  track('whatsapp_click')
  assert.deepEqual(events, [{ event: 'whatsapp_click' }])
  assert.equal(stored.size, 0)
})

test('without an analytics tool nothing is sent and nothing is stored', () => {
  const { stored } = visit('/contact')
  delete window.dataLayer
  track('contact_started')
  assert.equal(stored.size, 0)
})

test('interest, enquiries received and good enquiries are not mixed up', () => {
  const form = readFileSync(new URL('../../src/components/contact/BriefForm.jsx', import.meta.url), 'utf8')
  // Success is reported once, and only right after the form service has confirmed the delivery.
  assert.equal(form.match(/'contact_success'/g).length, 1)
  assert.match(form, /if \(!res\.ok \|\| !data\.success\) throw new Error\('rejected'\)\n\s+event\('contact_success'\)/)
  // Opening a draft is only that.
  assert.match(form, /event\('whatsapp_draft_opened'\)/)
})

test('no component talks to an analytics or error-reporting tool directly', () => {
  const src = new URL('../../src/', import.meta.url)
  for (const file of readdirSync(src, { recursive: true })) {
    if (!/\.jsx?$/.test(file) || file.replace(/\\/g, '/') === 'lib/track.js') continue
    const code = readFileSync(new URL(file.replace(/\\/g, '/'), src), 'utf8')
    assert.doesNotMatch(code, /\bgtag\(|\bdataLayer\b|\bwindow\.va\b|sendBeacon|sentry|reportError/i, file)
  }
})
