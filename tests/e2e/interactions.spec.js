import { expect, test } from '@playwright/test'
import { SITE, ready, watchErrors } from './helpers.js'

test('the main navigation reaches every page and marks the current one', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')
  await ready(page)
  const nav = page.getByRole('navigation', { name: 'Main' })

  for (const [label, url, heading] of [
    ['Work', '/work', /Twenty-six portfolio entries/],
    ['Services', '/services', /One person/],
    ['About', '/about', /Backend at the core/],
    ['Contact', '/contact', /Have an idea worth building/],
  ]) {
    await nav.getByRole('link', { name: label }).click()
    await expect(page).toHaveURL(url)
    await expect(page.locator('h1')).toHaveAttribute('aria-label', heading)
    await expect(nav.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page')
    await expect(page).toHaveTitle(/Pragnesh Kalotara/)
  }

  // The logo in the header goes home (the footer no longer repeats the name as a link).
  await page.locator('header').getByRole('link', { name: /Pragnesh Kalotara/ }).first().click()
  await expect(page).toHaveURL('/')
  await expect(page.locator('footer .footer-mark')).toHaveCount(0)
  expect(errors, errors.join('\n')).toEqual([])
})

test('the hero buttons go where they say', async ({ page }) => {
  await page.goto('/')
  await ready(page)
  await page.getByRole('link', { name: 'See all the work' }).click()
  await expect(page).toHaveURL('/work')
  await page.goBack()
  await page.locator('.hero').getByRole('link', { name: 'Discuss a project' }).click()
  await expect(page).toHaveURL('/contact')
})

test.describe('phone menu', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true })

  test('opens as a dialog, traps focus, closes on Escape and returns focus', async ({ page }) => {
    await page.goto('/')
    await ready(page)
    const open = page.getByRole('button', { name: 'Open menu' })
    await expect(open).toHaveAttribute('aria-expanded', 'false')
    await open.click()

    const menu = page.getByRole('dialog', { name: 'Menu' })
    await expect(menu).toBeVisible()
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
    // The page behind cannot be reached.
    await expect(page.locator('.route')).toHaveAttribute('inert', '')

    // Tab many times: focus never leaves the header.
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press('Tab')
      expect(await page.evaluate(() => !!document.activeElement.closest('header.nav'))).toBe(true)
    }

    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(page.locator('.route')).not.toHaveAttribute('inert', '')
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
  })

  test('a link in the menu navigates and closes it', async ({ page }) => {
    await page.goto('/')
    await ready(page)
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page
      .getByRole('dialog', { name: 'Menu' })
      .getByRole('link', { name: /Services/ })
      .click()
    await expect(page).toHaveURL('/services')
    await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden()
    await expect(page.locator('h1')).toBeVisible()
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('')
  })
})

test('every page is shot in the one dark, cinematic look', async ({ browser }) => {
  // Even a visitor whose system is light, with an old saved "light" choice, gets the dark film.
  const light = await browser.newContext({ colorScheme: 'light' })
  await light.addInitScript(() => localStorage.setItem('theme', 'light'))
  const page = await light.newPage()
  for (const path of ['/', '/work', '/services']) {
    await page.goto(path)
    await ready(page)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  }
  await expect(page.getByRole('button', { name: /Switch to (light|dark) theme/ })).toHaveCount(0)
  // Inner pages stand in the dark room with its ember glow; the home page draws its own scenes.
  await expect(page.locator('.cine-ambient')).toHaveCount(1)
  await page.goto('/')
  await ready(page)
  await expect(page.locator('.cine-ambient')).toHaveCount(0)
  await light.close()
})

test('the work page filter narrows the list', async ({ page }) => {
  await page.goto('/work')
  await ready(page)
  // Three indexes: solo client work first, then team contributions, then my own products and experiments.
  const cards = page.locator('.index').nth(0).locator('.irow')
  const rows = page.locator('.index').nth(1).locator('.irow')
  const own = page.locator('.index').nth(2).locator('.irow')
  await expect(cards).toHaveCount(16)
  await expect(rows).toHaveCount(7)
  await expect(own).toHaveCount(3)
  // No project link is down: no Live badge is shown for a paused or offline deployment.
  await expect(page.locator('.live-tag')).toHaveCount(0)

  await page.getByRole('button', { name: /Desktop software/ }).click()
  await expect(page.getByRole('button', { name: /Desktop software/ })).toHaveAttribute('aria-pressed', 'true')
  await expect(cards).toHaveCount(2)
  await expect(rows).toHaveCount(1)
  await expect(page.getByRole('status')).toContainText('Showing 3 of 26 portfolio entries')

  await page.getByRole('button', { name: /Everything/ }).click()
  await expect(cards).toHaveCount(16)

  await cards.first().click()
  await expect(page).toHaveURL(/\/work\/tripkoz$/)
  await expect(page.locator('h1')).toHaveAttribute('aria-label', 'TripKoz')
})

test('a case study links to related projects, the next project and back to the list', async ({ page }) => {
  await page.goto('/work/tripkoz')
  await ready(page)
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work')
  await expect(page.locator('.related')).toHaveCount(3)
  await page.getByRole('navigation', { name: 'More projects' }).getByRole('link', { name: /Next/ }).click()
  await expect(page).toHaveURL(/\/work\/vidyalay$/)
  await expect(page).toHaveTitle(/Vidyalay/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/work/vidyalay`)
})

test('the estimator recalculates and carries its draft to the contact form', async ({ page }) => {
  await page.goto('/services#estimate')
  await ready(page)
  const price = page.locator('.est-price')
  await expect(price).toContainText('₹1,15,000')
  await expect(price).toContainText('₹1,65,000')

  await page.getByRole('button', { name: 'Mobile app', exact: true }).click()
  await page.getByRole('button', { name: /Large/ }).click()
  await page.getByRole('button', { name: 'Android + iOS' }).click()
  await expect(page.getByRole('button', { name: 'Android + iOS' })).toHaveAttribute('aria-pressed', 'true')
  await expect(price).toContainText('₹2,60,000')
  await expect(price).toContainText('₹3,65,000')
  await expect(page.locator('.est-lines li')).toHaveCount(4)

  await page.getByRole('button', { name: /Send this draft/ }).click()
  await expect(page).toHaveURL(/\/contact#contact$/)
  const message = page.getByLabel('The idea, in your own words')
  await expect(message).toHaveValue(/Type: Mobile app/)
  await expect(message).toHaveValue(/Android \+ iOS/)
  await expect(page.getByRole('button', { name: 'Mobile app', exact: true })).toHaveAttribute('aria-pressed', 'true')
})

test('the contact form explains what is missing and never claims success on its own', async ({ page }) => {
  await page.goto('/contact')
  await ready(page)
  const form = page.getByRole('form', { name: 'Project brief' })
  const submit = form.getByRole('button', { name: /Send/ })

  await submit.click()
  await expect(form.getByText('Please tell me your name.')).toBeVisible()
  await expect(form.getByText(/email address or a WhatsApp number/)).toBeVisible()
  await expect(form.getByLabel('Your name')).toHaveAttribute('aria-invalid', 'true')
  await expect(form.getByLabel('Your name')).toBeFocused()
  await expect(form.getByRole('status')).toContainText('Please check the highlighted fields')

  await form.getByLabel('Your name').fill('Test Visitor')
  await form.getByLabel('Email or WhatsApp number').fill('not-an-email')
  await form.getByLabel('The idea, in your own words').fill('A booking system for three clinics with reminders.')
  await submit.click()
  await expect(form.getByText(/does not look like an email address or a phone number/)).toBeVisible()
  await expect(form.getByText('Please tell me your name.')).toBeHidden()

  // Nothing has been sent, so nothing may say it was.
  await expect(form.getByText(/has been sent/)).toHaveCount(0)

  // Length limits are enforced by the browser too.
  await expect(form.getByLabel('Your name')).toHaveAttribute('maxlength', '80')
  await expect(form.getByLabel('The idea, in your own words')).toHaveAttribute('maxlength', '3000')
})

test('accordions open and close with the keyboard', async ({ page }) => {
  await page.goto('/services#faq')
  await ready(page)
  const question = page.getByRole('button', { name: /Who owns the code/ })
  await expect(question).toHaveAttribute('aria-expanded', 'false')
  await question.focus()
  await page.keyboard.press('Enter')
  await expect(question).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText(/You do, fully/)).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(question).toHaveAttribute('aria-expanded', 'false')
})

test('keyboard users can skip straight to the content', async ({ page }) => {
  await page.goto('/')
  await ready(page)
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeInViewport()
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the pages are still readable from top to bottom', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.getByRole('link', { name: 'See all the work' })).toBeVisible()

    // Nothing that normally fades in on scroll is left invisible.
    const hidden = await page.locator('[data-rv]').evaluateAll((els) => els.filter((el) => getComputedStyle(el).opacity !== '1').length)
    expect(hidden).toBe(0)
    // The scenes whose entrances need JavaScript are shown in their finished state instead.
    await expect(page.getByRole('heading', { name: 'A journey through time' })).toBeVisible()
    await expect(page.locator('.cine-tile').first()).toHaveCSS('opacity', '1')
    await expect(page.locator('.cp-card').first()).toHaveCSS('opacity', '1')
    await expect(page.locator('.cine-finale__word')).toHaveCSS('opacity', '1')

    await page.goto('/services')
    await expect(page.getByRole('heading', { name: 'Web apps & SaaS' })).toBeVisible()
    await expect(page.locator('.receipt-total').first()).toContainText('₹3,80,000')
  })
})

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('content is in place straight away and the backdrop holds still', async ({ page }) => {
    await page.goto('/')
    await ready(page)
    // The headline letters are not mid-animation: they sit at their final position.
    const offset = await page
      .locator('h1 .cine-letter')
      .first()
      .evaluate((el) => {
        const a = el.getBoundingClientRect()
        const b = el.parentElement.getBoundingClientRect()
        return Math.abs(a.top - b.top)
      })
    expect(offset).toBeLessThan(40)
    await expect(page.locator('.cursor')).toHaveCount(0)
  })
})

test('the command palette opens from the keyboard, filters, and jumps to a project', async ({ page }) => {
  await page.goto('/')
  await ready(page)
  await page.keyboard.press('Control+k')
  const palette = page.getByRole('dialog', { name: 'Quick navigation' })
  await expect(palette).toBeVisible()
  const field = palette.getByRole('combobox')
  await expect(field).toBeFocused()
  await expect(page.locator('.route')).toHaveAttribute('inert', '')

  await field.fill('pharmadesk')
  await expect(palette.getByRole('option')).toHaveCount(1)
  await page.keyboard.press('Enter')
  await expect(palette).toBeHidden()
  await expect(page).toHaveURL(/\/work\/pharmadesk$/)
  await expect(page.locator('h1')).toHaveAttribute('aria-label', 'PharmaDesk')

  // The header button opens it too, and Escape closes it and returns focus.
  const button = page.getByRole('button', { name: 'Search' })
  await button.click()
  await expect(palette).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(palette).toBeHidden()
  await expect(button).toBeFocused()
})

test('moving between pages plays the curtain and lands on the new page', async ({ page }) => {
  await page.goto('/')
  await ready(page)
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About' }).click()
  await expect(page.locator('.curtain')).toBeVisible()
  await expect(page.locator('h1')).toHaveAttribute('aria-label', /Backend at the core/)
  await expect(page.locator('.curtain')).toHaveCount(0)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})

test('the home scenes: every tool tile arrives at once and twelve projects stand on stage', async ({ page }) => {
  await page.goto('/')
  await ready(page)

  // Before the universe is on screen its tiles wait; once it is, they all arrive together.
  await expect(page.locator('#universe')).not.toHaveClass(/is-live/)
  await page.locator('#universe').scrollIntoViewIfNeeded()
  await expect(page.locator('#universe')).toHaveClass(/is-live/)
  await expect(page.locator('.cine-tile')).toHaveCount(14)

  const cards = page.locator('.cp-deck a')
  await expect(cards).toHaveCount(12)
  await expect(cards.first()).toHaveAttribute('href', '/work/tripkoz')
  await page.getByRole('link', { name: /Browse all \d+ portfolio entries/ }).click()
  await expect(page).toHaveURL('/work')
})

test('the journey: the pointer drives the clock and the buttons work without it', async ({ page }) => {
  await page.goto('/')
  await ready(page)
  const stage = page.locator('.cine-journey__stage')
  await stage.scrollIntoViewIfNeeded()

  // Aim at the far left of the rail: the first stop lights up.
  const box = await stage.boundingBox()
  await page.mouse.move(box.x + box.width * 0.1, box.y + box.height * 0.3)
  await expect(page.locator('.jr-card').first()).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.jr-card.is-on')).toContainText('TUVOC')

  // Keyboard: focusing the last stop moves the hand there too.
  await page.locator('.jr-card').last().focus()
  await expect(page.locator('.jr-card').last()).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.jr-card.is-on')).toContainText('Freelance')
})

test.describe('home page on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  test('the full name, what I build and both buttons are readable at first paint, with no opening titles', async ({ page }) => {
    // Behave like a real phone browser (not an automated one), so the opening titles would play if allowed.
    await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }))
    await page.goto('/', { waitUntil: 'commit' })
    await page.waitForSelector('.cine-hero__pitch', { state: 'attached' })
    await expect(page.locator('html')).not.toHaveClass(/\bintro\b/)
    // Nothing the visitor needs waits for an animation: these are fully opaque from the start.
    for (const sel of ['.cine-hero__who', '.cine-hero__pitch', '.cine-hero__cta', '.cine-hero__foot']) {
      expect(await page.locator(sel).evaluate((el) => getComputedStyle(el).opacity), sel).toBe('1')
    }
    await expect(page.locator('.cine-hero__who')).toContainText('Pragnesh Kalotara')
    await expect(page.locator('.cine-hero__pitch')).toBeInViewport()
    await expect(page.locator('.hero').getByRole('link', { name: 'Discuss a project' })).toBeInViewport()
    await expect(page.locator('.hero').getByRole('link', { name: 'See all the work' })).toBeInViewport()
    // The opening figure comes in a size that fits a phone, not the full original.
    const src = await page.locator('.cine-hero__man img').evaluate((img) => img.currentSrc)
    expect(src).toMatch(/hero-(180|270|360)w\.webp$/)
  })
})

test('on a desktop the opening titles still play once, and can be skipped', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }))
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/\bintro\b/)
  await page.mouse.wheel(0, 10)
  await expect(page.locator('html')).not.toHaveClass(/\bintro\b/)
})

test('three featured cases sit right after the opening, each with my role and a working link', async ({ page }) => {
  await page.goto('/')
  await ready(page)
  const cases = page.locator('#cases .cine-case')
  await expect(cases).toHaveCount(3)
  // Straight after the hero, before the first scene of the film.
  expect(await page.evaluate(() => document.querySelector('#opening').nextElementSibling?.id)).toBe('cases')
  for (let i = 0; i < 3; i++) {
    await expect(cases.nth(i).locator('.cine-case__role')).toContainText('My role:')
    await expect(cases.nth(i).getByRole('link', { name: 'Read the case study' })).toHaveAttribute('href', /^\/work\/[a-z0-9-]+$/)
  }
  // Every deployment is paused or offline today, so no live link is offered.
  await expect(page.getByRole('link', { name: /live product|Live site/ })).toHaveCount(0)
  await cases.first().getByRole('link', { name: 'Read the case study' }).click()
  await expect(page).toHaveURL(/\/work\/tripkoz$/)
  await expect(page.locator('h1')).toHaveAttribute('aria-label', 'TripKoz')
})

test.describe('with reduced motion on a desktop', () => {
  test.use({ reducedMotion: 'reduce' })

  test('the home page project links still work', async ({ page }) => {
    await page.goto('/')
    await ready(page)
    await expect(page.locator('html')).not.toHaveClass(/\bintro\b/)
    await page.locator('#cases').getByRole('link', { name: 'PharmaDesk' }).click()
    await expect(page).toHaveURL(/\/work\/pharmadesk$/)
    await page.goBack()
    await expect(page).toHaveURL(/\/$/)
    await page.locator('#projects').getByRole('link', { name: /Browse all \d+ portfolio entries/ }).click()
    await expect(page).toHaveURL('/work')
  })
})

test('the About page "verify me" link leads to the evidence on the same page', async ({ page }) => {
  await page.goto('/about')
  await ready(page)
  await page.getByRole('link', { name: /verify me/ }).click()
  await expect(page).toHaveURL(/\/about#verify$/)
  const verify = page.locator('#verify')
  await expect(verify).toBeInViewport()
  await expect(verify.getByRole('link', { name: /Open LinkedIn/ })).toBeVisible()
  await expect(verify.getByRole('link', { name: /Open GitHub/ })).toBeVisible()
  await expect(verify.getByRole('link', { name: /Read the CV/ })).toBeVisible()
})

test('a service page states my role, a real example and its limits, and carries the service into the contact form', async ({ page }) => {
  await page.goto('/services/android-app-development')
  await ready(page)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kotlin')
  await expect(page.getByRole('heading', { name: /My role/ })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Read the TripKoz case study' })).toHaveAttribute('href', '/work/tripkoz')
  await expect(page.getByRole('heading', { name: /What this does not include/ })).toBeVisible()

  await page.getByRole('link', { name: /Discuss your project/ }).first().click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(page.locator('.form-service')).toContainText('Android app development')
  await expect(page.getByRole('button', { name: 'Mobile app', exact: true })).toHaveAttribute('aria-pressed', 'true')
  // The visitor can drop the preselection.
  await page.locator('.form-service').getByRole('button', { name: 'Remove' }).click()
  await expect(page.locator('.form-service')).toHaveCount(0)
})

test('/services lists every service, industry and hiring page as plain links', async ({ page }) => {
  await page.goto('/services')
  await ready(page)
  const directory = page.locator('.services-directory')
  for (const name of ['Frontend development', 'Android app development', 'AI & automation', 'Pharmacy software', 'Freelance developer in Ahmedabad']) {
    await expect(directory.getByRole('link', { name, exact: true })).toBeVisible()
  }
  await directory.getByRole('link', { name: 'Bus & fleet tracking', exact: true }).click()
  await expect(page).toHaveURL(/\/solutions\/school-bus-tracking-software$/)
  await expect(page.getByRole('link', { name: 'Read the TripKoz case study' })).toBeVisible()
})

test('the AI page separates telephony, voice summaries and automation honestly', async ({ page }) => {
  await page.goto('/services/ai-development')
  await ready(page)
  await expect(page.getByRole('heading', { name: /Calling and voice/ })).toBeVisible()
  await expect(page.getByText(/have not shipped an autonomous voice agent/)).toBeVisible()
  await expect(page.getByRole('heading', { name: /n8n and workflow automation/ })).toBeVisible()
})
