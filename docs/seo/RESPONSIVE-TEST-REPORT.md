# Responsive and accessibility test report (Phases 26, 27)

## 24 December 2026

Home, local hiring (`/hire/freelance-developer-ahmedabad`), a service page, a case study, contact and the error page, each at **360, 390, 430, 768, 1363 and 1440 pixels**, under each of these conditions:

| Condition | What has to be true |
| --- | --- |
| Keyboard alone | Every stop is on screen, not covered, and has a visible ring. Nobody gets stuck. |
| Reduced motion | Everything is in place within a second, without scrolling. Nothing keeps moving. |
| Late script | The page and the contact links are there before it; the form waits, switched off; the page does not jump when the script arrives. |
| JavaScript off, or the script fails | Every word can be read, nothing runs past the edge, no button does nothing, and the header shows its links. |

Also: no word or button past the edge on any of the 57 pages at 320 and 390 pixels, with the site's fonts and with the phone's own, no sideways scrolling at 15 widths, and automated WCAG 2.2 AA checks on every kind of page and in the quick search.

**Found and fixed on the way.** All of these were on the live site:

- With the script failing, five scenes of the home page stayed invisible. With JavaScript off, the answers on `/faq` and the service pages, the job details on `/about` and the service details on the home page stayed folded. The menu and search buttons did nothing, and phones had no page links at the top.
- With reduced motion, the scenes of the home page stayed blank until a quarter of them was in view.
- Clicking a link or opening the search while a slow phone was still starting the page made the browser throw most of the page away and draw it again.
- Until the site's fonts had arrived, a phone on a slow connection showed the name on the home page cut off on both sides, and one label on the mobile app page and the link to the next project on four case studies ran off a 320-pixel screen.
- Tapping a service, a question or a job on a phone could throw the heading just touched up to 967 pixels off the screen.
- The menu button left the window between 421 and 449 pixels, the search icon was squeezed between 1181 and 1319 pixels, the closing headline lay under its button on 360-pixel phones, the main button of the Ahmedabad hiring page ran off 360 and 390-pixel phones, and the facts on `/about` did not fit 320 pixels.

**Not covered:** real phones, Safari and Firefox, and a person using a screen reader. These tests run in Chromium. Open the site once on your own phone and on an iPhone.

---

*The report of 4 December follows. It still describes a pricing page and a light theme, which no longer exist.*

**Date:** 2026-12-04
**Suite:** Playwright (Chromium). Run with `npx playwright test --trace off`.
**Result: 106 passed, 0 failed.**

## Responsive

**Pages tested:** `/`, `/work`, `/work/tripkoz`, `/services`, `/about`, `/contact`, `/services/saas-development` (the landing template), `/solutions`, `/pricing`, `/faq`, `/privacy`.

| Test | Widths | Result |
| --- | --- | --- |
| No horizontal scroll, top and bottom of page; H1 fully on screen | 320, 360, 375, 390, 430, 600, 768, 900, 1024, 1280, 1440, 1920 | pass on every page |
| Landscape phone: hero H1 and both buttons visible | 844×390 | pass |
| Header touch targets ≥ 44 px | 390×844 | pass |
| Mobile menu: dialog semantics, focus trap, Escape, focus return | 390×844 touch | pass |

**Visual check by screenshot** (reviewed by eye, desktop and mobile): home, the SaaS landing page, pricing, FAQ, the home "quick answers" section, and the footer index. The new pages use the existing classes, so they match the site's typography, spacing and dark/light themes.

**Responsive CSS for new components** is in `src/styles/seo-pages.css`:
- The pricing table scrolls horizontally inside its own wrapper on small screens.
- Two-column landing sections stack under 900 px.

## Accessibility (WCAG 2.2 AA, automated)

- **axe-core** with the tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and `best-practice`.
- **Coverage:** every page above plus `/work/besecure` and the 404 page, **in both dark and light themes**. **0 violations.**

**Changes in this branch that improved accessibility:**
- The kinetic (letter-animated) headings now have an accessible name. Headings get an `aria-label`; other elements get an `sr-only` copy.
- Accordions:
  - `aria-expanded`/`aria-controls` on the buttons
  - the panels are `role="region"` labelled by their question
  - the answers stay in the DOM, so in-page search works
  - collapsed panels are `visibility: hidden`, so they are not reachable by Tab
- The home page now has a descriptive H1.
- The keyboard tests ("accordions open and close with the keyboard", "skip to content") pass.
- With reduced motion, content is in place immediately (test "content is in place straight away").

## Not covered by automation

- A manual screen-reader pass (NVDA / VoiceOver) on the new pages.
- Real devices: iOS Safari and a low-end Android. Playwright Chromium emulation is not a substitute.
- Firefox and WebKit engines: the Playwright config only runs Chromium. You can add projects in `playwright.config.js` to cover them.
