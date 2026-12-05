# UI and UX audit

Date: 2026-12-05. Method: the code of every scene was read, the build was screenshotted at 15 portrait and 4 landscape sizes, and interactions were exercised with the Playwright suite. The design brief was to **preserve** the cinematic look (character figure, Anton wordmark, red/black/cream palette, scene-based scroll). Nothing was redesigned; every change below is a fix inside the existing design language.

Screenshots referenced here are in [`screenshots/`](screenshots/) (2× pixel density, JPEG).

## The home page: eight scenes

The home page (`src/pages/Home.jsx`) plays eight scenes in order, with a scene counter ("01 / 08") on wide screens:

| # | Scene | Component | What it does | Findings | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Opening | `CineHero.jsx` | Optional opening titles (once per tab session), the PRAGNESH wordmark with two cream "poster" panels, the figure rising in, role chips, the pitch and two buttons | (a) The only H1 was the letters P-R-A-G-N-E-S-H, with the description hidden in `aria-label`: nothing on screen said what he does or where. (b) The pitch and buttons faded in only at 3.3 s. (c) On phones the pitch sat over the figure with weak contrast. (d) Landscape overlaps (BF-04). | Fixed: a visible H1 ("Pragnesh Kalotara · Freelance full-stack, web & app developer in Ahmedabad, Gujarat") under the wordmark, styled like the site's red eyebrow labels; the wordmark is kept as artwork (`aria-hidden`); foot at 1.9 s, letters 0.35 s sooner; a dark floor and text shadow behind phone text; landscape layout fixed |
| 2 | Stack universe | `CineUniverse.jsx` | Tool tiles orbit the figure | No defect. e2e confirms every tile arrives | Kept |
| 3 | Journey | `CineJourney.jsx` | A clock driven by the pointer walks through the career years | No defect. e2e confirms the buttons work without a pointer | Kept |
| 4 | Projects on stage | `CineProjects.jsx` | Twelve projects stand on a stage; one is in focus | Label said "for real clients" for every project, including his own products | Fixed: label from the project's group ("Client project · built solo", "Own product · built solo", "Built inside a team"); copy "real problems" |
| 5 | About | `CineAbout.jsx` | Short biography with the figure | No defect | Kept |
| 6 | Services | `CineServices.jsx` | What he builds | No defect | Kept |
| 7 | The deal | `CineDeal.jsx` | How an engagement works | No defect | Kept |
| 8 | Finale | `CineFinale.jsx` | The name surfaces through red fog; contact call to action | No defect | Kept |

Between scenes 1 and 2, "In short" (`InShort.jsx`) gives plain-text answers. Its project sentence now reads "26 projects across web, mobile and desktop on this site: 16 built for clients, 3 of his own products and experiments, and 7 built inside product companies", computed from the data so it cannot drift.

## Inner pages

| Page | Finding | Status |
| --- | --- | --- |
| `/work` | One flat list; own products and experiments looked like client work; the count was hard-coded | Three groups (Client work / Own products & experiments / Inside teams), each with a one-line explanation; counts derived from the data; the status line reads "Showing N of 26 projects" |
| `/work/<id>` | Five "Visit live site" buttons went to error pages; drawn previews were labelled only on the large cover | Offline note instead of the dead link; every drawn preview carries a small "Preview" tag (18 of 26 covers are drawings; the other 8 are real screenshots and carry no tag) |
| `/services`, `/pricing`, `/about`, other inner pages | The title jumped when its font loaded (BF-05) | Fixed with metric-matched fallback fonts |
| Landing pages (`/services/*`, `/solutions/*`, `/hire/*`) | Some "is this for you" lines were framed against agencies and freelancers ("not an agency that…"); the TripKoz FAQ pointed at a site that is currently paused | Reworded to say what the client gets ("one experienced developer who owns it end to end", "a written scope, milestone payments and the code in your own GitHub"); the FAQ now offers a walkthrough on a call |
| `/about` | The AI tools group heading was close to the contrast limit | 5.73:1 |
| Command palette (Ctrl/⌘ + K) | Single-phrase matching only | Word-by-word matching across project keywords |

## Interaction checks (Playwright, Chromium)

Navigation and current-page marking; hero buttons; menu dialog (opens as a dialog, traps focus, closes on Escape, returns focus); work filters; related/next/back links; estimator; contact form validation; accordions by keyboard; skip link; reading order without JavaScript; command palette; the page-change curtain; the home scenes. All pass on the final build (see FINAL-REPORT.md for the run).

## What was deliberately not changed

- The wordmark, panels, colours, figure illustrations, grain, curtain and scene order.
- The opening titles (they already skip for reduced motion, automated browsers and repeat visits in the same tab).
- No new section was added to the home page. The H1 sits in the existing intro block.

## Recommendations (not implemented: they need the owner's material)

1. Real client quotes with name and permission, shown on `/work` and the home page's "In short" block. None were invented.
2. Real screenshots for the 18 projects that have a drawn preview, where the client allows it.
3. Restore the five paused project sites, then remove them from the `OFFLINE` list in `src/data/projects.js`.
