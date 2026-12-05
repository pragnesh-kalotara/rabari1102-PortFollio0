# Responsive and accessibility test report (Phases 26, 27)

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
