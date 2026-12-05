// The contact form with a Web3Forms key, against mocked Web3Forms replies (no real enquiry is sent):
// success, rejection, server error, a non-JSON reply, a network failure and a triple click.
// Results are written up in docs/portfolio-audit/CONVERSION-TEST-REPORT.md.
//
//   VITE_WEB3FORMS_KEY=dummy-test-key npx vite --port 5174 --strictPort --host 127.0.0.1
//   node scripts/audit/contact-form-mocked.mjs              (BASE=… to point elsewhere)
import { chromium } from '@playwright/test'
const BASE = process.env.BASE || 'http://127.0.0.1:5174'
const out = []
const rec = (ok, name, info = '') => { out.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? '  [' + info + ']' : ''}`) }
const browser = await chromium.launch()
async function run(label, handler, { double = false } = {}) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  let calls = 0, body = null
  await page.route('https://api.web3forms.com/submit', async (route) => {
    calls++; body = JSON.parse(route.request().postData() || '{}')
    await handler(route)
  })
  await page.addInitScript(() => { window.dataLayer = []; window.__opened = []; window.open = (u) => { window.__opened.push(u); return null } })
  await page.goto(BASE + '/contact', { waitUntil: 'networkidle' })
  const btn = page.locator('form[aria-label="Project brief"] button[type=submit]')
  const btnText = (await btn.innerText()).trim()
  await page.fill('form [name=name]', 'Test Person')
  await page.fill('form [name=reach]', 'test@example.com')
  await page.fill('form [name=message]', 'A small booking site for a clinic.')
  if (double) { await btn.click(); await btn.click({ force: true }).catch(() => {}); await btn.click({ force: true }).catch(() => {}) }
  else await btn.click()
  const sendingSeen = double ? (await btn.innerText()).includes('Sending') : null
  const disabledSeen = double ? await btn.isDisabled() : null
  await page.waitForFunction(() => !document.querySelector('form[aria-label="Project brief"] button[type=submit]').disabled, null, { timeout: 15000 })
  await page.waitForTimeout(300)
  const statusEl = page.locator('form[aria-label="Project brief"] [role=status], form[aria-label="Project brief"] [aria-live]').first()
  const status = (await statusEl.count()) ? (await statusEl.innerText()).trim() : ''
  const nameVal = await page.inputValue('form [name=name]')
  const msgVal = await page.inputValue('form [name=message]')
  const events = await page.evaluate(() => (window.dataLayer || []).filter((e) => e.event === 'contact_form_submit'))
  const opened = await page.evaluate(() => window.__opened)
  await page.close()
  return { label, calls, body, btnText, status, nameVal, msgVal, events, opened, sendingSeen, disabledSeen }
}
const ok = await run('success', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true,"message":"Email sent"}' }))
rec(ok.btnText.startsWith('Send my brief'), 'with a key the button says "Send my brief"', ok.btnText)
rec(ok.calls === 1, 'success: one request', String(ok.calls))
rec(ok.body?.access_key && ok.body.name === 'Test Person' && ok.body.reach === 'test@example.com' && ok.body.botcheck === '', 'success: request carries key, name, reach, empty botcheck', Object.keys(ok.body || {}).join(','))
rec(/has been sent/.test(ok.status), 'success: says it was sent', ok.status)
rec(ok.nameVal === '' && ok.msgVal === '', 'success: form cleared')
rec(ok.events.length === 1 && ok.events[0].channel === 'email' && !JSON.stringify(ok.events).includes('Test Person'), 'success: contact_form_submit once, channel email, no PII', JSON.stringify(ok.events))
rec(ok.opened.length === 0, 'success: nothing else opened')
for (const [label, h] of [
  ['rejected (200, success:false)', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"success":false,"message":"Invalid access key"}' })],
  ['server error (500)', (r) => r.fulfill({ status: 500, contentType: 'application/json', body: '{"success":false}' })],
  ['non-JSON reply (502 HTML)', (r) => r.fulfill({ status: 502, contentType: 'text/html', body: '<html>Bad gateway</html>' })],
  ['network failure', (r) => r.abort('failed')],
]) {
  const f = await run(label, h)
  rec(/did not go through/.test(f.status) && !/has been sent/.test(f.status), `${label}: shows the failure and points to WhatsApp/email, no false success`, f.status)
  rec(f.nameVal === 'Test Person' && f.msgVal.length > 0, `${label}: the visitor's text is kept`)
  rec(f.events.length === 0, `${label}: no submit event recorded`)
}
const dbl = await run('double click', async (r) => { await new Promise((res) => setTimeout(res, 1500)); await r.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' }) }, { double: true })
rec(dbl.calls === 1, 'triple click while sending: one request only', String(dbl.calls))
rec(dbl.sendingSeen && dbl.disabledSeen, 'while sending: button disabled and says "Sending…"')
rec(dbl.events.length === 1, 'triple click: one submit event', String(dbl.events.length))
await browser.close()
console.log(out.join('\n'))
