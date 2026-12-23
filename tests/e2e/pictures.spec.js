import { expect, test } from '@playwright/test'

// Every picture tells the browser how wide it will be drawn (`sizes`), and the browser picks the copy
// to download from that. A wrong width costs nothing you can see, only the visitor's data, so these
// tests compare what each picture says with how wide it really is.

const WINDOWS = [
  { width: 360, height: 740, phone: true },
  { width: 390, height: 844, phone: true },
  { width: 430, height: 932, phone: true },
  { width: 768, height: 1024, phone: true },
  { width: 1363, height: 768 },
  { width: 1440, height: 900 },
]
const PAGES = ['/', '/work', '/work/president-hotel']

async function open(browser, { width, height, phone }, path) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: phone ? 3 : 1,
    isMobile: Boolean(phone),
    hasTouch: Boolean(phone),
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  const files = []
  page.on('request', (r) => files.push(new URL(r.url()).pathname))
  await page.goto(path)
  return { context, page, files }
}

for (const size of WINDOWS) {
  test(`${size.width}px: each picture says how wide it is drawn`, async ({ browser }) => {
    for (const path of PAGES) {
      const { context, page } = await open(browser, size, path)
      const wrong = await page.evaluate(async () => {
        const shown = [...document.querySelectorAll('img[srcset]')].filter((i) => i.offsetWidth)
        for (const i of shown) i.loading = 'eager'
        for (let tries = 0; tries < 100 && !shown.every((i) => i.complete && i.naturalWidth); tries++) await new Promise((r) => setTimeout(r, 50))
        const opening = document.querySelector('.cine-hero__man img')
        // With width copies the browser reports the announced width as the natural one.
        return shown
          .map((i) => ({
            file: i.currentSrc.split('/').pop(),
            says: i.naturalWidth,
            drawn: i.offsetWidth,
            again: i !== opening && i.currentSrc === opening?.currentSrc,
          }))
          .filter((i) => !i.again && (i.says > i.drawn * 1.12 + 4 || i.says < i.drawn * 0.9))
      })
      expect(wrong, path).toEqual([])
      await context.close()
    }
  })
}

test('a phone downloads small figures, and none that it hides', async ({ browser }) => {
  const { context, page, files } = await open(browser, { width: 390, height: 844, phone: true }, '/')
  // Half a second after the page has settled, the figures of the scenes further down are fetched.
  await expect.poll(() => files.filter((f) => /\/cine\/(universe|finale)-480w\.webp$/.test(f)).length, { timeout: 8000 }).toBe(2)
  await page.waitForTimeout(300)
  const figures = files.filter((f) => f.startsWith('/cine/'))
  expect(figures).not.toContain('/cine/universe.webp')
  expect(figures).not.toContain('/cine/finale.webp')
  expect(figures.filter((f) => /journey|projects/.test(f))).toEqual([])
  await context.close()
})

test('the work list on a phone loads thumbnails', async ({ browser }) => {
  const { context, page, files } = await open(browser, { width: 390, height: 844, phone: true }, '/work')
  await page.locator('.irow-cover img').first().scrollIntoViewIfNeeded()
  await expect.poll(() => files.filter((f) => f.startsWith('/shots/')).length).toBeGreaterThan(3)
  expect(files.filter((f) => f.startsWith('/shots/') && !f.endsWith('-480w.webp'))).toEqual([])
  await context.close()
})
