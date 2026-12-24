import { useEffect, useState } from 'react'

// Whether the site moves.
//
// A device can ask for less motion (Windows: Settings > Accessibility > Visual effects > Animation
// effects; iPhone: Reduce Motion). The site then stands still, but the visitor may still want to see
// the film, and often does not know that this switch is off: they are offered it (fx/MotionOffer.jsx)
// and the answer is remembered on their device.
//
// The answer is read before the first paint by the script in index.html, which marks <html>:
//   .still   the device asks for less motion and the visitor has not chosen to play the animations
//   .motion  the visitor chose to play them
// Stylesheets and scripts go by these marks, never by the media query alone.
const KEY = 'pk-motion' // also in index.html
const QUERY = '(prefers-reduced-motion: reduce)'

const chosen = () => document.documentElement.classList.contains('motion')

// Does this device ask for less motion?
export const deviceAsksForLess = () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches
// Should everything hold still?
export const isStill = () => deviceAsksForLess() && !chosen()

// For components. False on the server and on the first render, like every hook in lib/hooks.js.
export function useStill() {
  const [still, setStill] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const sync = () => setStill(isStill())
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return still
}

// The visitor's earlier answer: 'on', 'off' or null.
export function motionAnswer() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}
export function rememberMotion(answer) {
  try {
    localStorage.setItem(KEY, answer)
    return true
  } catch {
    return false
  }
}
// Plays or stops everything. The page starts again from the top, so the film runs from its opening.
export function setMotion(on) {
  if (!rememberMotion(on ? 'on' : 'off')) {
    // Nothing can be stored here: at least this page, and the changes to the next ones, move.
    document.documentElement.classList.toggle('motion', on)
    document.documentElement.classList.toggle('still', !on)
    return
  }
  try {
    sessionStorage.removeItem('pk-intro')
  } catch {
    /* the opening titles are simply not repeated */
  }
  window.scrollTo({ top: 0, behavior: 'instant' })
  window.location.reload()
}
