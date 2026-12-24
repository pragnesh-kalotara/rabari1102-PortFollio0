// The quick search as a visitor uses it. Which page belongs to which question is tested without a
// browser in tests/unit/search.test.mjs; this is about the window itself.
import { test, expect } from '@playwright/test'
import { ready } from './helpers'

const open = async (page, path = '/services') => {
  await page.goto(path)
  await ready(page)
  await page.keyboard.press('Control+k')
  const search = page.getByRole('dialog', { name: 'Quick navigation' })
  await expect(search.getByRole('combobox')).toBeFocused()
  return {
    search,
    field: search.getByRole('combobox'),
    options: search.getByRole('option'),
    chosen: search.getByRole('option', { selected: true }),
    status: search.getByRole('status'),
  }
}

test.describe('what is found', () => {
  test('typing a question puts the right pages on top', async ({ page }) => {
    const { field, options, chosen, status } = await open(page)
    for (const [question, ...names] of [
      ['freelancer', 'Freelance developer in Ahmedabad', 'Remote developer from India'],
      ['Hire me', 'Freelance developer in Ahmedabad', 'Remote developer from India'],
      ['NODE JS', 'API & backend'],
      ['nestjs', 'API & backend'],
      ['billing', 'Pharmacy software', 'PharmaDesk'],
      ['clinic', 'Booking systems', 'Vedhasaya'],
      ['school-bus', 'Bus & fleet tracking', 'TripKoz'],
      ['  ahmedabad ', 'Freelance developer in Ahmedabad'],
    ]) {
      await field.fill('')
      await field.pressSequentially(question)
      for (const [i, name] of names.entries()) await expect(options.nth(i), question).toContainText(name)
      await expect(chosen).toHaveCount(1)
      await expect(chosen).toContainText(names[0])
      await expect(status).toHaveText(/^\d+ results?$/)
    }
  })

  test('an unknown term offers the contact options, and Enter stays on the site', async ({ page }) => {
    const { search, field, options, chosen, status } = await open(page)
    // Letter by letter, because the list passes through every stage on the way ("zebra c" finds "Call me").
    await field.pressSequentially('Zebra crossing?!')
    await expect(search.getByText('Nothing on this site matches “Zebra crossing?!”.', { exact: true })).toBeVisible()
    await expect(status).toContainText('Nothing on this site matches “Zebra crossing?!”.')
    await expect(options).toHaveText([/^Send a brief/, /^Message on WhatsApp/, /^Send an email/, /^Call me/])
    await expect(chosen).toContainText('Send a brief')

    await field.press('Enter')
    await expect(search).toBeHidden()
    await expect(page).toHaveURL(/\/contact#brief$/)
    await expect(page.locator('#brief')).toBeInViewport()
  })

  test('a question that is only partly known offers the closest pages first', async ({ page }) => {
    const { search, field, options, chosen } = await open(page)
    await field.pressSequentially('blockchain Ahmedabad')
    await expect(search.getByText('No page matches all of “blockchain Ahmedabad”.', { exact: true })).toBeVisible()
    await expect(search.getByText('Closest pages', { exact: true })).toBeVisible()
    await expect(chosen).toContainText('Freelance developer in Ahmedabad')
    await expect(options.filter({ hasText: 'Send a brief' })).toHaveCount(1)
  })

  test('punctuation alone is not a question, and code is shown as text', async ({ page }) => {
    const { search, field, options } = await open(page)
    const all = await options.count()
    expect(all).toBeGreaterThan(60)
    for (const nothing of ['...', '   ', '?!', '—']) {
      await field.fill(nothing)
      await expect(options).toHaveCount(all)
    }
    const dialogs = []
    page.on('dialog', (d) => (dialogs.push(d.message()), d.dismiss()))
    await field.fill('<img src=x onerror=confirm(1)>')
    await expect(search.locator('.cmdk-empty')).toHaveText('Nothing on this site matches “<img src=x onerror=confirm(1)>”.')
    await expect(search.locator('img')).toHaveCount(0)
    expect(dialogs).toEqual([])
  })
})

test.describe('the keyboard', () => {
  test('arrow keys go round the list, Tab stays in the field, and every step is announced', async ({ page }) => {
    const { field, options, chosen } = await open(page)
    await field.fill('tripkoz')
    const n = await options.count()
    expect(n).toBeGreaterThan(2)
    const current = async (i) => {
      await expect(options.nth(i)).toHaveAttribute('aria-selected', 'true')
      await expect(chosen).toHaveCount(1)
      await expect(field).toHaveAttribute('aria-activedescendant', await options.nth(i).getAttribute('id'))
    }
    await current(0)
    await field.press('ArrowDown')
    await current(1)
    await field.press('ArrowUp')
    await field.press('ArrowUp')
    await current(n - 1)
    await expect(options.nth(n - 1)).toBeInViewport()
    await field.press('ArrowDown')
    await current(0)
    await field.press('Tab')
    await field.press('Shift+Tab')
    await expect(field).toBeFocused()
    // A new letter starts again at the best match.
    await field.press('ArrowDown')
    await field.fill('tripko')
    await current(0)
  })

  test('Escape, the close button and a click outside close it, give the focus back and forget the text', async ({ page }) => {
    await page.goto('/services')
    await ready(page)
    const button = page.getByRole('button', { name: 'Search', exact: true })
    const search = page.getByRole('dialog', { name: 'Quick navigation' })
    for (const close of [
      () => page.keyboard.press('Escape'),
      () => search.getByRole('button', { name: 'Close', exact: true }).click(),
      () => page.mouse.click(12, 400),
      () => page.keyboard.press('Control+k'),
    ]) {
      await button.click()
      await expect(search.getByRole('combobox')).toHaveValue('')
      await search.getByRole('combobox').fill('clinic')
      await close()
      await expect(search).toBeHidden()
      await expect(button).toBeFocused()
      await expect(page.locator('.route')).not.toHaveAttribute('inert')
    }
    await expect(page).toHaveURL(/\/services$/)
  })

  test('letters typed while the search is still downloading are kept', async ({ page }) => {
    let deliver
    const held = new Promise((resolve) => (deliver = resolve))
    await page.route(/CommandPalette-.*\.js/, async (route) => {
      await held
      await route.continue()
    })
    await page.goto('/services')
    await ready(page)
    await page.keyboard.press('Control+k')
    await page.keyboard.type('Vedhasayaa')
    await page.keyboard.press('Backspace')
    deliver()
    const search = page.getByRole('dialog', { name: 'Quick navigation' })
    await expect(search.getByRole('combobox')).toHaveValue('Vedhasaya')
    await page.keyboard.type(' clinic')
    await expect(search.getByRole('combobox')).toHaveValue('Vedhasaya clinic')
    await expect(search.getByRole('option', { selected: true })).toContainText('Vedhasaya')
  })

  test('a pointer that only rests on the list does not take the highlight', async ({ page }) => {
    const { field, options, chosen } = await open(page)
    const box = await options.nth(3).boundingBox()
    await page.mouse.move(box.x + 40, box.y + 20)
    await page.mouse.move(box.x + 44, box.y + 22)
    await expect(options.nth(3)).toHaveAttribute('aria-selected', 'true')
    // The rows change under the pointer now.
    await field.pressSequentially('react')
    await page.waitForTimeout(300)
    await expect(chosen).toContainText('Frontend development')
  })
})

test('a choice that is a place on another page goes to that place', async ({ page }) => {
  await page.goto('/faq')
  await ready(page)
  await page.keyboard.press('Control+k')
  await page.getByRole('combobox').fill('toolbox')
  await page.getByRole('option', { name: /^Tools/ }).click()
  await expect(page).toHaveURL('/#universe')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  // Under the header, not somewhere near it.
  await expect
    .poll(() => page.locator('#universe').evaluate((el) => Math.round(el.getBoundingClientRect().top)), { message: 'top of the scene' })
    .toBeLessThan(120)
  await expect(page.locator('#universe')).toBeInViewport()
})

test('what is typed goes nowhere: not into an address, a request or the browser’s storage', async ({ page, context }) => {
  const sent = []
  context.on('request', (r) => sent.push(r.url() + (r.postData() || '')))
  await page.addInitScript(() => {
    window.opened = []
    window.open = (...args) => (window.opened.push(args), null)
    window.dataLayer = []
  })
  const { search, field, options } = await open(page)
  const secret = 'Priya 98765 43210'
  await field.fill(secret)
  await options.filter({ hasText: 'Message on WhatsApp' }).click()
  await expect(search).toBeHidden()
  const seen = await page.evaluate(() => ({
    opened: window.opened,
    events: JSON.stringify(window.dataLayer),
    storage: JSON.stringify([{ ...localStorage }, { ...sessionStorage }]),
    url: location.href,
    state: JSON.stringify(history.state),
  }))
  // One plain address without a prefilled text, in a new tab that cannot reach back.
  expect(seen.opened).toEqual([[expect.stringMatching(/^https:\/\/wa\.me\/\d+$/), '_blank', 'noopener']])
  for (const text of [seen.events, seen.storage, seen.url, seen.state, ...sent]) expect(decodeURIComponent(text)).not.toMatch(/Priya|98765/)
})

test('if the search cannot be downloaded, the page that links to everything opens instead', async ({ page }) => {
  await page.route(/CommandPalette-.*\.js/, (route) => route.abort())
  await page.goto('/about')
  await ready(page)
  await page.keyboard.press('Control+k')
  await expect(page).toHaveURL(/\/services$/)
  await expect(page.getByRole('navigation', { name: 'Hiring' }).getByRole('link')).toHaveCount(2)
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true })

  test('names fit, the hint sits below them, and a real button closes it', async ({ page }) => {
    await page.goto('/services')
    await ready(page)
    await page.getByRole('button', { name: 'Search', exact: true }).tap()
    const search = page.getByRole('dialog', { name: 'Quick navigation' })
    const field = search.getByRole('combobox')
    for (const text of ['', 'developer', 'react', 'zebra']) {
      await field.fill(text)
      const bad = await search.evaluate((el) => {
        const edge = el.getBoundingClientRect()
        return [...el.querySelectorAll('.cmdk-item')].flatMap((row) => {
          const label = row.querySelector('.cmdk-label')
          const r = row.getBoundingClientRect()
          const inside = r.left >= edge.left && r.right <= edge.right && row.offsetHeight >= 44 && label.getBoundingClientRect().right <= r.right
          return inside && label.scrollWidth <= label.clientWidth ? [] : [label.textContent]
        })
      })
      expect(bad, text).toEqual([])
    }
    const close = search.getByRole('button', { name: 'Close', exact: true })
    await expect(close).toHaveText(/Close/)
    expect(await close.evaluate((el) => Math.min(el.offsetWidth, el.offsetHeight))).toBeGreaterThanOrEqual(44)
    await close.tap()
    await expect(search).toBeHidden()
  })
})
