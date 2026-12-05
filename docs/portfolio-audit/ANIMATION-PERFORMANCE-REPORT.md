# Animation and scroll performance report

Date: 2026-12-05.

## What drives the animation (read from the code)

The brief mentions GSAP. **The site does not use GSAP** (it is not in `package.json`), and none was added. The motion is:

| Layer | Where | How it stays cheap |
| --- | --- | --- |
| Entrances (letters, panels, figure, chips, foot) | CSS keyframes in `src/styles/cinema.css` and `cine-scenes.css` | Compositor-friendly properties (`transform`, `opacity`, `clip-path`) |
| Scroll-linked motion (`--se`, `--sp`) | `useSceneScroll` in `src/lib/cine.js` | One passive scroll listener, at most one `requestAnimationFrame` per frame, values written only to the few elements that move (not the whole scene, because custom properties inherit), unchanged values skipped, scenes far off screen marked `[data-off]` so their CSS animations pause. Nothing is pinned and the scroll is never hijacked. |
| Pointer parallax (`--px`, `--py`) | `usePointerParallax` | Only on devices with a real mouse, never with reduced motion |
| Canvas scenes (sparks, fog) | `useCanvasScene` | Drawn at 1× pixel density (or lower for fog), run only while the scene is on screen (IntersectionObserver) and the tab is visible; one still frame with reduced motion |
| Page transitions | `Curtain.jsx`: CSS shutters (`clip-path`) and a title card, timed by React state | Under a second, compositor-friendly properties only |
| Scene indicator | `useActiveScene` | Measured on scroll inside the same rAF pattern |

This is already the structure the brief asks for (no layout thrash in scroll handlers, work paused off screen, reduced motion honoured), so the animation system was not rewritten.

## Changes in this audit

| Change | Why |
| --- | --- |
| Hero letters start at 1.1 s instead of 1.45 s, panels at 1.0 s instead of 1.35 s, and the foot (H1, pitch, buttons) at 1.9 s instead of 3.3 s | The words that say what the site is about were the last thing on screen; on a slow phone that was 3–4 s of a name only. The sequence and easing are unchanged. |
| Later scenes' figures attach only within about 1.5 screens of the viewport (`Figure.jsx`) | Four 120–140 KB images no longer compete with the first screen for bandwidth |
| The hero figure is requested once, in CORS mode, by the preload, the warm-up loaders, the `<img>` and the CSS mask alike | It was downloaded twice before |

## Scroll smoothness (measured)

Method: Playwright Chromium, headless, software GPU (SwiftShader, as in this environment's test setup), no CPU or network throttling. The home page is loaded and settled for 4 s, then scrolled from top to bottom in 150 steps 40 ms apart while every `requestAnimationFrame` timestamp is recorded. A PerformanceObserver counts main-thread long tasks (> 50 ms). Two runs per build and size.

| Viewport | Build | Frames | Median frame | 95th percentile | Frames > 50 ms | Long tasks |
| --- | --- | --- | --- | --- | --- | --- |
| 1440×900 | before | 1,581 / 1,629 | 16.7 ms | 50.1 / 50.1 ms | 92 / 89 | 0 / 0 |
| 1440×900 | after | 1,600 / 1,623 | 16.7 ms | 66.6 / 50.0 ms | 92 / 81 | 0 / 0 |
| 390×844 (mobile emulation) | before | 2,106 / 2,103 | 16.7 ms | 16.8 / 16.7 ms | 0 / 0 | 0 / 0 |
| 390×844 (mobile emulation) | after | 2,105 / 2,202 | 16.7 ms | 16.7 / 16.8 ms | 0 / 1 | 0 / 0 |

**Reading:** both builds hold 60 fps at the median. On the large desktop viewport about 5–6% of frames take longer than 50 ms **in both builds**, with **zero long tasks**: the slow frames are rasterisation of large canvas and blur layers on a software GPU, not JavaScript. A real GPU removes most of that cost, so these numbers are a worst case and a before/after comparison, not a prediction of real devices. The audit's changes did not make scrolling slower.

Lighthouse's Total Blocking Time on the home page (mobile, 4× CPU slowdown) stays between 50 and 170 ms in both builds, under the 200 ms "good" threshold for its INP proxy.

## Not done, and why

- **No GSAP migration.** It would add a dependency (the brief: no unnecessary dependencies) to replace code that already meets the goals.
- **No change to the scene choreography.** Preserving the cinematic experience was a strict rule.
- **Real-device profiling** (a mid-range Android phone with Chrome remote debugging) is the right next check; it was not possible here.
