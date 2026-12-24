import { expect, test } from '@playwright/test'
import { allPaths } from '../../src/seo/routes.js'
import { expectNoHorizontalOverflow, mainPaths, pastTheEdge } from './helpers.js'

// The widths named in the brief, plus two awkward in-between sizes.
const widths = [320, 360, 375, 390, 430, 450, 600, 768, 900, 1024, 1190, 1280, 1363, 1440, 1920]

for (const width of widths) {
  test(`no sideways scroll and no clipped headline at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 700 ? 800 : 900 })
    for (const path of mainPaths) {
      await page.goto(path)
      await expectNoHorizontalOverflow(page)

      // The headline must sit fully inside the screen.
      const box = await page.locator('h1').boundingBox()
      expect(box.x, `${path} h1 left edge`).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width, `${path} h1 right edge`).toBeLessThanOrEqual(width + 1)

      // Nothing in the header leaves the window, and nothing in it is squeezed away.
      const bar = await page.locator('.nav-inner').evaluate((nav) => {
        const shown = [...nav.querySelectorAll('a, button')].filter((el) => el.getClientRects().length)
        const edge = Math.max(...shown.map((el) => el.getBoundingClientRect().right))
        return { room: window.innerWidth - edge, magnifier: nav.querySelector('.nav-search svg').getBoundingClientRect().width }
      })
      expect(bar.room, `${path} header, distance to the right edge`).toBeGreaterThanOrEqual(4)
      expect(bar.magnifier, `${path} search icon`).toBeGreaterThanOrEqual(16)

      // Scroll to the very bottom: still nothing wider than the screen.
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
      await expectNoHorizontalOverflow(page)
    }
  })
}

// A window that cuts off what sticks out does not scroll, so the test above cannot see a button that
// runs past its edge. This one measures the words and the buttons themselves, on every page.
// It does so twice: with the site's fonts, and with the phone's own, which a slow connection shows first.
// Those differ from phone to phone, so the test takes a wide pair: what fits in them fits in the others.
const WIDE = `:root {
  --f-body: 'DejaVu Sans', Verdana, sans-serif !important;
  --f-display: 'DejaVu Sans', Verdana, sans-serif !important;
  --f-mono: 'DejaVu Sans Mono', monospace !important;
}`
const everyPath = [...allPaths(), '/no-such-page']
const PARTS = 4
for (const fonts of ['the site’s fonts', 'the phone’s own fonts']) {
  for (let part = 0; part < PARTS; part++) {
    test(`nothing runs past the edge of a phone, on any page, with ${fonts} (${part + 1} of ${PARTS})`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' })
      if (fonts !== 'the site’s fonts') await page.route(/\.woff2$/, (route) => route.abort())
      for (const path of everyPath.filter((_, i) => i % PARTS === part)) {
        await page.goto(path)
        if (fonts !== 'the site’s fonts') await page.addStyleTag({ content: WIDE })
        await page.evaluate(() => document.fonts.ready)
        for (const width of [320, 390]) {
          await page.setViewportSize({ width, height: 800 })
          expect.soft(await pastTheEdge(page), `${path} at ${width}px`).toEqual([])
        }
      }
      await page.close()
    })
  }
}

// Whoever comes from a search to a service page sees what it is about and how to start, without
// scrolling. On a laptop a heading of three lines pushes the button down: these two pages stay at two.
test('the main button of a service page is on the first screen', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  const button = page.locator('.page-head .btn').first()
  for (const path of allPaths().filter((p) => /^\/(services|solutions|hire)\/./.test(p))) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    for (const [width, height] of [[360, 740], [390, 844], [430, 932], ...(/api-development|school-bus/.test(path) ? [[1440, 900]] : [])]) {
      await page.setViewportSize({ width, height })
      await expect(button, `${path} at ${width}px`).toBeInViewport({ ratio: 1 })
    }
  }
  await page.close()
})

test.describe('desktops, laptops, tablets and phones, upright and sideways', () => {
  test.use({ reducedMotion: 'reduce' }) // everything in its final place at once

  for (const [width, height] of [
    [1920, 950],
    [1536, 730],
    [1440, 900],
    [1366, 650],
    [1363, 768],
    [1280, 600],
    [1024, 768],
    [820, 1180],
    [768, 1024],
    [430, 932],
    [390, 844],
    [360, 640],
    [932, 430],
    [844, 390],
    [667, 375],
  ]) {
    test(`nothing in the film is printed over anything else at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await page.goto('/')
      await page.evaluate(() => document.fonts.ready)
      const clashes = await page.evaluate(() => {
        const box = (r) => ({ l: r.left, r: r.right, t: r.top, b: r.bottom })
        const text = (el) => {
          const range = document.createRange()
          range.selectNodeContents(el)
          return box(range.getBoundingClientRect())
        }
        const $ = (sel) => document.querySelector(sel)
        const visible = (el) => el && el.getClientRects().length > 0
        const over = (a, b) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t
        // The cream panels behind the A and the H are drawn as ::before.
        const panels = [...document.querySelectorAll('.cine-letter.is-panel')].map((el) => {
          const r = el.getBoundingClientRect()
          const k = getComputedStyle(el, '::before')
          const l = r.left + parseFloat(k.left)
          const t = r.top + parseFloat(k.top)
          return { l, t, r: l + parseFloat(k.width), b: t + parseFloat(k.height) }
        })
        const found = []
        const welcome = text($('.cine-welcome'))
        const pitch = text($('.cine-hero__pitch'))
        if (panels.some((p) => over(welcome, p))) found.push('the welcome line runs under a panel')
        if (panels.some((p) => over(pitch, p))) found.push('the pitch runs over a panel')
        const letters = [...document.querySelectorAll('.cine-letter')].map((el) => box(el.getBoundingClientRect()))
        if (letters.some((l) => over(welcome, l))) found.push('the welcome line is printed over the name')
        // White text on his pale jumper cannot be read; on the dark trousers below it can.
        const man = box($('.cine-hero__man').getBoundingClientRect())
        if (over(pitch, { ...man, b: man.t + (man.b - man.t) * 0.45 })) found.push('the pitch is printed over his jumper')
        const key = $('.nav-search kbd')
        if (visible(key) && key.getBoundingClientRect().height > 24) found.push('the search shortcut wraps')
        // The scene rail: its counter and its dashes, against what stands on the right of each scene.
        const rail = $('.cine-rail')
        if (visible(rail)) {
          const edge = Math.min($('.cine-rail__now b').getBoundingClientRect().left, $('.cine-rail').getBoundingClientRect().right - 32)
          const right = {
            'the case covers': '.cine-case:last-child .cover',
            'the figure in "Who I am"': '.ca-man img',
            'the steps in "How we work"': '.cd-terms',
            'the open service panel': '.cs-deck',
            'the closing captions': '.f-cap--quote',
          }
          for (const [name, sel] of Object.entries(right))
            if (visible($(sel)) && $(sel).getBoundingClientRect().right > edge) found.push(`${name} reach under the scene rail`)
        }
        // The closing shot's captions, question and buttons.
        const parts = [...document.querySelectorAll('#finale .f-cap, #finale .cine-finale__ask, #finale .cine-finale__cta')].filter(visible)
        parts.forEach((a, i) =>
          parts.slice(i + 1).forEach((b) => {
            if (over(text(a), text(b))) found.push(`"${a.textContent.trim()}" and "${b.textContent.trim()}" overlap`)
          }),
        )
        return found
      })
      expect(clashes).toEqual([])
    })
  }
})

for (const [width, height] of [
  [844, 390],
  [667, 375],
]) {
  test(`landscape phone: every scene comes alive when it is reached, however tall it is, at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    const scenes = await page.locator('[data-scene]:not(#opening)').evaluateAll((els) => els.map((el) => el.id))
    expect(scenes).toHaveLength(7)
    for (const id of scenes) {
      const scene = page.locator(`#${id}`)
      await scene.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'instant' }))
      await expect(scene, id).toHaveClass(/is-live/)
    }
  })
}

test('landscape phone: the hero still shows the headline and both buttons', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 })
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.getByRole('link', { name: 'See all the work' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
})

test('touch targets in the header are at least 44px on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  for (const name of ['Open menu', 'Search']) {
    const box = await page.getByRole('button', { name }).boundingBox()
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
  }
})
