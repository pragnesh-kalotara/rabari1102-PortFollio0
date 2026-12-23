import { useEffect, useState, useSyncExternalStore } from 'react'
import { BUILD_DAY, dayInIndia } from './today'

// Every hook here returns the same value on the server and on the first client render,
// then updates after mount. That keeps the prerendered HTML and the hydrated page identical.

// ── Media queries ────────────────────────────────────────────────────────────
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const sync = () => setMatches(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [query])
  return matches
}

export const useReducedMotionPref = () => useMediaQuery('(prefers-reduced-motion: reduce)')
// A real mouse or trackpad. Touch screens never get cursor effects.
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')

// ── Live clock in a given time zone ──────────────────────────────────────────
// null until mounted: a build-time clock would never match the visitor's.
export function useClock(timeZone) {
  const [clock, setClock] = useState(null)
  useEffect(() => {
    const read = () => {
      const now = new Date()
      return {
        time: new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone }).format(now),
        hour: Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone }).format(now)),
      }
    }
    setClock(read())
    const id = setInterval(() => setClock(read()), 20000)
    return () => clearInterval(id)
  }, [timeZone])
  return clock
}

// ── Today, as a day in India ─────────────────────────────────────────────────
// 'YYYY-MM-DD'. The day of the build while React attaches to the HTML, the real day from then on. A
// tab that was left open looks again when the visitor comes back to it.
const onReturn = (check) => {
  document.addEventListener('visibilitychange', check)
  return () => document.removeEventListener('visibilitychange', check)
}
export const useToday = () =>
  useSyncExternalStore(
    onReturn,
    () => dayInIndia(),
    () => BUILD_DAY,
  )

// ── Has this component mounted in a browser yet? ─────────────────────────────
export function useMounted() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted
}

// ── Is React in charge of this page yet? ─────────────────────────────────────
// False in the prerendered HTML and until its event handlers are attached, true from then on, and
// true from the very first render of a page reached by a link inside the site.
const nothing = () => () => {}
export const useHydrated = () =>
  useSyncExternalStore(
    nothing,
    () => true,
    () => false,
  )
