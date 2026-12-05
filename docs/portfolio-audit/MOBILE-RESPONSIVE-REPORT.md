# Mobile and responsive report

Date: 2026-12-05. Browser: Chromium (Playwright's bundled build). Firefox and WebKit are not installed in this environment, so **they were not run**; the suite supports them (`ALL_BROWSERS=1 npx playwright test` after `npx playwright install firefox webkit`).

## Sizes tested

All 15 sizes in the brief, plus 4 landscape phone sizes:

| Kind | Sizes (CSS px) |
| --- | --- |
| Phones, portrait | 320×568, 360×640, 375×667, 390×844, 393×852, 414×896, 430×932 |
| Tablets | 768×1024, 820×1180, 1024×768 |
| Laptops and desktops | 1280×720, 1366×768, 1440×900, 1920×1080, 2560×1440 |
| Phones, landscape (added) | 568×320, 667×375, 844×390, 932×430 |

Phones and landscape sizes run with touch and mobile emulation.

## Automated sweep (final build)

Script: a Playwright loop over the 12 main pages (home, work, TripKoz, services, a service page, solutions, about, contact, pricing, FAQ, privacy, the Ahmedabad hire page) at all 19 sizes, and the other 38 pages at 320×568, 768×1024 and 1440×900. For each load it checks: status 200; no horizontal scroll at the top **and** after scrolling to the bottom; exactly one H1; no image without alt; no page error, console error or failed request.

**Result: 342 page loads, no problems.**

The e2e suite adds its own checks (`tests/e2e/responsive.spec.js` and `interactions.spec.js`): no sideways scroll and no clipped headline at several widths, the landscape hero still shows the headline and both buttons, header touch targets at least 44 px, and every page in the one dark look. All pass (see FINAL-REPORT.md).

## Visual review (screenshots in [`screenshots/`](screenshots/))

| Size | Before | After | Notes |
| --- | --- | --- | --- |
| 1440×900 home | `home-1440x900-before.jpg` | `home-1440x900-after.jpg` | Visible H1 and pitch at bottom left; wordmark, panels and figure unchanged |
| 390×844 home | `home-390x844-before.jpg` | `home-390x844-after.jpg` | The pitch now has a dark floor behind it, so it reads over the figure |
| 320×568 home | `home-320x568-before.jpg` | `home-320x568-after.jpg` | The availability line shrinks to fit; side chips hidden on short phones so they cannot hit the heading |
| 844×390 landscape | `home-844x390-before.jpg` | `home-844x390-after.jpg` | Before: "Welcome to my world" ran across the letters. After: it sits above the name, which hangs a fixed distance under the header |
| 667×375 landscape | `home-667x375-before.jpg` | `home-667x375-after.jpg` | After: the H1 block starts below the panels instead of over them |
| 932×430 landscape | | `home-932x430-after.jpg` | Name, overline, figure and H1 all clear of each other |
| 1440×900 /work | `work-1440x900-before.jpg` | `work-1440x900-after.jpg` | Three groups with explanations |
| 390×844 /work/tripkoz | | `work-tripkoz-390x844-after.jpg` | Offline note instead of the dead "Visit live site" button |
| 390×844 /services | | `services-390x844-after.jpg` | Title stable while fonts load |

## Landscape geometry (measured)

The landscape fix was checked by measuring element boxes, not only by eye (top and bottom in CSS px, hero height 560):

| Size | Overline | Name's panels end | Intro starts | Gap |
| --- | --- | --- | --- | --- |
| 568×320 | 66–84 | 217 | 285 | 68 |
| 667×375 | 66–84 | 238 | 285 | 47 |
| 740×360 | 66–84 | 253 | 285 | 32 |
| 844×390 | 66–84 | 275 | 333 | 58 |
| 932×430 | 66–84 | 294 | 333 | 39 |

The panels begin at about 96 px, under the overline in every case. On landscape phones the buttons sit below the first screen (as they did before), one short scroll away.

## Fixes made for small and short screens

| Where | Fix | File |
| --- | --- | --- |
| Phones ≤ 760 px | Dark gradient floor and text shadow behind the hero's text | `src/styles/cinema.css` |
| Phones ≤ 360 px | Availability line 0.56 rem, tighter tracking | `src/styles/cine-scenes.css` |
| Short phones (≤ 640 px tall) | Role chips hidden: they collided with the heading | `src/styles/cinema.css` |
| Landscape (≤ 480 px tall) | Name pinned below the header, overline above it, short panel overshoot | `src/styles/cinema.css` |
