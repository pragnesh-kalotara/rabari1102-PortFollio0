// The enquiry journey, end to end, against a built site: estimator → contact form → WhatsApp/email
// handoff → analytics events. Results are written up in docs/portfolio-audit/CONVERSION-TEST-REPORT.md.
//
//   npm run build && node scripts/serve-dist.mjs 4173     (in one terminal)
//   node scripts/audit/conversion-journey.mjs              (in another; BASE=… to point elsewhere)
//
// Built without VITE_WEB3FORMS_KEY, so the form hands the brief to WhatsApp. The key path is
// covered by contact-form-mocked.mjs.
import { chromium } from '@playwright/test'
import { estimator, services } from '../../src/data/services.js'
import { estimate } from '../../src/lib/estimate.js'
const B = process.env.BASE || 'http://127.0.0.1:4173'
const res = []
const check = (name, cond, detail = '') => res.push(`${cond ? 'PASS' : 'FAIL'}  ${name}${detail ? '  [' + detail + ']' : ''}`)
const b = await chromium.launch()
const num = (s) => Number(String(s).replace(/[^\d]/g, ''))

// ---------- Estimator ----------
{
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })
  const p = await ctx.newPage()
  await p.addInitScript(() => { window.dataLayer = [] })
  await p.goto(B + '/pricing')
  await p.waitForTimeout(800)
  const est = p.locator('.estimator')
  await est.scrollIntoViewIfNeeded()
  let mismatches = []
  for (const t of estimator.types) for (const s of estimator.sizes) {
    await est.getByRole('button', { name: t.label, exact: true }).click()
    await est.locator('button.choice', { hasText: s.label }).first().click()
    await p.waitForTimeout(650)
    const shown = await est.locator('.est-price').innerText()
    const [lo, hi] = shown.split('–').map(num)
    const chosen = await est.locator('button.is-check[aria-pressed="true"]').allInnerTexts()
    const ids = estimator.extras.filter((e) => chosen.map((c) => c.trim()).includes(e.label)).map((e) => e.id)
    const r = estimate(estimator, { type: t.id, size: s.id, extras: ids })
    if (lo !== r.low || hi !== r.high) mismatches.push(`${t.id}/${s.id}: shown ${lo}-${hi} expected ${r.low}-${r.high}`)
  }
  check('estimator: shown range equals the formula for all 15 type × size combinations', mismatches.length === 0, mismatches.slice(0, 3).join('; '))
  // The lowest figure shown for the smallest project must not undercut the advertised "from" price.
  const startRows = []
  let under = 0
  for (const t of estimator.types) {
    const r = estimate(estimator, { type: t.id, size: 's', extras: [] })
    const from = services.find((x) => x.id === t.id)?.from
    if (!(r.low >= from)) under++
    startRows.push(`${t.id}: advertised from ${from}, estimator from ${r.low}`)
  }
  check('estimator: never starts below the advertised "from" price', under === 0, startRows.join('; '))
  const txt = await est.innerText()
  check('estimator: says it is not an offer', /not an offer/i.test(txt))
  check('estimator: says hosting and store fees are separate', /Hosting and store fees are separate/i.test(txt))
  check('estimator: labels the agency figure as an estimate', /agency figure is my estimate/i.test(txt))
  // reset
  await est.getByRole('button', { name: 'Website', exact: true }).click()
  const resetBtn = est.getByRole('button', { name: 'Reset choices' })
  check('estimator: reset enabled after a change', await resetBtn.isEnabled())
  await resetBtn.click(); await p.waitForTimeout(650)
  const pressedType = await est.locator('button[aria-pressed="true"]').allInnerTexts()
  check('estimator: reset restores the opening draft (Web app / SaaS, Medium, login + admin)', pressedType.some((x) => /Web app/.test(x)) && pressedType.some((x) => /Medium/.test(x)) && (await resetBtn.isDisabled()), pressedType.join(' | ').replace(/\n/g, ' '))
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  check('estimator: no sideways scroll at 360 px', overflow <= 1, 'overflow ' + overflow)
  // handoff
  await est.getByRole('button', { name: 'Mobile app', exact: true }).click(); await p.waitForTimeout(300)
  await p.getByRole('button', { name: /Send this draft to Pragnesh/ }).click()
  await p.waitForTimeout(1500)
  const msg = await p.locator('textarea[name="message"]').inputValue().catch(() => '')
  check('estimator → contact: the draft arrives in the message box', /Estimate from the website/.test(msg) && /Mobile app/.test(msg) && /Range shown/.test(msg), p.url().replace(B, ''))
  const dl = await p.evaluate(() => window.dataLayer.map((e) => e.event))
  check('analytics: cost_estimator_complete sent once', dl.filter((e) => e === 'cost_estimator_complete').length === 1, dl.join(','))
  await ctx.close()
}

// ---------- Contact form without a Web3Forms key (this build) ----------
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  const p = await ctx.newPage()
  await p.addInitScript(() => { window.dataLayer = []; window.__opened = []; window.open = (u) => { window.__opened.push(u); return null } })
  await p.goto(B + '/contact'); await p.waitForTimeout(800)
  const form = p.locator('form').filter({ has: p.locator('input[name="name"]') })
  const submit = form.locator('button[type="submit"]')
  check('contact: submit button says where the brief goes (no key → "Send on WhatsApp")', /Send on WhatsApp/.test(await submit.innerText()))
  await submit.click(); await p.waitForTimeout(300)
  const errs = await form.locator('.field-error').allInnerTexts()
  const focused = await p.evaluate(() => document.activeElement?.getAttribute('name'))
  const statusTxt = await p.locator('form [role="status"], form [aria-live]').allInnerTexts().catch(() => [])
  check('contact: empty submit shows 3 errors, focuses the first, marks fields aria-invalid', errs.length === 3 && focused === 'name' && (await form.locator('[aria-invalid="true"]').count()) === 3, errs.join(' / '))
  check('contact: empty submit never claims success', !/has been sent|Thank you/i.test(await form.innerText()))
  await form.locator('input[name="name"]').fill('Test Person')
  await form.locator('input[name="reach"]').fill('not-an-address')
  await form.locator('textarea[name="message"]').fill('We need a clinic booking app with reminders.')
  await submit.click(); await p.waitForTimeout(300)
  check('contact: invalid email/phone is rejected with a message', /does not look like an email address or a phone number/.test(await form.innerText()))
  check('contact: nothing was opened for an invalid form', (await p.evaluate(() => window.__opened.length)) === 0)
  await form.locator('input[name="reach"]').fill('test@example.com')
  await submit.click(); await p.waitForTimeout(500)
  const opened = await p.evaluate(() => window.__opened)
  const decoded = opened[0] ? decodeURIComponent(opened[0]) : ''
  check('contact: valid form opens WhatsApp once with the brief (name, contact, message)', opened.length === 1 && /^https:\/\/wa\.me\/\d+\?text=/.test(opened[0]) && decoded.includes('Test Person') && decoded.includes('test@example.com') && decoded.includes('clinic booking'), opened[0]?.slice(0, 60))
  const after = await form.innerText()
  check('contact: says WhatsApp opened and asks to press send (no false "sent")', /WhatsApp has opened with your brief/.test(after) && !/has been sent/.test(after))
  const dl = await p.evaluate(() => window.dataLayer)
  const flat = JSON.stringify(dl)
  check('analytics: contact_form_submit sent with channel whatsapp', dl.some((e) => e.event === 'contact_form_submit' && e.channel === 'whatsapp'), flat.slice(0, 160))
  check('analytics: no personal data in events (name, email, message absent)', !/Test Person|test@example\.com|clinic booking/.test(flat))
  // mail link keeps the brief
  const mail = await p.locator('a[href^="mailto:"][href*="body="]').first().getAttribute('href').catch(() => null)
  check('contact: the email link carries subject and the written brief', !!mail && /subject=/.test(mail) && decodeURIComponent(mail).includes('Test Person'), mail ? decodeURIComponent(mail).slice(0, 90).replace(/\n/g, ' ') : 'no mailto with body')
  // honeypot
  await p.goto(B + '/contact'); await p.waitForTimeout(600)
  const f2 = p.locator('form').filter({ has: p.locator('input[name="name"]') })
  await f2.locator('input[name="name"]').fill('Bot'); await f2.locator('input[name="reach"]').fill('bot@example.com'); await f2.locator('textarea[name="message"]').fill('Buy cheap things now please')
  await f2.locator('.hp input').evaluate((el) => { const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(el, 'x'); el.dispatchEvent(new Event('input', { bubbles: true })) })
  await f2.locator('button[type="submit"]').click(); await p.waitForTimeout(400)
  check('contact: honeypot filled → silently dropped, nothing opened', (await p.evaluate(() => window.__opened.length)) === 0)
  await ctx.close()
}

// ---------- Click tracking for direct channels ----------
{
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  const p = await ctx.newPage()
  await p.addInitScript(() => { window.dataLayer = []; document.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && /^(mailto:|tel:|https:)/.test(a.getAttribute('href') || '')) e.preventDefault() }, true) })
  await p.goto(B + '/contact'); await p.waitForTimeout(800)
  for (const sel of ['a[href^="https://wa.me/"]', 'a[href^="mailto:"]', 'a[href^="tel:"]']) {
    const a = p.locator(sel).first()
    if (await a.count()) await a.click({ force: true })
  }
  const ev = await p.evaluate(() => window.dataLayer.map((e) => e.event))
  check('analytics: whatsapp_click, email_click and phone_click each recorded once per click', ['whatsapp_click', 'email_click', 'phone_click'].every((x) => ev.filter((y) => y === x).length === 1), ev.join(','))
  await p.goto(B + '/work/allmarc'); await p.waitForTimeout(600)
  await ctx.close()
}
await b.close()
console.log(res.join('\n'))
