import { useEffect, useRef, useState } from 'react'
import Figure from './Figure'
import { journey } from '../../data/cinema'
import { damp, useRevealed } from '../../lib/cine'

// Geometry of the stage, in SVG units (1000 × 600). The rail is a curve that settles to the
// right; one node per stop; the clock hangs above and its hand reaches down to the active year.
const W = 1000
const H = 600
const N = journey.length
const NODES = journey.map((_, i) => {
  const u = N === 1 ? 0 : i / (N - 1)
  return { x: 110 + u * 780, y: 150 + 95 * (1 - (1 - u) ** 2) }
})
const PIVOT = { x: 640, y: 34 }
const START = Math.max(
  0,
  journey.findIndex((s) => s.current),
)

// A smooth path through the nodes (Catmull-Rom turned into cubic Béziers).
function railPath(pts) {
  let d = `M${pts[0].x},${pts[0].y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 }
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 }
    d += ` C${c1.x},${c1.y} ${c2.x},${c2.y} ${p2.x},${p2.y}`
  }
  return d
}
const RAIL = railPath(NODES)

// A position along the timeline (0 … N-1, continuous) back to a point on it.
function pointAt(u) {
  const i = Math.min(N - 2, Math.max(0, Math.floor(u)))
  const t = Math.min(1, Math.max(0, u - i))
  const a = NODES[i]
  const b = NODES[i + 1] || a
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
}

// The cursor is projected onto the timeline rather than read as raw x: the rail descends, so the
// same x means different years at different heights. Returns a continuous position along it.
function project(p) {
  let best = { d: Infinity, u: 0 }
  for (let i = 0; i < N - 1; i++) {
    const a = NODES[i]
    const b = NODES[i + 1]
    const vx = b.x - a.x
    const vy = b.y - a.y
    const t = Math.min(1, Math.max(0, ((p.x - a.x) * vx + (p.y - a.y) * vy) / (vx * vx + vy * vy)))
    const d = Math.hypot(a.x + vx * t - p.x, a.y + vy * t - p.y)
    if (d < best.d) best = { d, u: i + t }
  }
  return best.u
}

// Scene three, a journey through time: move across it and the clock's hand follows, lighting
// whichever year it points at. Every stop is a real button, so keyboard and touch work too.
export default function CineJourney() {
  const section = useRef(null)
  const stage = useRef(null)
  const hand = useRef(null)
  const leg = useRef(null)
  const beam = useRef(null)
  const spot = useRef(null)
  const target = useRef(START)
  const kickRef = useRef(() => {})
  const [active, setActive] = useState(START)
  const live = useRevealed(section, 0.3)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cur = reduced || !live ? target.current : 0
    let shown = -1
    let raf = 0
    let last = 0

    const paint = () => {
      const p = pointAt(cur)
      const ang = Math.atan2(p.y - PIVOT.y, p.x - PIVOT.x)
      const len = Math.hypot(p.x - PIVOT.x, p.y - PIVOT.y)
      hand.current?.setAttribute('x2', p.x)
      hand.current?.setAttribute('y2', p.y)
      beam.current?.setAttribute('x2', p.x)
      beam.current?.setAttribute('y2', p.y)
      // the companion leg hangs at a fixed angle from the main hand, like a pair of dividers
      const a2 = ang + 0.9
      leg.current?.setAttribute('x2', PIVOT.x + Math.cos(a2) * len * 0.62)
      leg.current?.setAttribute('y2', PIVOT.y + Math.sin(a2) * len * 0.62)
      spot.current?.setAttribute('cx', p.x)
      spot.current?.setAttribute('cy', p.y)
      const idx = Math.round(cur)
      if (idx !== shown) {
        shown = idx
        setActive(idx)
      }
    }
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      cur = damp(cur, target.current, 4.2, dt)
      if (Math.abs(cur - target.current) < 0.002) cur = target.current
      paint()
      raf = cur === target.current ? 0 : requestAnimationFrame(tick)
    }
    const kick = () => {
      if (reduced) {
        cur = target.current
        paint()
        return
      }
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    kickRef.current = kick
    paint()
    if (live) kick()
    return () => cancelAnimationFrame(raf)
  }, [live])

  const goTo = (u) => {
    target.current = Math.min(N - 1, Math.max(0, u))
    kickRef.current()
  }

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = stage.current.getBoundingClientRect()
    goTo(project({ x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H }))
  }
  const onLeave = () => goTo(Math.round(target.current))

  return (
    <section ref={section} id="journey" data-scene="Journey through time" className={`cine-journey ${live ? 'is-live' : ''}`} aria-labelledby="journey-title">
      <h2 id="journey-title" className="cine-journey__title">
        <span>A</span> <span>journey</span> <span>through</span> <span>time</span>
      </h2>
      <p className="cine-journey__rail-words" aria-hidden="true">
        <span>Ideas</span>
        <span>Experience</span>
        <span>People</span>
        <span>Products</span>
        <span>Me</span>
      </p>

      <div ref={stage} className="cine-journey__stage" onPointerMove={onMove} onPointerLeave={onLeave}>
        <svg className="cine-journey__svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
          <defs>
            <radialGradient id="jr-floor" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#ff6a00" stopOpacity="0.32" />
              <stop offset="1" stopColor="#ff6a00" stopOpacity="0" />
            </radialGradient>
            <filter id="jr-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <linearGradient id="jr-rail" x1="0" x2="1">
              <stop offset="0" stopColor="#d4a66a" stopOpacity="0.5" />
              <stop offset="1" stopColor="#d4a66a" />
            </linearGradient>
          </defs>

          {/* the clock face, mostly above the frame */}
          <g className="jr-clock">
            <circle cx={PIVOT.x} cy={PIVOT.y} r="300" className="jr-ring" />
            <circle cx={PIVOT.x} cy={PIVOT.y} r="286" className="jr-ring jr-ring--thin" />
            <circle cx={PIVOT.x} cy={PIVOT.y} r="210" className="jr-ring jr-ring--thin" />
            {Array.from({ length: 60 }, (_, i) => {
              const a = (i / 60) * Math.PI * 2
              const r1 = i % 5 ? 292 : 278
              return (
                <line
                  key={i}
                  className="jr-tick"
                  x1={PIVOT.x + Math.cos(a) * r1}
                  y1={PIVOT.y + Math.sin(a) * r1}
                  x2={PIVOT.x + Math.cos(a) * 300}
                  y2={PIVOT.y + Math.sin(a) * 300}
                />
              )
            })}
          </g>

          {/* floor mechanism */}
          <g className="jr-floor">
            <ellipse cx="500" cy="560" rx="420" ry="46" fill="url(#jr-floor)" />
            <ellipse cx="500" cy="560" rx="330" ry="34" className="jr-floor-ring" />
            <ellipse cx="500" cy="560" rx="230" ry="24" className="jr-floor-ring jr-floor-ring--b" />
            <ellipse cx="500" cy="560" rx="130" ry="14" className="jr-floor-ring" />
          </g>

          {/* the rail: a glow pass and a crisp pass */}
          <path d={RAIL} className="jr-rail jr-rail--glow" filter="url(#jr-glow)" />
          <path d={RAIL} className="jr-rail jr-rail--line" pathLength="1" />
          {NODES.map((n, i) => (
            <g key={i} className={`jr-node ${i === active ? 'is-on' : ''}`}>
              <circle cx={n.x} cy={n.y} r="16" className="jr-node__halo" filter="url(#jr-glow)" />
              <circle cx={n.x} cy={n.y} r="6" className="jr-node__dot" />
              <text x={n.x + 10} y={n.y - 18} className="jr-node__year">
                {journey[i].year}
              </text>
            </g>
          ))}

          {/* the hands, the beam and where it lands */}
          <line ref={beam} x1={PIVOT.x} y1={PIVOT.y} x2={PIVOT.x} y2={PIVOT.y + 100} className="jr-beam" filter="url(#jr-glow)" />
          <line ref={leg} x1={PIVOT.x} y1={PIVOT.y} x2={PIVOT.x} y2={PIVOT.y + 60} className="jr-leg" />
          <line ref={hand} x1={PIVOT.x} y1={PIVOT.y} x2={PIVOT.x} y2={PIVOT.y + 100} className="jr-hand" />
          <circle ref={spot} cx={PIVOT.x} cy={PIVOT.y + 100} r="22" className="jr-spot" filter="url(#jr-glow)" />
          <circle cx={PIVOT.x} cy={PIVOT.y} r="9" className="jr-pivot" />
        </svg>

        <div className="cine-journey__man">
          <Figure scene="journey" />
        </div>

        <ol className="cine-journey__deck">
          {journey.map((s, i) => (
            <li key={s.year} style={{ '--x': `${(NODES[i].x / W) * 100}%`, '--y': `${((NODES[i].y + 44) / H) * 100}%`, '--i': i }}>
              <button
                type="button"
                className={`jr-card ${i === active ? 'is-on' : ''}`}
                aria-pressed={i === active}
                onClick={() => goTo(i)}
                onFocus={() => goTo(i)}
              >
                <span className="jr-card__year">{s.year}</span>
                <span className="jr-card__company">{s.company}</span>
                <span className="jr-card__role">{s.role}</span>
                <span className="sr-only">{s.period}, {s.location}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <p className="cine-journey__hint" aria-hidden="true">
        Move
        <br />
        to travel
        <br />
        through time
      </p>
      <p className="cine-journey__note" aria-hidden="true">
        Still
        <br />
        building
        <br />
        what’s next
      </p>
    </section>
  )
}
