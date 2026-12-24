import { flushSync } from 'react-dom'

// In a list where one item is open at a time, opening the next folds the one above it, and carried
// the heading a visitor had just touched off the top of the screen. hold() makes that change and
// moves the page along with it, so the heading stays under the finger all the way through a
// transition of `ms`. It lets go as soon as the visitor scrolls. A heading reached with the Tab key
// can still be off screen: that one is brought in instead.
export function hold(heading, change, ms = 0) {
  const { top: at, bottom } = heading.getBoundingClientRect()
  flushSync(change)
  if (at < 0 || bottom > window.innerHeight) {
    heading.scrollIntoView({ block: 'center', behavior: 'instant' })
    return
  }
  const keep = () => {
    const moved = heading.getBoundingClientRect().top - at
    if (Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: 'instant' })
  }
  keep()
  if (!ms) return

  const until = performance.now() + ms
  let held = true
  const release = () => {
    held = false
    for (const type of MOVES) window.removeEventListener(type, release)
  }
  for (const type of MOVES) window.addEventListener(type, release, { passive: true })
  const frame = () => {
    if (!held) return
    keep()
    if (performance.now() < until) requestAnimationFrame(frame)
    else release()
  }
  requestAnimationFrame(frame)
}

const MOVES = ['wheel', 'touchmove', 'keydown']
// How long .acc in seo-pages.css takes to fold, and a frame or two.
export const FOLD_MS = 450
