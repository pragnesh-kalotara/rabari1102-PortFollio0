import { expect, test } from '@playwright/test'
import { KINDS, SCREENS, SCRIPTS, expectNoHorizontalOverflow, hiddenWords, pastTheEdge, watchErrors } from './helpers.js'

// Every kind of page at every width, under three conditions: keyboard only, reduced motion, and a
// script that takes its time. The fourth, no script at all, is in plain.spec.js.

const eachKind = (context, check) =>
  Promise.all(
    Object.entries(KINDS).map(async ([kind, path]) => {
      const page = await context.newPage()
      const errors = watchErrors(page)
      const status = kind === 'error' ? 404 : 200
      await check(page, { kind, path, status })
      // The browser reports the error page's own 404; nothing else may be reported.
      expect(
        errors.filter((e) => !(kind === 'error' && /404 \(Not Found\)/.test(e))),
        `errors on ${kind}`,
      ).toEqual([])
      await page.close()
    }),
  )

async function expectFits(page, kind) {
  await expectNoHorizontalOverflow(page)
  expect(await pastTheEdge(page), `past the edge on ${kind}`).toEqual([])
}

for (const [width, height] of SCREENS) {
  test.describe(`${width}px`, () => {
    test('keyboard: every stop is on screen, uncovered and marked, and the page lets you through', async ({ browser, baseURL }) => {
      const context = await browser.newContext({ baseURL, viewport: { width, height }, reducedMotion: 'reduce' })
      await eachKind(context, async (page, { kind, path }) => {
        await page.goto(path)
        await page.waitForFunction(() => window.__app === true)
        const seen = new Set()
        const faults = []
        for (let i = 0; i < 200; i++) {
          await page.keyboard.press('Tab')
          const stop = await page.evaluate(() => {
            const el = document.activeElement
            if (!el || el === document.body) return null
            const r = el.getBoundingClientRect()
            const style = getComputedStyle(el)
            // How much of it can be seen: 45 points across it. On the home page's stage the caption
            // of the chosen project may lie over its card: it says which one it is.
            let hits = 0
            for (let x = 1; x < 10; x++)
              for (let y = 1; y < 6; y++) {
                const top = document.elementFromPoint(r.left + (r.width * x) / 10, r.top + (r.height * y) / 6)
                if (
                  top &&
                  (el.contains(top) || top.contains(el) || top.closest('label')?.contains(el) || (el.matches('.cp-card__link') && top.closest('.cp-focus')))
                )
                  hits++
              }
            window.__stops ??= []
            if (!window.__stops.includes(el)) window.__stops.push(el)
            return {
              id: window.__stops.indexOf(el),
              name: `${el.tagName} "${(el.getAttribute('aria-label') || el.textContent || el.id).trim().slice(0, 30)}"`,
              uncovered: hits >= 9,
              marked: (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 1) || style.boxShadow !== 'none',
            }
          })
          if (!stop || seen.has(stop.id)) break
          seen.add(stop.id)
          if (!stop.uncovered) faults.push(`${stop.name} cannot be seen`)
          if (!stop.marked) faults.push(`${stop.name} has no focus ring`)
        }
        expect(faults, kind).toEqual([])
        // Past the header, through the page and out of the footer.
        expect(seen.size, `${kind}: stops`).toBeGreaterThan(30)
        expect(seen.size, `${kind}: stops`).toBeLessThan(200)
      })
      await context.close()
    })

    test('reduced motion: everything is in place at once, and nothing keeps moving', async ({ browser, baseURL }) => {
      const context = await browser.newContext({ baseURL, viewport: { width, height }, reducedMotion: 'reduce' })
      await eachKind(context, async (page, { kind, path, status }) => {
        expect((await page.goto(path)).status(), kind).toBe(status)
        await page.waitForFunction(() => window.__app === true)
        await expectFits(page, kind)
        // Without scrolling, and within a second.
        await expect.poll(() => hiddenWords(page, { running: true }), { message: `hidden on ${kind}`, timeout: 1000 }).toEqual([])
        const moving = () =>
          page.evaluate(() =>
            document
              .getAnimations()
              .filter((a) => a.playState === 'running' && a.effect.getComputedTiming().endTime > 100)
              .map((a) => `${a.animationName || a.transitionProperty} on .${a.effect.target?.className}`),
          )
        await expect.poll(moving, { message: `moving on ${kind}`, timeout: 1000 }).toEqual([])
      })
      await context.close()
    })

    test('a late script: the page is there before it, works after it, and does not jump', async ({ browser, baseURL }) => {
      const context = await browser.newContext({ baseURL, viewport: { width, height } })
      let release
      const held = new Promise((resolve) => (release = resolve))
      await context.route(SCRIPTS, async (route) => {
        await held
        await route.continue()
      })
      let waiting = Object.keys(KINDS).length
      await eachKind(context, async (page, { kind, path, status }) => {
        expect((await page.goto(path, { waitUntil: 'commit' })).status(), kind).toBe(status)
        await expect(page.locator('footer, .finale, .cine-finale').first(), kind).toBeAttached()
        // Before: the heading, a way to get in touch, and links that lead somewhere. (Opening titles
        // cover the home page for a moment on a first visit; they are CSS and end by themselves.)
        await expect(page.locator('h1')).toBeAttached()
        await expect(page.locator('a[href^="https://wa.me/"]').first()).toBeAttached()
        await expect(page.locator('a[href^="mailto:"]').first()).toBeAttached()
        await expectNoHorizontalOverflow(page)
        if (kind === 'contact') await expect(page.getByLabel('Your name')).toBeDisabled()
        expect(await page.evaluate(() => window.__app === true)).toBe(false)

        // The script arrives, for all of them together, while they are being read.
        if (--waiting === 0) release()
        await page.waitForFunction(() => window.__app === true)
        if (kind === 'contact') await expect(page.getByLabel('Your name')).toBeEnabled()
        await page.waitForTimeout(600)
        await expectNoHorizontalOverflow(page)
        const shift = await page.evaluate(
          () =>
            new Promise((resolve) => {
              let sum = 0
              new PerformanceObserver((list) => {
                for (const e of list.getEntries()) if (!e.hadRecentInput) sum += e.value
              }).observe({ type: 'layout-shift', buffered: true })
              setTimeout(() => resolve(sum), 100)
            }),
        )
        expect(shift, `layout shift on ${kind}`).toBeLessThan(0.1)
      })
      await context.close()
    })
  })
}
