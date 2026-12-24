import { expect, test } from '@playwright/test'
import { watchErrors } from './helpers.js'

// The sections of a page start one after another (src/components/ui/Island.jsx). Whoever clicks,
// types or scrolls before the last one is ready must not make React throw the waiting sections away
// and draw them again (its error 421): that holds up a slow phone, and a keyboard visitor loses their
// place. Here the processor runs at a sixth of its speed, so there is time to be that visitor.
const ACTIONS = {
  'the Tab key': async (page) => {
    for (let i = 0; i < 20; i++) await page.keyboard.press('Tab')
  },
  scrolling: async (page) => {
    for (let i = 0; i < 10; i++) await page.mouse.wheel(0, 700)
  },
  'opening the search': (page) => page.keyboard.press('Control+k'),
  'a link': (page, path) => page.evaluate((link) => document.querySelector(link).click(), path === '/' ? '.cine-rail a[href="#who"]' : '.crumbs a'),
}

const isReady = (el) => Object.keys(el).some((key) => key.startsWith('__reactFiber'))

for (const path of ['/', '/services', '/about', '/services/api-development']) {
  test(`${path} can be used while it is still starting`, async ({ browser, baseURL }) => {
    test.slow()
    for (const [name, act] of Object.entries(ACTIONS)) {
      const context = await browser.newContext({ baseURL, viewport: { width: 768, height: 1024 }, reducedMotion: 'reduce' })
      const page = await context.newPage()
      const errors = watchErrors(page)
      const cdp = await context.newCDPSession(page)
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 })
      await page.goto(path, { waitUntil: 'commit' })
      await page.waitForFunction(() => window.__app === true, null, { polling: 5 })
      await page.evaluate(() => document.querySelectorAll('main section, footer').forEach((el) => (el.fromTheServer = true)))
      await act(page, path)

      // Until every section has started.
      await page.waitForFunction(`[...document.querySelectorAll('main section, footer')].every(${isReady})`)
      if (name === 'a link' && path !== '/') await expect(page, name).toHaveURL(/\/$|\/services$/)
      else {
        const again = await page.evaluate(() =>
          [...document.querySelectorAll('main section, footer')].filter((el) => !el.fromTheServer).map((el) => el.id || el.className || el.tagName),
        )
        expect(again, `sections drawn again after ${name}`).toEqual([])
      }
      expect(errors, name).toEqual([])
      await context.close()
    }
  })
}
