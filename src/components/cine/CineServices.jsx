import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../../data/services'
import { useRevealed } from '../../lib/cine'

// Scene six, what I build: an expanding deck, not a grid of cards. Six tall panels stand side by
// side; one is open at a time and shows its own small machine (dashboards stack up, a phone
// turns, a till prints, browser windows float round a cube, requests travel through an API, a
// network lights up), the client's problem, what they get, the stack and the price. A light runs
// round the open panel's edge, a spotlight follows the pointer, and the deck moves on by itself
// every few seconds until someone points at it. Pointing at, clicking or tabbing to a panel opens
// it. Below 1100px the deck becomes an accordion and stops advancing on its own: a tap opens or
// closes a panel, and the tapped row stays where it was on screen while the others fold away.
const inr = (n) => `₹${n.toLocaleString('en-IN')}`

const Bars = ({ n = 7 }) => (
  <span className="v-bars">
    {Array.from({ length: n }, (_, i) => (
      <i key={i} style={{ '--i': i }} />
    ))}
  </span>
)

const VISUALS = {
  // Web apps & SaaS: three dashboard layers stacked in depth, the front one charting live.
  web: () => (
    <span className="v-web">
      {[0, 1, 2].map((k) => (
        <span key={k} className="v-web__panel" style={{ '--k': k }}>
          <span className="v-chrome" />
          <span className="v-web__side" />
          {k === 2 && <Bars />}
        </span>
      ))}
    </span>
  ),
  // Mobile apps: a phone turning in space, a notification dropping in.
  mobile: () => (
    <span className="v-phone">
      <span className="v-phone__body">
        <span className="v-phone__note" />
        <span className="v-phone__row" />
        <span className="v-phone__row" />
        <span className="v-phone__row v-phone__row--short" />
        <span className="v-phone__map" />
      </span>
    </span>
  ),
  // Desktop software: a Windows-style till with a receipt printing out of it.
  desktop: () => (
    <span className="v-desk">
      <span className="v-desk__win">
        <span className="v-chrome" />
        <span className="v-desk__grid">
          {Array.from({ length: 6 }, (_, i) => (
            <i key={i} style={{ '--i': i }} />
          ))}
        </span>
      </span>
      <span className="v-desk__receipt">
        {Array.from({ length: 5 }, (_, i) => (
          <i key={i} />
        ))}
      </span>
    </span>
  ),
  // Business websites: browser windows floating at different depths around a wireframe cube.
  website: () => (
    <span className="v-site">
      <span className="v-site__win v-site__win--a">
        <span className="v-chrome" />
      </span>
      <span className="v-site__win v-site__win--b">
        <span className="v-chrome" />
      </span>
      <span className="v-cube">
        {['f', 'b', 'l', 'r', 't', 'd'].map((f) => (
          <i key={f} className={`v-cube__${f}`} />
        ))}
      </span>
    </span>
  ),
  // APIs & backend: requests travel from clients through the API into data and queues.
  backend: () => (
    <span className="v-api">
      {['App', 'API', 'Data'].map((n, i) => (
        <span key={n} className="v-api__node" style={{ '--i': i }}>
          {n}
        </span>
      ))}
      {[0, 1].map((k) => (
        <span key={k} className="v-api__wire" style={{ '--k': k }}>
          <i />
          <i />
        </span>
      ))}
    </span>
  ),
  // AI features & automation: a small network that lights up layer by layer.
  ai: () => (
    <svg className="v-ai" viewBox="0 0 200 120">
      {[
        [30, 30],
        [30, 60],
        [30, 90],
      ].flatMap(([x1, y1], a) =>
        [
          [100, 22],
          [100, 48],
          [100, 74],
          [100, 100],
        ].map(([x2, y2], b) => <line key={`a${a}${b}`} x1={x1} y1={y1} x2={x2} y2={y2} style={{ '--d': `${(a + b) * 0.12}s` }} />),
      )}
      {[
        [100, 22],
        [100, 48],
        [100, 74],
        [100, 100],
      ].flatMap(([x1, y1], a) =>
        [
          [170, 45],
          [170, 75],
        ].map(([x2, y2], b) => <line key={`b${a}${b}`} x1={x1} y1={y1} x2={x2} y2={y2} style={{ '--d': `${0.6 + (a + b) * 0.12}s` }} />),
      )}
      {[
        [30, 30, 0],
        [30, 60, 0.1],
        [30, 90, 0.2],
        [100, 22, 0.5],
        [100, 48, 0.6],
        [100, 74, 0.7],
        [100, 100, 0.8],
        [170, 45, 1.1],
        [170, 75, 1.2],
      ].map(([cx, cy, d]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" style={{ '--d': `${d}s` }} />
      ))}
    </svg>
  ),
}

const STEP = 6500

export default function CineServices() {
  const section = useRef(null)
  const live = useRevealed(section, 0.15)
  const [pick, setPick] = useState(0)
  const [hold, setHold] = useState(false)
  const [auto, setAuto] = useState(false)
  const [narrow, setNarrow] = useState(false)
  const anchor = useRef(null)

  // The deck advances by itself only on wide screens, with motion allowed, while on screen.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1101px) and (prefers-reduced-motion: no-preference)')
    const set = () => setAuto(mq.matches)
    set()
    mq.addEventListener?.('change', set)
    return () => mq.removeEventListener?.('change', set)
  }, [])
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1100px)')
    const set = () => {
      setNarrow(mq.matches)
      // the wide deck always shows one open panel
      if (!mq.matches) setPick((p) => (p < 0 ? 0 : p))
    }
    set()
    mq.addEventListener?.('change', set)
    return () => mq.removeEventListener?.('change', set)
  }, [])

  // Accordion: when a panel above the tapped one folds away, the page would jump up. Keep the
  // tapped row at the same height on screen instead.
  useLayoutEffect(() => {
    const a = anchor.current
    anchor.current = null
    if (!a) return
    const moved = a.el.getBoundingClientRect().top - a.top
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' })
  }, [pick])

  const choose = (i, e) => {
    if (!narrow) return setPick(i)
    const el = e.currentTarget
    anchor.current = { el, top: el.getBoundingClientRect().top }
    setPick((p) => (p === i ? -1 : i))
  }

  const running = auto && live && !hold
  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => setPick((p) => (p + 1) % services.length), STEP)
    return () => clearTimeout(t)
  }, [running, pick])

  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section
      ref={section}
      id="capabilities"
      data-scene="What I build"
      className={`cine-services ${live ? 'is-live' : ''}`}
      aria-labelledby="capabilities-title"
    >
      <header className="cs-head">
        <p className="cine-over">Scene 06 · Capabilities</p>
        <h2 id="capabilities-title">
          What I <em>build</em>
        </h2>
        <p className="cs-sub">Six kinds of product, each designed, built and launched by one accountable person.</p>
      </header>

      <div
        className={`cs-deck ${running ? 'is-running' : ''}`}
        onPointerEnter={() => setHold(true)}
        onPointerLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}
      >
        {services.map((s, i) => {
          const Visual = VISUALS[s.id]
          const on = pick === i
          return (
            <article
              key={s.id}
              className={`cs-panel cs-panel--${s.id} ${on ? 'is-on' : ''}`}
              style={{ '--i': i }}
              onPointerEnter={(e) => e.pointerType === 'mouse' && !narrow && setPick(i)}
              onPointerMove={spot}
            >
              <h3 className="cs-panel__head">
                <button type="button" aria-expanded={on} aria-controls={`cs-body-${s.id}`} onClick={(e) => choose(i, e)} onFocus={() => !narrow && setPick(i)}>
                  <span className="cs-n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="cs-name">{s.title}</span>
                </button>
              </h3>
              <span className="cs-ghost" aria-hidden="true">
                0{i + 1}
              </span>

              <div id={`cs-body-${s.id}`} className="cs-panel__body">
                <div className="cs-panel__stage">
                  <span className="cs-vis" aria-hidden="true">
                    {Visual ? <Visual /> : null}
                  </span>
                  <ul className="cs-stack" aria-label="Built with">
                    {s.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p className="cs-meta">
                    From <b>{inr(s.from)}</b> · {s.weeks} weeks
                  </p>
                </div>
                <div className="cs-panel__copy">
                  <p className="cs-problem">{s.problem}</p>
                  <p className="cs-blurb">{s.blurb}</p>
                  <p className="cs-label">What you get</p>
                  <ul className="cs-deliv">
                    {s.deliverables.map((d, k) => (
                      <li key={d} style={{ '--k': k }}>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {on && running && <span key={pick} className="cs-timer" aria-hidden="true" style={{ '--step': `${STEP}ms` }} />}
            </article>
          )
        })}
      </div>

      <div className="cs-foot">
        <Link to="/services" className="cine-btn">
          Services, prices and process <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
