import { test, expect } from '@playwright/test'

// Windows, phones and battery savers can switch animations off for every website. The site then holds
// still, says why, and plays everything for a visitor who asks for it (src/lib/motion.js).
const ready = (page) => page.waitForFunction(() => window.__app === true)
// Everything that moves by itself at this moment, by class name.
const moving = (page) =>
  page.evaluate(() => [
    ...new Set(
      document
        .getAnimations()
        .filter((a) => a.playState === 'running' && a.effect.getComputedTiming().endTime > 100)
        .map((a) => String(a.effect.target?.className?.baseVal ?? a.effect.target?.className).split(' ')[0]),
    ),
  ])

test.describe('on a device with animations switched off', () => {
  test.use({ reducedMotion: 'reduce' })

  test('one click plays them all: the scenes, the shutter between pages, and every later visit', async ({ page }) => {
    await page.goto('/')
    await ready(page)
    await expect(page.locator('html')).toHaveClass(/\bstill\b/)
    expect(await moving(page)).toEqual([])
    const offer = page.getByRole('complementary', { name: 'Animations' })
    await expect(offer).toContainText('Animations are off on this device.')

    await Promise.all([page.waitForEvent('load'), offer.getByRole('button', { name: 'Play animations' }).click()])
    await ready(page)
    await expect(page.locator('html')).toHaveClass(/\bmotion\b/)
    await expect(offer).toHaveCount(0)
    await expect.poll(async () => (await moving(page)).length).toBeGreaterThan(0)
    await page.locator('.cine-universe').scrollIntoViewIfNeeded()
    await expect(page.locator('.cine-belt__run').first()).not.toHaveCSS('animation-name', 'none')
    await expect(page.locator('.cine-belt__lane').first()).toHaveCSS('flex-wrap', 'nowrap')

    // The shutter closes over the old page, opens on the new one, and is gone.
    await page.evaluate(() => {
      window.seen = []
      new MutationObserver(() => {
        const c = document.querySelector('.curtain')
        const phase = c?.className.match(/is-(cover|reveal)/)[1]
        if (phase && window.seen.at(-1)?.phase !== phase)
          window.seen.push({ phase, on: location.pathname, name: getComputedStyle(c.querySelector('.curtain__shutters i')).animationName })
      }).observe(document.body, { childList: true, subtree: true, attributes: true })
    })
    // The header slides away on the way down the page and comes back on the way up, so go back up for it.
    // At once: a smooth scroll that is still running would take it away again.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await expect(page.locator('.nav')).not.toHaveClass(/\bis-hidden\b/)
    await page
      .getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: /^Services/ })
      .click()
    await expect(page).toHaveURL(/\/services$/)
    await expect.poll(() => page.evaluate(() => window.seen.map((s) => s.phase))).toEqual(['cover', 'reveal'])
    expect(await page.evaluate(() => window.seen.every((s) => s.name !== 'none'))).toBe(true)
    await expect(page.locator('.curtain')).toHaveCount(0)

    await page.reload()
    await ready(page)
    await expect(page.locator('html')).toHaveClass(/\bmotion\b/)
    await expect(offer).toHaveCount(0)

    // And it can be taken back, at the end of every page.
    await Promise.all([page.waitForEvent('load'), page.getByRole('button', { name: 'Stop animations' }).click()])
    await ready(page)
    await expect(page.locator('html')).toHaveClass(/\bstill\b/)
    await expect(page.getByRole('button', { name: 'Play animations' })).toHaveCount(1)
  })

  test('a visitor who prefers it still is asked only once', async ({ page }) => {
    await page.goto('/services')
    await ready(page)
    await page.getByRole('button', { name: 'Keep animations off' }).click()
    await expect(page.getByRole('complementary', { name: 'Animations' })).toHaveCount(0)
    await page.reload()
    await ready(page)
    await expect(page.locator('.footer').getByRole('button', { name: 'Play animations' })).toBeAttached()
    await expect(page.getByRole('complementary', { name: 'Animations' })).toHaveCount(0)
  })
})

test('nobody else is asked anything', async ({ page }) => {
  await page.goto('/services')
  await ready(page)
  await expect(page.locator('html')).not.toHaveClass(/\b(still|motion)\b/)
  await expect(page.getByRole('button', { name: /animations/ })).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.length)).toBe(0)
})
