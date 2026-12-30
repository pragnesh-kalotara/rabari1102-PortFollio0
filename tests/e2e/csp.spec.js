// The proposed Content Security Policy, tried as if it were enforced. Production only proposes it
// (docs/seo/CSP-PROPOSAL.md), so a mistake here would not break the live site yet: this is what
// has to stay green before anyone switches it on.
import { expect, test } from '@playwright/test'
import { REPORT_ONLY } from '../../scripts/headers.mjs'
import { paths, ready, watchErrors } from './helpers.js'

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    window.blocked = []
    document.addEventListener('securitypolicyviolation', (e) => window.blocked.push(`${e.effectiveDirective} ${e.blockedURI} ${e.sample}`))
    window.open = () => null
  })
  // Turn the header from a proposal into a rule, for every page the browser opens.
  await context.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue()
    const response = await route.fetch()
    const { [REPORT_ONLY.toLowerCase()]: policy, ...headers } = response.headers()
    expect(policy, 'the proposed policy').toBeTruthy()
    await route.fulfill({ response, headers: { ...headers, 'content-security-policy': policy } })
  })
})
const blocked = (page) => page.evaluate(() => window.blocked)

test('the policy is really in force in these tests', async ({ page }) => {
  await page.goto('/privacy')
  await ready(page)
  await page.evaluate(() => {
    const s = document.createElement('script')
    s.textContent = 'window.injected = true'
    document.body.append(s)
    document.body.insertAdjacentHTML('beforeend', '<img src="https://example.com/x.png" alt="" onerror="window.injected = true">')
  })
  await expect.poll(() => blocked(page)).toHaveLength(3)
  expect(await page.evaluate(() => window.injected)).toBeUndefined()
})

// Every page of the site and the 404 page, a few at a time.
const all = [...paths, '/this-page-does-not-exist']
const SIZE = 8
for (let i = 0; i < all.length; i += SIZE) {
  const group = all.slice(i, i + SIZE)
  test(`nothing is blocked on ${group[0]} and the ${group.length - 1} pages after it`, async ({ page }) => {
    const errors = watchErrors(page)
    for (const path of group) {
      await page.goto(path)
      await ready(page)
      // Everything that loads or animates only once it is reached.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.9) {
          scrollTo({ top: y, behavior: 'instant' })
          await new Promise((r) => setTimeout(r, 40))
        }
      })
      expect(await blocked(page), path).toEqual([])
    }
    expect(errors.filter((e) => !/404 \(Not Found\)/.test(e))).toEqual([])
  })
}

test('nothing is blocked while moving around, searching and writing a brief', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')
  await ready(page)
  for (const name of ['Work', 'Services', 'Technologies', 'About', 'Contact']) {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name, exact: true }).click()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.waitForLoadState('networkidle')
  }
  await page.keyboard.press('Control+k')
  const search = page.getByRole('combobox')
  await expect(search).toBeFocused()
  await search.fill('tripkoz')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/work/tripkoz')
  await page.goto('/contact')
  await ready(page)
  await page.getByLabel('Your name').fill('Test Person')
  await page.getByLabel('Email or WhatsApp number').fill('test.person@example.com')
  await page.getByLabel('The idea, in your own words').fill('A made-up brief.')
  await page.getByRole('button', { name: 'Copy brief', exact: true }).click()
  await page.getByRole('button', { name: 'Continue to WhatsApp' }).click()
  await expect(page.getByRole('form').getByRole('status')).toContainText('It reaches me only when you press Send there.')
  expect(await blocked(page)).toEqual([])
  expect(errors).toEqual([])
})
