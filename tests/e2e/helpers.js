import { expect } from '@playwright/test'
import { SITE, allPaths, metaFor } from '../../src/seo/routes.js'

export const paths = allPaths()
export const mainPaths = ['/', '/work', '/work/tripkoz', '/services', '/technologies', '/about', '/contact', '/services/saas-development', '/solutions', '/faq', '/privacy']
export { SITE, metaFor }

// Collects anything the page logs as an error, so a test can assert there was none.
export function watchErrors(page) {
  const errors = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  return errors
}

// The page is ready to use once React has attached to the server-rendered HTML.
export async function ready(page) {
  await page.waitForFunction(() => window.__app === true)
  await page.waitForLoadState('networkidle')
}

export async function expectNoHorizontalOverflow(page) {
  const { scroll, inner } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, inner: window.innerWidth }))
  expect(scroll, `page is ${scroll}px wide in a ${inner}px viewport`).toBeLessThanOrEqual(inner)
}

// One page of every kind, and the widths each of them is checked at.
export const KINDS = {
  home: '/',
  'local hiring': '/hire/freelance-developer-ahmedabad',
  service: '/services/api-development',
  'case study': '/work/president-hotel',
  contact: '/contact',
  error: '/no-such-page',
}
export const SCREENS = [
  [360, 740],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1363, 768],
  [1440, 900],
]
export const SCRIPTS = /\/assets\/[^/]+\.js$/

// Words and controls that run past the side of the window. The window cuts them off without
// scrolling, so expectNoHorizontalOverflow() does not see them.
export const pastTheEdge = (page) =>
  page.evaluate(() => {
    // Things that are meant to pass through the window: moving belts, the film's tiles and cards.
    const passing = '[aria-hidden="true"], .sr-only, .marquee, .cine-belt, .cine-universe, .cp-deck'
    const scrolls = (el) => {
      for (let x = el.parentElement; x && x !== document.body; x = x.parentElement) if (/auto|scroll/.test(getComputedStyle(x).overflowX)) return true
      return false
    }
    return [...document.querySelectorAll('main :is(a, button, p, h1, h2, h3, li, dt, dd, td, label, span), footer :is(a, p)')]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        if (!r.width || (r.right <= innerWidth + 1 && r.left >= -1)) return false
        return (
          !el.closest(passing) &&
          getComputedStyle(el).position !== 'fixed' &&
          !scrolls(el) &&
          el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
        )
      })
      .map((el) => `${el.tagName} "${el.textContent.trim().slice(0, 40)}"`)
      .slice(0, 4)
  })

// Words that are on the page but that nobody can see. Not counted: code, words for screen readers,
// decoration, and what a small screen leaves out (no box at all, unless it is something that folds).
// The contact form has a line for before and one for after its script. While the script is `running`,
// what is folded waits for a click, and is not counted either.
export const hiddenWords = (page, { running = false } = {}) =>
  page.evaluate((running) => {
    const skip = `script, style, noscript, .sr-only, #intro, [aria-hidden="true"], ${running ? '.is-waiting' : '.is-ready'}`
    const found = []
    const words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (words.nextNode()) {
      const el = words.currentNode.parentElement
      const text = words.currentNode.data.trim()
      if (!text || el.closest(skip)) continue
      if (el.closest('.acc, .cs-panel') ? running : !el.getClientRects().length) continue
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) found.push(text.slice(0, 40))
    }
    return found
  }, running)
