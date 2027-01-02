// The contact flow, from the first screen to the draft that opens in WhatsApp. Everything here uses
// made-up details, and window.open is replaced before the page loads, so no message, call or email
// can leave the test.
import { expect, test } from '@playwright/test'
import { emailFor, profile } from '../../src/data/site.js'
import { briefText } from '../../src/lib/brief.js'
import { metaFor, paths, ready } from './helpers.js'

const WHATSAPP = `https://wa.me/${profile.whatsapp}`
const NAMES = { continue: 'Continue to WhatsApp', copy: 'Copy brief', copyOpen: 'Copy and open WhatsApp', email: 'Email instead' }

const filled = {
  name: 'Test Person',
  reach: 'test.person@example.com',
  message: 'A booking system for three clinics, with reminders.',
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.opened = []
    window.open = (...args) => {
      window.opened.push(args)
      return null
    }
  })
})
const opened = (page) => page.evaluate(() => window.opened)

async function openForm(page) {
  await page.goto('/contact')
  await ready(page)
  const form = page.getByRole('form', { name: 'Project brief' })
  await expect(form.getByLabel('Your name')).toBeEnabled()
  return form
}
async function fill(form, { name, reach, message }) {
  await form.getByLabel('Your name').fill(name)
  await form.getByLabel('Email or WhatsApp number').fill(reach)
  await form.getByLabel('The idea, in your own words').fill(message)
}
const click = (form, name) => form.getByRole(name === NAMES.email ? 'link' : 'button', { name, exact: true }).click()

// ── The first screen and the initial HTML ───────────────────────────────────

test('every page carries working WhatsApp, phone and email links in its initial HTML', async ({ request }) => {
  for (const path of [...paths, '/this-page-does-not-exist']) {
    const html = await (await request.get(path)).text()
    expect(html, path).toContain(`href="${WHATSAPP}"`)
    expect(html, path).toContain(`href="mailto:${emailFor(path)}`)
    // The home page has no footer: its closing shot offers WhatsApp and email.
    if (path !== '/') expect(html, path).toContain(`href="${profile.phoneHref}"`)
  }
})

for (const [width, height] of [
  [1440, 900],
  [1363, 768],
  [1366, 650],
  [1280, 600],
  [768, 1024],
  [430, 932],
  [390, 844],
  [360, 640],
]) {
  test(`${width}x${height}: every way to reach me is on the first screen, with JavaScript off`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, viewport: { width, height }, javaScriptEnabled: false })
    await page.goto('/contact')
    const now = page.locator('.contact-now')
    for (const [name, href] of [
      ['WhatsApp', WHATSAPP],
      [`Call ${profile.phone}`, profile.phoneHref],
      [`Email ${profile.email}`, `mailto:${profile.email}`],
      ['Jump to brief', '#brief'],
    ]) {
      const link = now.getByRole('link', { name, exact: true })
      await expect(link).toHaveAttribute('href', href)
      await expect(link).toBeInViewport({ ratio: 1 })
    }
    await now.getByRole('link', { name: 'Jump to brief' }).click()
    await expect(page.getByRole('form', { name: 'Project brief' }).getByText('This form has not loaded.')).toBeInViewport()
    await page.close()
  })
}

test('"Jump to brief" takes keyboard users to the first field', async ({ page }) => {
  await openForm(page)
  const jump = page.getByRole('link', { name: 'Jump to brief' })
  await jump.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/contact#brief')
  await page.keyboard.press('Tab')
  await expect(page.getByLabel('Your name')).toBeFocused()
  await expect(page.getByLabel('Your name')).toBeInViewport()
})

// ── Before, without and after JavaScript ────────────────────────────────────

test('the form in the HTML is switched off and has nowhere to submit to', async ({ request }) => {
  const html = await (await request.get('/contact')).text()
  const form = html.match(/<form[\s\S]*?<\/form>/)[0]
  expect(form.match(/<form[^>]*>/)[0]).toContain('method="dialog"')
  expect(form).not.toMatch(/\saction=/)
  expect(form.match(/<fieldset[^>]*>/)[0]).toContain('disabled=""')
  // Every control is inside that one switched-off group, and none has a name a URL could carry.
  expect(form.slice(0, form.indexOf('<fieldset'))).not.toMatch(/<(input|textarea|button|select)\b/)
  expect(form).not.toMatch(/<(input|textarea|button|select)\b[^>]*\sname=/)
})

test('while the script is on its way the form waits, offers direct links, and does not move when it starts', async ({ page }) => {
  let release
  const gate = new Promise((resolve) => (release = resolve))
  await page.route('**/assets/*.js', async (route) => {
    await gate
    await route.continue()
  })
  await page.addInitScript(() => {
    window.shift = 0
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) if (!e.hadRecentInput) window.shift += e.value
    }).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto('/contact#brief', { waitUntil: 'commit' })
  const form = page.getByRole('form', { name: 'Project brief' })
  await expect(form.getByLabel('Your name')).toBeDisabled()
  await expect(form.getByRole('button', { name: NAMES.continue })).toBeDisabled()
  await expect(form.getByText('This form has not loaded.')).toBeVisible()
  await expect(form.getByRole('link', { name: 'WhatsApp', exact: true })).toHaveAttribute('href', WHATSAPP)
  await expect(form.getByRole('link', { name: 'phone' })).toHaveAttribute('href', profile.phoneHref)
  await page.waitForFunction(() => document.fonts.status === 'loaded')

  // An impatient click on the switched-off button goes nowhere.
  await form.getByRole('button', { name: NAMES.continue }).click({ force: true })
  await expect(page).toHaveURL('/contact#brief')

  const layout = () =>
    page.evaluate(() =>
      [...document.querySelectorAll('#brief, #brief :is(p, label, input, textarea, button, a)')]
        .filter((el) => !el.closest('.is-waiting'))
        .map((el) => [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight]),
    )
  const before = await layout()
  release()
  await expect(form.getByLabel('Your name')).toBeEnabled()
  await expect(form.getByText('This form has not loaded.')).toBeHidden()
  expect(await layout()).toEqual(before)
  await page.waitForLoadState('networkidle')
  expect(await page.evaluate(() => window.shift)).toBeLessThan(0.01)
})

test('when the script never arrives, the notice stays and even a forced submit leaves the address alone', async ({ page }) => {
  await page.route('**/assets/*.js', (route) => route.abort())
  await page.goto('/contact')
  const form = page.getByRole('form', { name: 'Project brief' })
  await expect(form.getByText('This form has not loaded.')).toBeVisible({ timeout: 9000 })
  await page.evaluate(() => {
    const f = document.querySelector('form')
    f.querySelector('fieldset').disabled = false
    f.querySelector('#brief-name').value = 'Test Person'
    f.requestSubmit()
    f.querySelector('button[type="submit"]').click()
  })
  await page.waitForTimeout(300)
  await expect(page).toHaveURL('/contact')
})

test('if the app crashes, every direct way to reach me is still there', async ({ page }) => {
  await page.addInitScript(() => {
    Intl.DateTimeFormat = function () {
      throw new Error('a made-up crash')
    }
  })
  await page.goto('/contact')
  await expect(page.getByRole('heading', { level: 1, name: 'This page has stopped working.' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', WHATSAPP)
  await expect(page.getByRole('link', { name: 'Call' })).toHaveAttribute('href', profile.phoneHref)
  await expect(page.getByRole('link', { name: 'Email' })).toHaveAttribute('href', `mailto:${profile.email}`)
})

// ── Writing and handing over a brief ────────────────────────────────────────

test('the form says what will happen before anything happens', async ({ page }) => {
  const form = await openForm(page)
  await expect(form.getByText('Your message opens as a draft. Press Send in WhatsApp to deliver it.')).toBeVisible()
  await expect(form.getByText(/WhatsApp is a separate service, run by Meta/)).toBeVisible()
  await expect(form.getByRole('button', { name: NAMES.continue })).toHaveAccessibleDescription(
    /Press Send in WhatsApp to deliver it\. WhatsApp is a separate service/,
  )
  await expect(form.getByRole('link', { name: 'Read the privacy notice' })).toHaveAttribute('href', '/privacy')
})

test('an empty brief is explained, focused and goes nowhere, whichever button is pressed', async ({ page }) => {
  const form = await openForm(page)
  for (const name of [NAMES.continue, NAMES.copyOpen]) {
    await click(form, name)
    await expect(form.getByText('Please tell me your name.')).toBeVisible()
    await expect(form.getByText(/I need an email address or a WhatsApp number/)).toBeVisible()
    await expect(form.getByText('A line or two about the idea is enough to start.')).toBeVisible()
    await expect(form.getByLabel('Your name')).toBeFocused()
    await expect(form.getByRole('status')).toContainText('Please check the highlighted fields above.')
  }
  // Copying needs only the idea itself.
  await click(form, NAMES.copy)
  await expect(form.getByLabel('The idea, in your own words')).toBeFocused()
  await expect(form.getByText('Please tell me your name.')).toBeHidden()
  expect(await opened(page)).toEqual([])
})

const briefs = {
  'an email address': filled,
  'an international phone number': { ...filled, reach: '+44 (0)20 7946 0958' },
  'a number copied from WhatsApp, with its invisible marks': { ...filled, reach: '\u202a+971 50 123 4567\u202c' },
  Gujarati: { name: 'પરીક્ષણ નામ', reach: 'test@example.com', message: 'અમારે ત્રણ ક્લિનિક માટે ઓનલાઇન બુકિંગ જોઈએ છે.' },
  'Hindi, Arabic and emoji': { name: 'परीक्षण', reach: '+91 98765 43210', message: 'तीन क्लिनिक 🏥 के लिए बुकिंग\nنظام حجز للعيادات' },
  'characters that mean something in a link': { ...filled, message: 'Budget & scope? 50% now #1 + rest later = "ok" / <b>' },
}
for (const [what, brief] of Object.entries(briefs)) {
  test(`a brief with ${what} opens in WhatsApp as a draft, word for word`, async ({ page }) => {
    const sent = []
    page.on('request', (r) => !r.url().startsWith('http://127.0.0.1') && !r.url().startsWith('data:') && sent.push(r.url()))
    const form = await openForm(page)
    await fill(form, brief)
    await click(form, NAMES.continue)

    const [[url, target, features], ...more] = await opened(page)
    expect(more).toEqual([])
    expect(target).toBe('_blank')
    expect(features).toContain('noopener')
    expect(url.split('?')[0]).toBe(WHATSAPP)
    expect(new URL(url).searchParams.get('text')).toBe(briefText(brief))
    for (const part of Object.values(brief)) expect(new URL(url).searchParams.get('text')).toContain(part)

    await expect(form.getByRole('status')).toContainText('It reaches me only when you press Send there.')
    await expect(form.getByText(/has been sent/)).toHaveCount(0)
    // The brief is in the message, never in this site's own address or in a request of its own.
    await expect(page).toHaveURL('/contact')
    expect(sent).toEqual([])

    // A blocked pop-up can be opened again.
    await form.getByRole('button', { name: 'Nothing opened? Try again' }).click()
    expect((await opened(page))[1]).toEqual([url, target, features])
  })
}

test('a very long brief is copied instead of squeezed into a link, and the form says so first', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read'])
  const form = await openForm(page)
  const long = { ...filled, message: 'અમારે ત્રણ ક્લિનિક માટે ઓનલાઇન બુકિંગ જોઈએ છે. '.repeat(30).trim() }
  await fill(form, long)
  await expect(form.getByText(/too long for a link, so it is copied for you/)).toBeVisible()
  await click(form, NAMES.continue)
  expect(await opened(page)).toEqual([[WHATSAPP, '_blank', 'noopener']])
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(briefText(long))
  await expect(form.getByRole('status')).toContainText('Paste it into the chat, then press Send.')

  // The same for email: the letter opens addressed, and the text is on the clipboard.
  await click(form, NAMES.email)
  expect((await opened(page))[1]).toEqual([`mailto:${profile.email}?subject=Project%20enquiry`, '_self'])
  await expect(form.getByRole('status')).toContainText('too long for an email link, so it is copied')
})

test('on a phone, where the app takes the link directly, an ordinary long brief still goes along', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  await page.addInitScript(() => {
    window.opened = []
    window.open = (...args) => (window.opened.push(args), null)
  })
  const form = await openForm(page)
  const long = { ...filled, message: 'We want patients to book appointments online. '.repeat(60).trim() }
  await fill(form, long)
  await expect(form.getByText('Your message opens as a draft. Press Send in WhatsApp to deliver it.')).toBeVisible()
  await click(form, NAMES.continue)
  const [[url]] = await opened(page)
  expect(new URL(url).searchParams.get('text')).toBe(briefText(long))
  await page.close()
})

test('copying keeps the words out of the link', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read'])
  const form = await openForm(page)
  await fill(form, filled)
  const button = form.getByRole('button', { name: NAMES.copy })
  await button.focus()
  await page.keyboard.press('Enter')
  await expect(form.getByRole('status')).toContainText('Your brief is copied.')
  await expect(button).toBeFocused()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(briefText(filled))
  expect(await opened(page)).toEqual([])

  await click(form, NAMES.copyOpen)
  expect(await opened(page)).toEqual([[WHATSAPP, '_blank', 'noopener']])
})

test('where the browser refuses to copy, the brief is shown and selected', async ({ page }) => {
  const form = await openForm(page)
  await page.evaluate(() => {
    document.execCommand = () => false
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('refused')) } })
  })
  await fill(form, filled)
  await click(form, NAMES.copyOpen)
  const box = form.getByLabel('Your brief, to copy')
  await expect(box).toHaveValue(briefText(filled))
  await expect(box).toBeFocused()
  expect(await box.evaluate((el) => el.value.slice(el.selectionStart, el.selectionEnd))).toBe(briefText(filled))
  // Nothing was copied, so no chat is opened to paste nothing into.
  expect(await opened(page)).toEqual([])
})

test('email works on its own, and takes along whatever has been written', async ({ page }) => {
  const form = await openForm(page)
  const link = form.getByRole('link', { name: NAMES.email })
  await expect(link).toHaveAttribute('href', `mailto:${profile.email}?subject=Project%20enquiry`)
  await form.getByLabel('The idea, in your own words').fill('Only the idea so far.')
  await link.click()
  const [[url, target]] = await opened(page)
  expect(target).toBe('_self')
  expect(new URL(url).pathname).toBe(profile.email)
  expect(new URL(url).searchParams.get('body')).toBe('Only the idea so far.')
  // What was typed is not left lying in the page as a link.
  await expect(link).toHaveAttribute('href', `mailto:${profile.email}?subject=Project%20enquiry`)
})

test('events carry a name and page addresses, never a word of the brief or a query string', async ({ page }) => {
  await page.addInitScript(() => (window.dataLayer = [])) // pretend an analytics tool is installed
  await page.goto('/services/api-development?utm_source=letter&email=test.person@example.com')
  await ready(page)
  await page
    .getByRole('link', { name: /Discuss your project/ })
    .first()
    .click()
  await expect(page).toHaveURL('/contact')
  const form = page.getByRole('form', { name: 'Project brief' })
  await fill(form, filled)
  await click(form, NAMES.continue)
  await click(form, NAMES.copy)
  const events = await page.evaluate(() => window.dataLayer)
  expect(events.map((e) => e.event)).toEqual(['service_view', 'consultation_click', 'contact_started', 'whatsapp_draft_opened', 'brief_copied'])
  for (const { event, ...details } of events) {
    for (const [key, value] of Object.entries(details)) {
      expect(['page_path', 'landing_page', 'from'], event).toContain(key)
      expect(paths, `${event} ${key}`).toContain(value)
    }
  }
  expect(events.at(-1)).toMatchObject({ page_path: '/contact', landing_page: '/services/api-development', from: '/services/api-development' })
})

test('no analytics tool is loaded, and nothing about the visit is stored', async ({ page }) => {
  await openForm(page)
  expect(await page.evaluate(() => [typeof window.gtag, typeof window.va, typeof window.dataLayer])).toEqual(['undefined', 'undefined', 'undefined'])
  expect(await page.evaluate(() => [Object.keys(sessionStorage), Object.keys(localStorage), document.cookie])).toEqual([[], [], ''])
  expect(await page.title()).toBe(metaFor('/contact').title)
})
