import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import Figure from './Figure'
import { toolbelt, universeTools } from '../../data/cinema'
import { logos } from '../../data/logos'
import { rng, useCanvasScene, usePointerParallax, useRevealed } from '../../lib/cine'

// Where each tile floats, as % of the stage, with a depth (1 = near, 0.6 = far). Desktop arranges
// a shell around the figure, clear of the title and of him; phones use a two-sided column
// (mx / my) and show the first twelve. Depth is told by size and light, never by blur, so every
// logo stays sharp.
const SPOTS = [
  { x: 11, y: 22, z: 1.0, mx: 15, my: 6 },
  { x: 26, y: 11, z: 0.8, mx: 85, my: 6 },
  { x: 74, y: 11, z: 0.82, mx: 15, my: 24 },
  { x: 89, y: 22, z: 1.0, mx: 85, my: 24 },
  { x: 23, y: 39, z: 0.88, mx: 15, my: 42 },
  { x: 77, y: 39, z: 0.9, mx: 85, my: 42 },
  { x: 35, y: 47, z: 0.66, mx: 15, my: 60 },
  { x: 65, y: 47, z: 0.68, mx: 85, my: 60 },
  { x: 9, y: 66, z: 1.1, mx: 15, my: 78 },
  { x: 91, y: 66, z: 1.1, mx: 85, my: 78 },
  { x: 25, y: 62, z: 0.92, mx: 15, my: 96 },
  { x: 75, y: 62, z: 0.94, mx: 85, my: 96 },
  { x: 36, y: 74, z: 0.78, mx: 0, my: 0 },
  { x: 64, y: 74, z: 0.8, mx: 0, my: 0 },
]

// A technology's mark: the brand path from simple-icons, or AWS's wordmark drawn here.
export function TechMark({ name, className }) {
  if (name === 'AWS')
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <text
          x="12"
          y="13.2"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="700"
          fontSize="9.4"
          letterSpacing="-0.3"
          fill="currentColor"
        >
          aws
        </text>
        <path d="M4.6 16.1c4.4 2.6 10.3 2.8 14.6.2" fill="none" stroke="#ff9900" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M17.2 15.2l2.3.9-.7 2.3" fill="none" stroke="#ff9900" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  const logo = logos[name]
  if (!logo) return null
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={logo.path} />
    </svg>
  )
}

// Soft light needs no more than this, and it rests while only an edge of the scene is on screen.
const FX = { scale: 0.6, visible: 0.25 }

// Scene two, the stack universe: every tool tile materialises in ONE event, rises into place
// and then drifts; a light trail circles the figure, cooling from white to deep red as it ages.
export default function CineUniverse() {
  const section = useRef(null)
  const canvas = useRef(null)
  const canvasFront = useRef(null)
  const lamp = useRef(null)
  const live = useRevealed(section, 0.3)
  usePointerParallax(section)
  const fx = useMemo(() => universeFx(lamp), [])
  useCanvasScene(canvas, section, () => fx.back, FX)
  useCanvasScene(canvasFront, section, () => fx.front, FX)

  return (
    <section ref={section} id="universe" data-scene="Creative universe" className={`cine-universe ${live ? 'is-live' : ''}`} aria-labelledby="universe-title">
      <canvas ref={canvas} className="cine-universe__fx" aria-hidden="true" />
      <canvas ref={canvasFront} className="cine-universe__fx cine-universe__fx--front" aria-hidden="true" />
      <span ref={lamp} className="cine-universe__lamp" aria-hidden="true" />

      <header className="cine-scene-title cine-universe__title">
        <p className="cine-over">Scene 02</p>
        <h2 id="universe-title">
          The creative
          <br />
          universe
        </h2>
        <p className="cine-sub">Tools · Systems · People · Impact</p>
      </header>

      <p className="cine-side cine-side--l" aria-hidden="true">
        Ideas
        <br />
        Design
        <br />
        Build
        <br />
        Repeat
      </p>
      <p className="cine-side cine-side--r" aria-hidden="true">
        Better
        <br />
        products
        <br />
        a brighter
        <br />
        tomorrow
      </p>

      <div className="cine-universe__man">
        <Figure scene="universe" />
      </div>

      <ul className="cine-tiles" aria-label="Toolbox">
        {universeTools.map((t, i) => {
          const s = SPOTS[i]
          return (
            <li
              key={t.name}
              className="cine-tile"
              style={{ '--x': `${s.x}%`, '--y': `${s.y}%`, '--mx': `${s.mx}%`, '--my': `${s.my}%`, '--z': s.z, '--hue': t.hue, '--i': i }}
            >
              <span className="cine-tile__card">
                <TechMark name={t.name} className="cine-tile__logo" />
                <span className="cine-tile__name">{t.name}</span>
              </span>
            </li>
          )
        })}
      </ul>

      {/* The toolbelt: every technology, A to Z, running along the lit floor in two lanes.
          The second copy of each lane only closes the loop, so it is hidden from screen readers. */}
      <div className="cine-belt">
        <p className="cine-belt__label">
          And the rest of the toolbox · <Link to="/technologies">See where I used them</Link>
        </p>
        <ul className="cine-belt__list sr-only" aria-label="The rest of the toolbox, A to Z">
          {toolbelt.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        {[toolbelt.slice(0, 32), toolbelt.slice(32)].map((lane, k) => (
          <div key={k} className={`cine-belt__lane ${k ? 'is-rev' : ''}`} aria-hidden="true">
            {[0, 1].map((copy) => (
              <span key={copy} className="cine-belt__run">
                {lane.map((n) => (
                  <span key={n} className="cine-chip-tech">
                    <TechMark name={n} className="cine-chip-tech__logo" />
                    {n}
                  </span>
                ))}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

// The energy trails live in two canvases that share one state: the one behind the figure draws
// the room, the embers and the parts of each orbit that are behind him; the one in front draws the
// parts that swing toward you, the sparks and the head of the light. So the light really goes
// around him. A soft lamp element follows the head and lights the tiles and the figure it passes.
function universeFx(lampRef) {
  const r = rng(29)
  const small = typeof window !== 'undefined' && window.innerWidth < 760
  const embers = Array.from({ length: small ? 45 : 90 }, () => ({
    x: r(),
    y: r(),
    s: 0.3 + r() * 1.3,
    v: 0.006 + r() * 0.02,
    p: r() * 6.28,
    a: 0.2 + r() * 0.6,
  }))
  const TRAIL = 5 // seconds of history each light leaves behind
  // Two lights on differently tilted orbits: the main one hot and wide, a second one thinner.
  const ribbons = [
    { phase: 0, speed: 0.85, rx: 0.27, ry: 0.11, tilt: -0.22, weight: 1, pts: [] },
    { phase: 2.6, speed: -0.62, rx: 0.19, ry: 0.15, tilt: 0.34, weight: 0.55, pts: [] },
  ]
  const sparks = []
  const state = { now: 0 }

  // Where a light is at time t: x, y on screen and z (-1 behind the figure … 1 toward you).
  // The orbit breathes and drifts on slow, unrelated waves, so the path never visibly repeats.
  const at = (rb, t, w, h) => {
    const a = rb.phase + t * rb.speed
    const rx = w * (rb.rx + Math.sin(t * 0.21 + rb.phase) * 0.05) * (small ? 1.45 : 1)
    const ry = h * (rb.ry + Math.sin(t * 0.17 + 1.3 + rb.phase) * 0.04)
    const cx = w * 0.5 + Math.sin(t * 0.37 + rb.phase) * w * 0.035
    const cy = h * 0.58 + Math.sin(t * 0.29 + 2 + rb.phase) * h * 0.06
    return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry + Math.cos(a) * rx * rb.tilt * (h / w), z: Math.sin(a), t }
  }

  // One layer's share of a ribbon (segments behind the figure, or in front of it), drawn as a few
  // long strokes instead of one per segment: neighbouring points that share a brightness step
  // (10 steps of age) and a depth step (3 steps) are joined into one run, and each run is stroked
  // twice, a wide glow and then the hot core. That is a few dozen draw calls a frame, not ~1,200.
  const LIFE_STEPS = 10
  const NEAR_STEPS = 3
  const lifeOf = (p) => 1 - (state.now - p.t) / TRAIL // 1 new … 0 old
  const lq = (life) => Math.min(LIFE_STEPS - 1, Math.floor(life * LIFE_STEPS))
  const nq = (z) => Math.min(NEAR_STEPS - 1, Math.floor(((z + 1) / 2) * NEAR_STEPS))
  const stroke = (ctx, rb, front) => {
    const pts = rb.head ? [...rb.pts, rb.head] : rb.pts
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    let i = 1
    while (i < pts.length) {
      const b = pts[i]
      const life = lifeOf(b)
      if (b.z > 0 !== front || life <= 0) {
        i++
        continue
      }
      const L = lq(life)
      const N = nq(b.z)
      ctx.beginPath()
      ctx.moveTo(pts[i - 1].x, pts[i - 1].y)
      let j = i
      while (j < pts.length) {
        const c = pts[j]
        const cl = lifeOf(c)
        if (c.z > 0 !== front || cl <= 0 || lq(cl) !== L || nq(c.z) !== N) break
        ctx.lineTo(c.x, c.y)
        j++
      }
      const lf = (L + 0.5) / LIFE_STEPS
      const near = 0.55 + ((N + 0.5) / NEAR_STEPS) * 0.75 // nearer is thicker and brighter
      const green = Math.round(250 * Math.pow(lf, 2.2) + 40 * lf)
      const blue = Math.round(220 * Math.pow(lf, 3.5) + 20 * lf)
      // outer glow, then the hot core
      ctx.strokeStyle = `rgba(232, 50, 32, ${0.1 * lf * near * rb.weight})`
      ctx.lineWidth = 16 * lf * near * rb.weight
      ctx.stroke()
      ctx.strokeStyle = `rgba(255, ${green}, ${blue}, ${0.9 * lf * near})`
      ctx.lineWidth = (0.8 + lf * 4.6) * near * rb.weight
      ctx.stroke()
      i = Math.max(j, i + 1)
    }
  }

  const glow = (ctx, p, size) => {
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size)
    g.addColorStop(0, 'rgba(255, 246, 228, 0.95)')
    g.addColorStop(0.18, 'rgba(255, 150, 70, 0.45)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(p.x - size, p.y - size, size * 2, size * 2)
  }

  const sparkLayer = (ctx, front) => {
    for (const s of sparks) {
      if (s.z > 0 !== front) continue
      const life = 1 - s.life / s.max
      ctx.fillStyle = `rgba(255, ${170 + life * 80}, ${90 + life * 120}, ${life})`
      ctx.beginPath()
      ctx.arc(s.x, s.y, 0.6 + life * 1.4, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const back = {
    resize() {
      for (const rb of ribbons) rb.pts.length = 0
      sparks.length = 0
    },
    draw(ctx, t, dt, { w, h }) {
      state.now = t
      ctx.clearRect(0, 0, w, h)

      // The room: the warm wall is a still CSS background on this canvas; the lit floor ellipse
      // breathes, so it is drawn here.
      ctx.save()
      ctx.translate(w * 0.5, h * 0.9)
      ctx.scale(1, 0.18)
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = `rgba(255, 110, 60, ${0.22 - i * 0.06})`
        ctx.lineWidth = 2 / 0.18
        ctx.beginPath()
        ctx.arc(0, 0, w * (0.16 + i * 0.09) + Math.sin(t * 0.6 + i) * 4, 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.restore()

      // Advance the lights. A fresh (or resized) stage is filled with history at once, so the
      // trails are already there on the first frame, and in the still frame for reduced motion.
      // History is kept at 30 points a second (smooth at this size), plus a live head every frame.
      // A late frame fills in the points it missed, so the trail never cuts a corner.
      for (const rb of ribbons) {
        if (!rb.pts.length) for (let s = t - TRAIL; s < t; s += 1 / 30) rb.pts.push(at(rb, s, w, h))
        rb.head = at(rb, t, w, h)
        const from = Math.max(rb.pts[rb.pts.length - 1].t, t - TRAIL)
        for (let s = from + 1 / 30; s <= t; s += 1 / 30) rb.pts.push(at(rb, s, w, h))
        while (rb.pts.length && t - rb.pts[0].t > TRAIL) rb.pts.shift()
      }
      const hp = ribbons[0].head

      // Sparks shed by the main light, falling slowly as they cool.
      if (dt > 0) {
        for (let i = 0; i < (small ? 1 : 2); i++) {
          if (r() < 0.7) sparks.push({ x: hp.x, y: hp.y, z: hp.z, vx: (r() - 0.5) * 70, vy: (r() - 0.7) * 60, life: 0, max: 0.5 + r() * 0.8 })
        }
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]
          s.life += dt
          s.vy += 40 * dt
          s.x += s.vx * dt
          s.y += s.vy * dt
          if (s.life >= s.max) sparks.splice(i, 1)
        }
      }

      // The lamp: a soft light that rides with the head, brighter when it swings toward you.
      const lamp = lampRef.current
      if (lamp) {
        // from its place in the style sheet: 50% across, 60% down
        lamp.style.transform = `translate3d(${(hp.x - w * 0.5).toFixed(1)}px, ${(hp.y - h * 0.6).toFixed(1)}px, 0)`
        lamp.style.opacity = (0.55 + hp.z * 0.35).toFixed(3)
      }

      ctx.globalCompositeOperation = 'lighter'
      for (const rb of ribbons) stroke(ctx, rb, false)
      for (const rb of ribbons) {
        const p = rb.head
        if (p.z <= 0) glow(ctx, p, 30 * rb.weight)
      }
      sparkLayer(ctx, false)

      // Embers drifting up; the ones near the head flare.
      for (const e of embers) {
        e.y -= e.v * dt
        if (e.y < -0.02) {
          e.y = 1.02
          e.x = r()
        }
        const x = (e.x + Math.sin(t * 0.4 + e.p) * 0.01) * w
        const y = e.y * h
        const near = Math.max(0, 1 - Math.hypot(x - hp.x, y - hp.y) / 160)
        ctx.fillStyle = `rgba(255, ${140 + near * 100}, ${70 + near * 120}, ${(e.a * (0.6 + Math.sin(t * 2 + e.p * 4) * 0.4) + near) * 0.7})`
        ctx.beginPath()
        ctx.arc(x, y, e.s * (1 + near * 1.5), 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalCompositeOperation = 'source-over'
    },
  }

  const front = {
    draw(ctx, t, dt, { w, h }) {
      ctx.clearRect(0, 0, w, h)
      if (!ribbons[0].pts.length) return
      ctx.globalCompositeOperation = 'lighter'
      for (const rb of ribbons) stroke(ctx, rb, true)
      for (const rb of ribbons) {
        const p = rb.head
        if (p && p.z > 0) glow(ctx, p, 46 * rb.weight)
      }
      sparkLayer(ctx, true)
      ctx.globalCompositeOperation = 'source-over'
    },
  }

  return { back, front }
}
