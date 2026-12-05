# Accessibility report (WCAG 2.2 AA)

Date: 2026-12-05. Automated checks were run; a manual screen-reader pass was **not** done in this audit (no screen reader in this environment). The earlier manual notes are in `docs/qa-report.md`.

## Automated results (final build, Chromium)

| Check | Pages | Result |
| --- | --- | --- |
| axe-core with tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice` (`tests/e2e/a11y.spec.js`), every scroll-triggered element brought into view first | 14: home, work, TripKoz, services, a service page, solutions, pricing, FAQ, about, contact, privacy, two more case studies, 404 | **0 violations** on all 14 |
| Lighthouse accessibility category (mobile) | home, /services, /pricing, /about, /work/tripkoz | **100** before and after |
| Keyboard: skip link, menu dialog (focus trap, Escape, focus returns), accordions, command palette | e2e | pass |
| Header touch targets ≥ 44 px on a phone | e2e | pass |
| Reading order without JavaScript | e2e | pass |
| Exactly one H1 per page, images with alt | all 50 pages (seo-check) and 342 loads (sweep) | pass |

## Changes in this audit

| Change | WCAG |
| --- | --- |
| The home H1 is now visible text stating who, what and where. The giant wordmark is `aria-hidden`, so screen readers no longer hear "P, R, A, G, N, E, S, H" or a duplicated name; the H1 says the name once. | 1.3.1 Info and relationships; 2.4.6 Headings and labels |
| Section is labelled by the H1 (`aria-labelledby="cine-h1"`) | 1.3.1 |
| The AI tool group's heading on /about raised from 4.67:1 to 5.73:1 (it once measured 4.46:1) | 1.4.3 Contrast (minimum) |
| Phone hero text gets a dark floor and a text shadow, so it no longer depends on what part of the figure is behind it | 1.4.3 |
| Drawn previews: the visible "Preview" tag is `aria-hidden`, because the image's alt text already says "interface preview drawn from the project's features"; nothing is announced twice | 1.1.1 Non-text content |
| The offline note on case studies is plain text, not a link to an error page | 2.4.4 Link purpose |
| Landscape phones: overline no longer overlaps the wordmark | 1.4.10 Reflow (content readable without overlap) |

## Motion

- `prefers-reduced-motion: reduce` is handled in 6 stylesheets and in `src/lib/cine.js`: the opening titles are skipped, scroll-driven values settle at their end state, canvas scenes draw one still frame, and pointer parallax is off.
- The opening titles never take clicks and end within 3.2 s, at once on any key, click, wheel or touch.
- Animations in scenes far off screen are paused (`[data-off]`), and canvas loops stop when their scene leaves the screen or the tab is hidden.

## Visually hidden text

Used only to give screen readers what sighted users see: the logo link's ", home", the names of the eight scenes in the scene navigation, headings for regions whose visual heading is an icon or a picture, and a text list of the tools shown in the animated tool belt. No keyword text is hidden.

## Not verified here (manual)

- A screen-reader pass (NVDA + Firefox, VoiceOver + Safari) through the home page's eight scenes and the contact form.
- Zoom to 200% and 400% on a real desktop browser (the 320 px sweep covers the reflow width).
- Windows High Contrast / forced colours.
