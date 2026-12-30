import { expect, test } from '@playwright/test'
import { KINDS, SCREENS, SCRIPTS, hiddenWords, pastTheEdge, ready } from './helpers.js'

// The page without its script: JavaScript is off, the script fails, or it comes too late. Everything
// has to be there to read, and every control on screen has to do something (src/styles/plain.css).

const PAGES = { ...KINDS, faq: '/faq', about: '/about', technologies: '/technologies' }
const NAV = ['Work', 'Services', 'Technologies', 'About', 'Contact']

// Entrances are CSS: put each at its end. (Waiting happens on this side, because a page without
// JavaScript has no timers.)
async function endEntrances(page) {
  for (let round = 0; round < 3; round++) {
    await page.evaluate(() => {
      for (const a of document.getAnimations()) if (a.effect.getComputedTiming().endTime !== Infinity) a.finish()
    })
    await page.waitForTimeout(60)
  }
}

async function expectPlain(page) {
  await expect(page.locator('html')).not.toHaveClass(/\bjs\b/)
  await endEntrances(page)
  // <details> opens without a script: what is in it can be read too.
  for (const more of await page.locator('main summary').all()) await more.click()
  expect(await hiddenWords(page)).toEqual([])
  expect(await pastTheEdge(page)).toEqual([])
  const header = page.locator('header.nav')
  for (const name of NAV) await expect(header.getByRole('navigation').getByRole('link', { name })).toBeInViewport({ ratio: 1 })
  await expect(header.getByRole('button')).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
}

for (const [width, height] of SCREENS) {
  test(`${width}px: every page can be read and used with JavaScript off`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width, height }, javaScriptEnabled: false })
    await Promise.all(
      Object.values(PAGES).map(async (path) => {
        const page = await context.newPage()
        await page.goto(path)
        await expectPlain(page)
      }),
    )
    await context.close()
  })

  test(`${width}px: every page can be read and used when the script fails`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width, height } })
    await context.route(SCRIPTS, (route) => route.abort())
    await Promise.all(
      Object.values(PAGES).map(async (path) => {
        const page = await context.newPage()
        await page.goto(path)
        await expectPlain(page)
      }),
    )
    await context.close()
  })
}

test('the header links work without a script, on a phone', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 360, height: 640 }, javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Services' }).click()
  await expect(page).toHaveURL('/services')
  await context.close()
})

test('a script that comes late leaves the page as it is, and the next page has everything again', async ({ page }) => {
  let release
  const held = new Promise((resolve) => (release = resolve))
  await page.route(SCRIPTS, async (route) => {
    await held
    await route.continue()
  })
  await page.goto('/faq', { waitUntil: 'commit' })
  const answers = page.locator('.faq-a')
  await expect(page.locator('html')).toHaveClass(/\bjs\b/)
  await expect(answers.last()).toBeHidden()
  // Five seconds without the app: the page lays itself open.
  await expect(answers.last()).toBeVisible({ timeout: 8000 })
  await expect(page.locator('html')).not.toHaveClass(/\bjs\b/)

  release()
  await ready(page)
  await expect(answers.last()).toBeVisible()
  await expect(page.locator('header.nav').getByRole('button')).toHaveCount(0)

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Services' }).click()
  await expect(page).toHaveURL('/services')
  await expect(page.locator('html')).toHaveClass(/\bjs\b/)
  await expect(page.locator('header.nav').getByRole('button', { name: 'Search' })).toBeVisible()
  await expect(page.locator('.faq-a').last()).toBeHidden()
  await page.locator('.faq-h button').last().click()
  await expect(page.locator('.faq-a').last()).toBeVisible()
})
