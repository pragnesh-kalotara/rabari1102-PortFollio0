import { useEffect, useRef, useState } from 'react'
import { isStill } from './motion'

// Small shared helpers for the cinematic home page scenes.

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a, b, t) => a + (b - a) * t
// Frame-rate independent smoothing: moves `from` toward `to` at `rate` per second.
export const damp = (from, to, rate, dt) => lerp(from, to, 1 - Math.exp(-rate * dt))

const reduced = isStill

// True once the element has come on screen (it never goes back to false), so a scene's entrance
// plays one time: when `threshold` of it is showing, or when it has reached the middle of the
// window. The second is for a scene many windows tall (a phone held sideways, a zoomed-in page):
// that share of it may never fit on screen, and it would stay hidden for good.
// With reduced motion there is no entrance to wait for, so the whole page is in place at once. The
// same goes for a browser without IntersectionObserver.
export function useRevealed(ref, threshold = 0.25) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced() || !('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    const stop = () => observers.forEach((io) => io.disconnect())
    const onChange = (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return
      setShown(true)
      stop()
    }
    const observers = [{ threshold }, { rootMargin: '-50% 0px' }].map((options) => new IntersectionObserver(onChange, options))
    observers.forEach((io) => io.observe(el))
    return stop
  }, [ref, threshold])
  return shown
}

// Runs `draw(ctx, t, dt, size)` on a canvas every frame while its section is on screen and the
// tab is visible. The canvas is drawn at 1x pixel density (or `scale`), which keeps it cheap.
// With reduced motion it draws one still frame and stops. `visible` is the share of the section that
// has to be on screen for it to run, so a scene that is nearly gone leaves the time to the next one.
export function useCanvasScene(canvasRef, sectionRef, setup, { scale = 1, visible = 0 } = {}) {
  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const size = { w: 1, h: 1, dpr: 1 }
    const scene = setup(size)
    const still = reduced()

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      // 1x is plenty for sparks and trails, and on a 3x phone screen it is a fraction of the
      // pixels to fill every frame. Pure soft fog can go lower still (scale < 1): CSS stretches it
      // back to size and a blur looks the same at any resolution.
      size.dpr = scale
      size.w = Math.max(1, r.width)
      size.h = Math.max(1, r.height)
      canvas.width = Math.round(size.w * size.dpr)
      canvas.height = Math.round(size.h * size.dpr)
      ctx.setTransform(size.dpr, 0, 0, size.dpr, 0, 0)
      scene.resize?.(size)
      if (still) scene.draw(ctx, 6, 0, size)
    }

    let raf = 0
    let last = 0
    let onScreen = false
    const t0 = performance.now()
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      scene.draw(ctx, (now - t0) / 1000, dt, size)
      raf = requestAnimationFrame(frame)
    }
    const start = () => {
      if (still || raf || !onScreen || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1]
        onScreen = e.isIntersecting && e.intersectionRatio >= visible
        if (onScreen) start()
        else stop()
      },
      { threshold: visible },
    )
    io.observe(section)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

// The elements that read the pointer (--px / --py) and scroll (--se / --sp) values. The values
// are written onto these elements only, never onto the whole scene: custom properties inherit,
// so a value set on a scene restyles every element inside it, every frame. The four properties
// are registered as non-inheriting in cine-scenes.css for the same reason.
const PARALLAX_FX =
  '.cine-name, .cine-hero__man, .cine-universe__man, .cine-tile, .cp-card, .cine-projects__man, .cine-finale__word, .cine-finale__man, .ca-man'
const SCROLL_FX = '.cine-name, .cine-hero__man, .cine-hero__fx, .cine-tiles, .cine-tile, .cp-deck, .ca-slab, .ca-stripes, .ca-ghost, .ca-man'

// Writes the pointer position over a section into --px / --py (-1..1, damped) on the layers
// that move with it, so CSS can move each by its own depth. Only on devices with a real mouse,
// and never with reduced motion.
export function usePointerParallax(ref, rate = 3) {
  const target = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el || reduced() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const cur = { x: 0, y: 0 }
    let targets = null
    let raf = 0
    let last = 0
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      cur.x = damp(cur.x, target.current.x, rate, dt)
      cur.y = damp(cur.y, target.current.y, rate, dt)
      targets ||= [...el.querySelectorAll(PARALLAX_FX)]
      const x = cur.x.toFixed(3)
      const y = cur.y.toFixed(3)
      for (const t of targets) {
        t.style.setProperty('--px', x)
        t.style.setProperty('--py', y)
      }
      const settled = Math.abs(cur.x - target.current.x) < 0.001 && Math.abs(cur.y - target.current.y) < 0.001
      raf = settled ? 0 : requestAnimationFrame(tick)
    }
    const kick = () => {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      target.current.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1)
      target.current.y = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1)
      kick()
    }
    const onLeave = () => {
      target.current.x = 0
      target.current.y = 0
      kick()
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [ref, rate])
}

// Where every scene ([data-scene] inside `root`) sits in the page, measured when the layout changes and
// not while scrolling: asking an element for its place right after styles were written makes the
// browser work the whole page out again, several times in one frame. Calls `onChange` after a change.
// `list()` also notices scenes that were mounted late, inside lazy islands.
function sceneMap(root, onChange) {
  let els = []
  let places = []
  let stale = true
  const changed = () => {
    stale = true
    onChange()
  }
  const ro = 'ResizeObserver' in window ? new ResizeObserver(changed) : null
  ro?.observe(root)
  window.addEventListener('resize', changed)
  return {
    list() {
      const now = root.querySelectorAll('[data-scene]')
      if (now.length !== els.length || els.some((el, i) => el !== now[i])) {
        els.forEach((el) => ro?.unobserve(el))
        els = [...now]
        els.forEach((el) => ro?.observe(el))
        stale = true
      }
      // without the observer nothing tells us about a change, so measure each time
      if (stale || !ro) {
        const y = window.scrollY
        places = els.map((el) => {
          const r = el.getBoundingClientRect()
          return { el, top: r.top + y, height: r.height }
        })
        stale = false
      }
      return places
    },
    stop() {
      ro?.disconnect()
      window.removeEventListener('resize', changed)
    },
  }
}

// The one scroll controller for the film. On every scroll frame it works out two numbers for each
// scene ([data-scene] inside `rootRef`) and writes them onto the scene's moving layers (SCROLL_FX)
// for CSS to choreograph against:
//   --se  0 → 1 as the scene enters (its top travels from the bottom of the screen to the top)
//   --sp  0 → 1 as the scene leaves (its top travels from the top of the screen up by its height)
// One passive listener, one rAF per frame, only for scenes near the screen; nothing is pinned
// and nothing hijacks the scroll, so the film plays forward and backward with the scrollbar.
// With reduced motion it does nothing and CSS falls back to the settled values (1 and 0).
export function useSceneScroll(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || reduced()) return
    let raf = 0
    // per scene: its moving layers and the last values written, so nothing is rewritten unchanged
    const cache = new WeakMap()
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const y = window.scrollY
      for (const { el, top: at, height } of map.list()) {
        const top = at - y
        const bottom = top + height
        // Scenes well off screen hold all their animations still (CSS: [data-off]).
        const off = bottom < -vh * 0.25 || top > vh * 1.25
        if (off !== el.hasAttribute('data-off')) el.toggleAttribute('data-off', off)
        if (bottom < -vh || top > vh * 2) continue
        let c = cache.get(el)
        if (!c) cache.set(el, (c = { fx: [...el.querySelectorAll(SCROLL_FX)], se: '', sp: '' }))
        if (!c.fx.length) continue
        const se = clamp(1 - top / vh).toFixed(3)
        const sp = clamp(-top / Math.max(1, height)).toFixed(3)
        if (se === c.se && sp === c.sp) continue
        c.se = se
        c.sp = sp
        for (const t of c.fx) {
          t.style.setProperty('--se', se)
          t.style.setProperty('--sp', sp)
        }
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const map = sceneMap(root, onScroll)
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      map.stop()
      window.removeEventListener('scroll', onScroll)
    }
  }, [rootRef])
}

// Which scene is on screen now (the last one whose top has passed the middle of the viewport),
// by index. Measured on scroll rather than with an observer, so scenes that mount late (inside
// lazy islands) still count and the rail never flickers between two scenes at a boundary.
export function useActiveScene(rootRef) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let raf = 0
    const update = () => {
      raf = 0
      const mid = window.scrollY + window.innerHeight / 2
      let idx = 0
      map.list().forEach((s, i) => {
        if (s.top <= mid) idx = i
      })
      setActive(idx)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const map = sceneMap(root, onScroll)
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      map.stop()
      window.removeEventListener('scroll', onScroll)
    }
  }, [rootRef])
  return active
}

// A tiny deterministic random generator, so particle fields look the same on every visit.
export function rng(seed = 1) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

// A tile of film grain drawn once and reused as a pattern.
export function grainTile(size = 128, alpha = 0.09) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const img = g.createImageData(size, size)
  const r = rng(7)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = r() * 255
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v
    img.data[i + 3] = alpha * 255
  }
  g.putImageData(img, 0, 0)
  return c
}
