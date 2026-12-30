// The facts a visitor decides on: whether I am available, what a project is ready for, and which
// step comes next. Also that a page reached by a click has the same <head> as one opened directly.
import { expect, test } from '@playwright/test'
import { availabilityOn, profile } from '../../src/data/site.js'
import { caseAction, getProject, projects, statusOf } from '../../src/data/projects.js'
import { SITE, ready, watchErrors } from './helpers.js'

// ── Availability, and the day changing ──────────────────────────────────────
// The clock is set to the last second of a day in India and to the second after it, seen from three
// time zones: the last day of the availability line if it has one, or else New Year's Eve, when the
// line has to stay and the year in the footer changes. The HTML was written on an earlier day, so
// React has to change what depends on the date without a hydration error.
const last = Date.parse(`${profile.availableUntil || `${new Date().getUTCFullYear() + 1}-12-31`}T23:59:59+05:30`)
const dayOf = (t) => new Date(t + 5.5 * 36e5).toISOString().slice(0, 10)
const yearOf = (t) => new RegExp(`© ?${dayOf(t).slice(0, 4)}`)

for (const timezoneId of ['Asia/Kolkata', 'America/Los_Angeles', 'Pacific/Kiritimati']) {
  for (const [name, now] of [
    ['the last second of the last day', last],
    ['one second later', last + 1000],
  ]) {
    test(`availability at ${name}, seen from ${timezoneId}`, async ({ browser, baseURL }) => {
      const page = await browser.newPage({ baseURL, timezoneId, viewport: { width: 1280, height: 800 } })
      const errors = watchErrors(page)
      await page.clock.setFixedTime(now)
      const { open, text } = availabilityOn(dayOf(now))
      expect(open).toBe(!profile.availableUntil || now === last)
      const other = open ? profile.availabilityLater : profile.availability
      for (const path of ['/', '/contact', '/hire/freelance-developer-ahmedabad']) {
        await page.goto(path)
        await ready(page)
        await expect(page.locator('main').getByText(text).first(), path).toBeVisible()
        await expect(page.getByText(other), path).toHaveCount(0)
        await expect(page.getByText(yearOf(now)).first(), path).toBeAttached()
      }
      expect(errors, errors.join('\n')).toEqual([])
      await page.close()
    })
  }
}

test('a tab left open over the last night catches up when the visitor returns', async ({ page }) => {
  await page.clock.setFixedTime(last)
  await page.goto('/contact')
  await ready(page)
  await expect(page.getByText(profile.availability).first()).toBeVisible()
  await expect(page.getByText(yearOf(last)).first()).toBeAttached()
  await page.clock.setFixedTime(last + 1000)
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await expect(page.getByText(yearOf(profile.availableUntil ? last : last + 1000)).first()).toBeAttached()
  const { text } = availabilityOn(dayOf(last + 1000))
  await expect(page.getByText(text).first()).toBeVisible()
  if (profile.availableUntil) await expect(page.getByText(profile.availability)).toHaveCount(0)
})

// ── One head per page, however it was reached ───────────────────────────────
const headOf = (html) => {
  const doc = typeof html === 'string' ? new DOMParser().parseFromString(html, 'text/html') : document
  const tags = [...doc.head.querySelectorAll('meta[name], meta[property], link[rel="canonical"]')].map((el) => [
    el.getAttribute('property') || el.getAttribute('name') || 'canonical',
    el.getAttribute('content') || el.getAttribute('href'),
  ])
  const data = JSON.parse(doc.head.querySelector('script[type="application/ld+json"]').textContent)
  return { title: doc.title, tags: tags.sort((a, b) => (a[0] < b[0] ? -1 : 1)), data }
}

test('a page opened by a click has the same title, summary, share card and data as a fresh one', async ({ page, request }) => {
  await page.goto('/')
  await ready(page)
  // Through every kind of page, with and without a share card of its own, and back.
  for (const path of [
    '/work',
    '/work/tripkoz',
    '/contact',
    '/services',
    '/services/api-development',
    '/work/besecure',
    '/hire/freelance-developer-ahmedabad',
    '/faq',
    '/',
  ]) {
    await page.evaluate((to) => {
      window.history.pushState({}, '', to)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }, path)
    const fresh = await page.evaluate(headOf, await (await request.get(path)).text())
    await expect.poll(() => page.evaluate(headOf), { message: path }).toEqual(fresh)
  }
})

// ── The step at the end of a case study ─────────────────────────────────────
test('every case study says what can be seen today and offers one honest next step', async ({ page }) => {
  for (const id of ['tripkoz', 'besecure', 'experiments', 'velocity']) {
    const project = getProject(id)
    const action = caseAction(project)
    await page.goto(`/work/${id}`)
    await ready(page)
    const box = page.locator('main .case-action')
    await expect(box, id).toHaveCount(1)
    for (const [part, state] of statusOf(project)) {
      await expect(box.getByText(part, { exact: true }), id).toBeVisible()
      await expect(box.getByText(state, { exact: true }), id).toBeVisible()
    }
    await expect(box.getByRole('link', { name: action.label })).toHaveAttribute('href', '/contact')
    if (project.kind === 'team') await expect(page.getByRole('link', { name: /walkthrough/i }), id).toHaveCount(0)
    // It comes before the related projects, inside the main content.
    const order = await page.locator('main .pp-body, main .pp-action, main .pp-related').evaluateAll((els) => els.map((el) => el.className))
    expect(order.slice(0, 3), id).toEqual(['pp-body', 'pp-action', 'pp-related'])
    // A button for a live link or a recording appears only when the project has one.
    await expect(box.getByRole('link', { name: /Open it/ })).toHaveCount(project.liveStatus === 'live' ? 1 : 0)
    await expect(box.getByRole('link', { name: /Watch the recording/ })).toHaveCount(project.walkthrough ? 1 : 0)
  }
})

test('the case study tells the form which project it is, and the address stays clean', async ({ page }) => {
  await page.goto('/work/tripkoz')
  await ready(page)
  await page.getByRole('link', { name: caseAction(getProject('tripkoz')).label }).click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(page.getByRole('form', { name: 'Project brief' })).toContainText('Walkthrough: TripKoz')
  const { url, state, stored } = await page.evaluate(() => ({
    url: location.href,
    state: JSON.stringify(history.state),
    stored: JSON.stringify([{ ...localStorage }, { ...sessionStorage }]),
  }))
  for (const text of [url, state, stored]) expect(text).not.toMatch(/tripkoz|walkthrough/i)
  // Only that visit: opened again, the form starts empty.
  await page.reload()
  await ready(page)
  await expect(page.getByRole('form', { name: 'Project brief' })).not.toContainText('Walkthrough')
})

test('the three public repositories are linked where they are described', async ({ page }) => {
  const { links } = getProject('experiments')
  await page.goto('/work/experiments')
  for (const { name, url } of links) await expect(page.locator('main').getByRole('link', { name: `${name} on GitHub` })).toHaveAttribute('href', url)
  await page.goto('/services/api-development')
  for (const name of ['TelemetryOS', 'VoxDesk']) await expect(page.locator(`main a[href="${links.find((l) => l.name === name).url}"]`).first()).toBeVisible()
  await page.goto('/services/ai-development')
  for (const name of ['DataPilot', 'VoxDesk']) await expect(page.locator(`main a[href="${links.find((l) => l.name === name).url}"]`).first()).toBeVisible()
})

test('drawn previews are labelled, screenshots are not', async ({ page }) => {
  const drawn = projects.find((p) => p.imageKind === 'illustration')
  await page.goto(`/work/${drawn.id}`)
  await expect(page.locator('.cover-note').first()).toHaveText('Interface preview')
  await page.goto('/work/tripkoz')
  await expect(page.locator('.cover-note')).toHaveCount(0)
})

test('share pictures are real files of the promised size', async ({ page, request }) => {
  for (const path of ['/', '/hire/freelance-developer-ahmedabad', '/work/tripkoz', '/about']) {
    const html = await (await request.get(path)).text()
    const src = html.match(/<meta property="og:image" content="([^"]+)"/)[1]
    expect(src.startsWith(`${SITE}/`)).toBe(true)
    const response = await request.get(src.slice(SITE.length))
    expect(response.status(), src).toBe(200)
    expect(response.headers()['content-type'], src).toBe('image/jpeg')
  }
  await page.goto('/')
  const size = await page.evaluate(async () => {
    const img = new Image()
    img.src = new URL(document.querySelector('meta[property="og:image"]').content).pathname
    await img.decode()
    return [img.naturalWidth, img.naturalHeight]
  })
  expect(size).toEqual([1200, 630])
})
