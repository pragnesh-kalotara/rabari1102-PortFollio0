import { expect, test } from '@playwright/test'
import { expectNoHorizontalOverflow, metaFor, paths, ready, watchErrors } from './helpers.js'

// Every URL in the sitemap: loads, has the right <head>, one <h1>, and no errors.
for (const path of paths) {
  test(`${path} loads with its own metadata`, async ({ page }) => {
    const errors = watchErrors(page)
    const response = await page.goto(path)
    expect(response.status()).toBe(200)
    await ready(page)

    const meta = metaFor(path)
    await expect(page).toHaveTitle(meta.title)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', meta.description)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.thepragnesh.in${path === '/' ? '/' : path}`)
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `https://www.thepragnesh.in${path === '/' ? '/' : path}`)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('main#main')).toBeVisible()
    await expectNoHorizontalOverflow(page)
    expect(errors, errors.join('\n')).toEqual([])
  })
}

test('the HTML itself carries the content and metadata, before any JavaScript', async ({ request }) => {
  for (const path of ['/', '/work/pharmadesk', '/services', '/about', '/services/saas-development', '/faq']) {
    const html = await (await request.get(path)).text()
    const meta = metaFor(path)
    expect(html, path).toContain(`<link rel="canonical" href="https://www.thepragnesh.in${path === '/' ? '/' : path}" />`)
    expect(html, path).toContain('application/ld+json')
    // One real heading with words in it (the home H1 is visible text; inner pages use aria-label).
    const h1 = html.match(/<h1([^>]*)>([\s\S]*?)<\/h1>/)
    expect(h1, path).toBeTruthy()
    const words = (h1[1].match(/aria-label="([^"]*)"/)?.[1] || h1[2].replace(/<[^>]+>/g, '')).trim()
    expect(words.length, path).toBeGreaterThan(4)
    expect(html.length, `${path} should be real HTML, not an empty shell`).toBeGreaterThan(20_000)
    expect(html, path).toContain(meta.description.replace(/&/g, '&amp;').replace(/"/g, '&quot;'))
  }
})

test('a URL that does not exist answers 404 and is not indexable', async ({ page }) => {
  for (const path of ['/this-page-does-not-exist', '/work/not-a-project']) {
    const response = await page.goto(path)
    expect(response.status(), path).toBe(404)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow')
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)
    await expect(page.locator('h1')).toHaveAttribute('aria-label', 'This page wandered off.')
    await expect(page.getByRole('link', { name: 'Back home' })).toBeVisible()
  }
})

test('a trailing slash redirects to the clean URL', async ({ request }) => {
  const response = await request.get('/work/tripkoz/', { maxRedirects: 0 })
  expect(response.status()).toBe(308)
  expect(response.headers().location).toBe('/work/tripkoz')
})

test('robots.txt and the sitemap list the real pages', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toContain('Sitemap: https://www.thepragnesh.in/sitemap.xml')
  // Commented-out lines (the optional AI-training opt-out) do not count.
  expect(robots).not.toMatch(/^Disallow: \/\s*$/m)

  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const path of paths) expect(sitemap).toContain(`<loc>https://www.thepragnesh.in${path === '/' ? '/' : path}</loc>`)
  expect(sitemap.match(/<url>/g)).toHaveLength(paths.length)
})

test('old one-page links still land on the right section', async ({ page }) => {
  await page.goto('/#estimate')
  await expect(page).toHaveURL(/\/services#estimate$/)
  await expect(page.locator('#estimate')).toBeInViewport()

  await page.goto('/#faq')
  await expect(page).toHaveURL(/\/services#faq$/)
})

test('every internal link on every main page points at a page that exists', async ({ page, request }) => {
  const seen = new Set()
  for (const path of ['/', '/work', '/services', '/about', '/contact', '/work/tripkoz']) {
    await page.goto(path)
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
    hrefs.forEach((h) => seen.add(h.split('#')[0] || '/'))
  }
  for (const href of seen) {
    const response = await request.get(href)
    expect(response.status(), href).toBe(200)
  }
  expect(seen.size).toBeGreaterThan(15)
})

test('every FAQ answer is in the HTML, not only the open one', async ({ request, page }) => {
  const { allFaqs } = await import('../../src/data/faq.js')
  const html = await (await request.get('/faq')).text()
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  for (const f of allFaqs) expect(html, f.q).toContain(esc(f.a))

  // Closed answers are hidden from people and assistive tech until their question is opened.
  await page.goto('/faq')
  await ready(page)
  const first = page.locator('.faq-item').first()
  await expect(first.locator('.faq-a')).toBeHidden()
  await first.getByRole('button').click()
  await expect(first.locator('.faq-a')).toBeVisible()
  await expect(first.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
})

test('landing pages link to the work that proves them', async ({ page }) => {
  await page.goto('/solutions/pharmacy-management-software')
  await ready(page)
  await page
    .getByRole('link', { name: /PharmaDesk/ })
    .first()
    .click()
  await expect(page).toHaveURL(/\/work\/pharmadesk$/)
  await expect(page.getByRole('link', { name: 'Pharmacy software', exact: true })).toBeVisible()
})

test('a page in its own chunk opens by in-app navigation and updates the head', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')
  await ready(page)
  await page
    .locator('#in-short')
    .getByRole('link', { name: /SaaS development/ })
    .click()
  await expect(page).toHaveURL(/\/services\/saas-development$/)
  await expect(page.locator('h1')).toHaveAttribute('aria-label', /Your SaaS product/)
  await expect(page).toHaveTitle(metaFor('/services/saas-development').title)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.thepragnesh.in/services/saas-development')
  expect(errors, errors.join('\n')).toEqual([])
})

test('the home page heading says who, what and where in visible words', async ({ page }) => {
  await page.goto('/')
  await ready(page)
  const h1 = page.locator('h1')
  await expect(h1).toHaveCount(1)
  await expect(h1).toBeVisible()
  await expect(h1).toContainText('Pragnesh Kalotara')
  await expect(h1).toContainText('Ahmedabad, Gujarat')
  // The giant wordmark is artwork, kept out of the heading and the accessibility tree.
  await expect(page.locator('.cine-name')).toHaveAttribute('aria-hidden', 'true')
})

test('a project whose public site is down says so instead of linking to an error page', async ({ page }) => {
  await page.goto('/work/tripkoz')
  await ready(page)
  await expect(page.getByRole('link', { name: /Open the live product/ })).toHaveCount(0)
  await expect(page.locator('.pp-offline')).toContainText('offline')
})
