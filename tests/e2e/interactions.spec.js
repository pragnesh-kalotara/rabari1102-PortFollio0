import { expect, test } from '@playwright/test'
import { liveLink, projects } from '../../src/data/projects.js'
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
  await page
    .locator('header')
    .getByRole('link', { name: /Pragnesh Kalotara/ })
    .first()
    .click()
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
  await expect(rows).toHaveCount(6)
  await expect(own).toHaveCount(4)
  // A Live badge for each project that can be opened, and none for a paused or offline one.
  const live = projects.filter(liveLink)
  await expect(page.locator('.live-tag')).toHaveCount(live.length)
  for (const p of live) await expect(page.locator(`.irow[href="/work/${p.id}"] .live-tag`)).toHaveCount(1)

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

test('the work list: hovering never blanks another row, and the picture stays on screen beside the name', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 700 })
  await page.goto('/work')
  await ready(page)
  const rows = page.locator('.irow')
  for (const [i, x] of [
    [2, 0.15],
    [3, 0.5],
    [4, 0.9],
  ]) {
    await rows.nth(i).evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 300, behavior: 'instant' }))
    const row = await rows.nth(i).boundingBox()
    await page.mouse.move(1366 * x, row.y + row.height / 2)
    const cover = rows.nth(i).locator('.irow-cover')
    await expect(cover).toHaveCSS('opacity', '1')
    // A half-transparent row that holds a fixed picture is not drawn again by Chrome: dim by colour only.
    expect(await rows.evaluateAll((all) => all.filter((el) => getComputedStyle(el).opacity !== '1').length)).toBe(0)
    await expect
      .poll(async () => {
        const c = await cover.boundingBox()
        const name = await rows.nth(i).locator('.irow-title').boundingBox()
        return c.x >= name.x + name.width - 4 && c.x + c.width <= 1366 && c.y >= 0 && c.y + c.height <= 700
      })
      .toBe(true)
  }
})

for (const [width, height] of [
  [1862, 865],
  [1366, 650],
  [1101, 800],
  [1024, 768],
]) {
  test(`the projects stage at ${width}px: no project's name is covered`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await ready(page)
    await page.locator('#projects').scrollIntoViewIfNeeded()
    await expect(page.locator('#projects')).toHaveClass(/is-live/)
    const covered = () =>
      page.locator('.cp-card').evaluateAll((cards) =>
        cards
          .filter((card) => {
            const cap = card.querySelector('.cp-card__title')
            cap.scrollIntoView({ block: 'center', behavior: 'instant' })
            const r = cap.getBoundingClientRect()
            return [0.05, 0.35, 0.65, 0.95].some((k) => !card.contains(document.elementFromPoint(r.left + r.width * k, r.top + r.height / 2)))
          })
          .map((card) => card.querySelector('.cp-card__title').textContent),
      )
    await expect.poll(covered).toEqual([])
  })
}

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

test('the services page shows no prices, and /pricing goes to it', async ({ page }) => {
  await page.goto('/services')
  await ready(page)
  await expect(page.getByRole('heading', { name: 'Web apps & SaaS' })).toBeVisible()
  await expect(page.locator('main')).not.toContainText('₹')
  await page.goto('/pricing')
  await expect(page).toHaveURL(/\/services$/)
})

test('the contact form explains what is missing and never claims success on its own', async ({ page }) => {
  await page.goto('/contact')
  await ready(page)
  const form = page.getByRole('form', { name: 'Project brief' })
  const submit = form.getByRole('button', { name: 'Continue to WhatsApp' })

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

// Opening one item folds the one above it. The heading just touched used to leave the screen with it.
test.describe('lists that keep one item open', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })

  for (const [path, headings] of [
    ['/', '.cs-panel__head button'],
    ['/services', '.faq-h button'],
    ['/about', '.exp-head'],
  ]) {
    test(`a heading that is tapped stays under the finger: ${path}`, async ({ page }) => {
      await page.goto(path)
      await ready(page)
      const heading = page.locator(headings).nth(1)
      await heading.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 300, behavior: 'instant' }))
      await page.waitForTimeout(1500) // its own entrance, which moves it a little
      const top = () => heading.evaluate((el) => el.getBoundingClientRect().top)
      const before = await top()
      await expect(heading).toHaveAttribute('aria-expanded', 'false')
      await heading.tap()
      await expect(heading).toHaveAttribute('aria-expanded', 'true')
      for (let i = 0; i < 6; i++) {
        expect(Math.abs((await top()) - before), 'pixels moved').toBeLessThan(12)
        await page.waitForTimeout(100)
      }
      expect(Math.abs((await top()) - before), 'pixels moved in the end').toBeLessThanOrEqual(2)
    })
  }

  test('moving down the services with the keyboard keeps each heading on screen', async ({ page }) => {
    await page.goto('/')
    await ready(page)
    const headings = page.locator('.cs-panel__head button')
    await headings.first().focus()
    for (let i = 1; i < (await headings.count()); i++) {
      // The open panel may hold links; they come before the next heading.
      const links = page.locator('.cs-panel.is-on .cs-panel__body a')
      for (let k = 0, n = await links.count(); k < n; k++) {
        await page.keyboard.press('Tab')
        await expect(links.nth(k)).toBeFocused()
        await expect(links.nth(k)).toBeInViewport({ ratio: 1 })
      }
      await page.keyboard.press('Tab')
      await expect(headings.nth(i)).toBeFocused()
      await expect(headings.nth(i)).toBeInViewport({ ratio: 1 })
    }
  })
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
    await expect(page.locator('.cine-case__copy').first()).toHaveCSS('opacity', '1')
    await expect(page.locator('.cine-case__media').first()).toHaveCSS('clip-path', 'none')

    await page.goto('/services')
    await expect(page.getByRole('heading', { name: 'Web apps & SaaS' })).toBeVisible()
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
  await expect(palette.getByRole('option', { selected: true })).toContainText('PharmaDesk')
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

test.describe('page changes when the next page is slow, missing, or no longer wanted', () => {
  // The service pages live in a file of their own, which these tests hold back or break.
  const FILE = /\/assets\/LandingPage[^/]*\.js/
  const NEXT = '/services/ai-development'
  const fromServices = async (page) => {
    await page.goto('/services')
    await ready(page)
    await page.locator('.services-directory').getByRole('link', { name: 'AI & automation', exact: true }).click()
  }

  test('the curtain stays closed until a slow page has arrived, so it never opens on an empty one', async ({ page }) => {
    await page.route(FILE, async (route) => {
      await new Promise((r) => setTimeout(r, 2000))
      await route.continue()
    })
    await fromServices(page)
    await expect(page.locator('.curtain.is-cover')).toBeVisible()
    // The moment it starts to open: the new page must already be there.
    const opened = await page.evaluate(
      () =>
        new Promise((resolve) => {
          const look = () =>
            document.querySelector('.curtain.is-cover')
              ? requestAnimationFrame(look)
              : resolve(document.querySelector('.route h1')?.getAttribute('aria-label') ?? 'nothing')
          look()
        }),
    )
    expect(opened).toBe('Automation that removes the repetitive work.')
    await expect(page.locator('.curtain')).toHaveCount(0)
    await expect(page).toHaveURL(NEXT)
  })

  test('Back while the curtain is still closing opens it again on the page that was there', async ({ page }) => {
    await page.goto('/work')
    await ready(page)
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About' }).click()
    await expect(page.locator('.curtain')).toBeVisible()
    await page.goBack()
    await expect(page.locator('.curtain')).toHaveCount(0)
    await expect(page).toHaveURL('/work')
    await expect(page.locator('h1')).toHaveAttribute('aria-label', /Twenty-six portfolio entries/)
  })

  test('a page whose file fails to download is opened the ordinary way', async ({ page }) => {
    await page.route(FILE, (route) => route.abort(), { times: 1 })
    await fromServices(page)
    await expect(page).toHaveURL(NEXT)
    await expect(page.locator('h1')).toHaveAttribute('aria-label', 'Automation that removes the repetitive work.')
    await expect(page.locator('.curtain')).toHaveCount(0)
  })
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

  test('the opening plays as on a desktop: titles once per visit, the walk-in, then the pitch and both buttons', async ({ page }) => {
    // Behave like a real phone browser (not an automated one), so the opening titles play.
    await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }))
    await page.goto('/')
    const html = page.locator('html')
    await expect(html).toHaveClass(/\bintro\b/)
    // The titles end by themselves and the figure walks in.
    await expect(html).not.toHaveClass(/\b(intro|hero-wait)\b/)
    const moving = await page.locator('.cine-hero__man').evaluate((el) => el.getAnimations({ subtree: true }).length)
    expect(moving).toBeGreaterThan(0)
    // Then everything the visitor needs is in place, on the first screen.
    for (const sel of ['.cine-hero__pitch', '.cine-hero__cta', '.cine-hero__foot']) await expect(page.locator(sel)).toHaveCSS('opacity', '1')
    await expect(page.locator('.cine-hero__pitch')).toBeInViewport()
    await expect(page.locator('.hero').getByRole('link', { name: 'Discuss a project' })).toBeInViewport()
    await expect(page.locator('.hero').getByRole('link', { name: 'See all the work' })).toBeInViewport()
    // The opening figure comes in a size that fits a phone, not the full original.
    const src = await page.locator('.cine-hero__man img').evaluate((img) => img.currentSrc)
    expect(src).toMatch(/hero-(180|270|360)w\.webp$/)

    await page.reload()
    await expect(page.locator('.cine-hero__pitch')).toBeInViewport()
    await expect(html).not.toHaveClass(/\bintro\b/)
  })
})

test('once the home page has settled, every scene has its figure ready before it is reached', async ({ page }) => {
  await page.goto('/')
  await ready(page)
  await expect
    .poll(() => page.locator('.cine-figure img').evaluateAll((els) => els.filter((i) => i.getClientRects().length && !(i.complete && i.naturalWidth)).length))
    .toBe(0)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})

test('the WhatsApp button follows down the home page and steps aside at the closing shot, which has its own', async ({ page }) => {
  await page.goto('/')
  await ready(page)
  const button = page.getByRole('link', { name: 'Chat with Pragnesh on WhatsApp' })
  await page.locator('#projects').scrollIntoViewIfNeeded()
  await expect(button).toBeVisible()
  await page.locator('#finale').evaluate((el) => el.scrollIntoView({ block: 'end', behavior: 'instant' }))
  await expect(button).toHaveCount(0)
  await expect(page.locator('#finale').getByRole('link', { name: 'WhatsApp me' })).toBeVisible()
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
  // They wait for the visitor, then each one plays its entrance: the picture opens and the words lift in.
  const last = cases.nth(2)
  await expect(last).not.toHaveClass(/is-live/)
  await expect(last.locator('.cine-case__copy')).toHaveCSS('opacity', '0')
  await last.scrollIntoViewIfNeeded()
  await expect(last).toHaveClass(/is-live/)
  await expect(last.locator('.cine-case__copy')).toHaveCSS('opacity', '1')
  await expect(last.locator('.cine-case__media')).toHaveCSS('clip-path', 'inset(0px)')
  // The product can be opened from here only while its site is online.
  for (let i = 0; i < 3; i++) {
    const id = (await cases.nth(i).getByRole('link', { name: 'Read the case study' }).getAttribute('href')).split('/').pop()
    const url = liveLink(projects.find((p) => p.id === id))
    const open = cases.nth(i).getByRole('link', { name: 'Open the live product' })
    await expect(open).toHaveCount(url ? 1 : 0)
    if (url) await expect(open).toHaveAttribute('href', url)
  }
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
    await page
      .locator('#projects')
      .getByRole('link', { name: /Browse all \d+ portfolio entries/ })
      .click()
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
})

test('a service page states my role, a real example and its limits, and carries the service into the contact form', async ({ page }) => {
  await page.goto('/services/android-app-development')
  await ready(page)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kotlin')
  await expect(page.getByRole('heading', { name: /My role/ })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Read the TripKoz case study' })).toHaveAttribute('href', '/work/tripkoz')
  await expect(page.getByRole('heading', { name: /What this does not include/ })).toBeVisible()

  await page
    .getByRole('link', { name: /Discuss your project/ })
    .first()
    .click()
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
