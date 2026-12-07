import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Figure from './Figure'
import { heroCopy, wordmark } from '../../data/cinema'
import { isAvailable, profile } from '../../data/site'
import { rng, useCanvasScene, usePointerParallax } from '../../lib/cine'

// Letters of the wordmark (by position) cut out in black on a tall cream panel: the A and the H.
const PANEL_LETTERS = [2, 7]

// Scene one, the opening. The name, the one-line pitch and the two buttons are on screen from the
// first paint; the film plays around them: he walks out of the dark toward the camera, step by
// step, the name settles behind him, the labels and markers snap into place and the composition
// breathes. With reduced motion everything is simply in place.
// The whole entrance is CSS, so it plays even before (or without) JavaScript; the canvas only
// adds the living layer on top: sparks rising through the ember glow.
export default function CineHero() {
  const section = useRef(null)
  const canvas = useRef(null)
  usePointerParallax(section)
  useCanvasScene(canvas, section, heroFx)

  return (
    <section ref={section} id="opening" data-scene="Opening" className="hero cine-hero" aria-labelledby="cine-name">
      <canvas ref={canvas} className="cine-hero__fx" aria-hidden="true" />

      <p className="cine-welcome" aria-hidden="true">
        <b>•••</b> {heroCopy.welcome} <b>•••</b>
      </p>

      {/* The giant wordmark is decoration; the heading's text is the full name and role, the same
          words shown under it, so search engines and screen readers get one readable H1. */}
      <h1 id="cine-name" className="cine-name">
        <span className="sr-only">{`${profile.name}, ${profile.role.toLowerCase()} `}</span>
        <span className="cine-name__word" aria-hidden="true">
          {[...wordmark].map((ch, i) => (
            <span key={i} className={`cine-letter ${PANEL_LETTERS.includes(i) ? 'is-panel' : ''}`} style={{ '--i': i }}>
              {ch}
            </span>
          ))}
        </span>
      </h1>

      <div className="cine-hero__man">
        {/* the walk: he comes out of the dark toward the camera, step by step, and stops */}
        <div className="cine-hero__walk">
          <Figure facing="toward" scene="hero" priority />
          <span className="cine-hero__shadow" aria-hidden="true" />
        </div>
      </div>

      <p className="cine-chip cine-chip--a" aria-hidden="true">
        <span>•{heroCopy.chipA}•</span>
      </p>
      <p className="cine-chip cine-chip--b" aria-hidden="true">
        <span>•{heroCopy.chipB}•</span>
      </p>

      <div className="cine-arrows cine-arrows--l" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>
      <div className="cine-arrows cine-arrows--r" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>
      <div className="cine-dots" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>

      <div className="cine-hero__foot">
        <div className="cine-hero__intro">
          {/* Readable from the very first paint, with or without the animation: who, and what I build. */}
          <p className="cine-hero__who">
            <strong>{profile.name}</strong> · {profile.role}
          </p>
          <p className="cine-hero__pitch">{heroCopy.pitch}</p>
          {isAvailable() && (
            <p className="cine-hero__open">
              <i aria-hidden="true" /> {profile.availability} · {profile.city.split(',')[0]}
            </p>
          )}
          <p className="cine-hero__roles">
            {heroCopy.roles.map((r) => (
              <span key={r}>{r}</span>
            ))}
          </p>
        </div>
        <div className="cine-hero__cta">
          <Link to="/contact" className="cine-btn cine-btn--solid" data-cursor="Let’s talk">
            Discuss a project <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/work" className="cine-btn">
            See all the work
          </Link>
        </div>
        <a href="#universe" className="cine-scroll">
          <span>Scroll</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

// The living layer: sparks drifting up through the ember. The ember glow itself is a still CSS
// background on the canvas element and the film grain is the site-wide overlay, so each frame
// only draws a few dozen small dots.
function heroFx() {
  const r = rng(11)
  const sparks = Array.from({ length: 70 }, () => ({
    x: r(),
    y: r(),
    s: 0.4 + r() * 1.6,
    v: 0.012 + r() * 0.04,
    w: r() * Math.PI * 2,
    a: 0.25 + r() * 0.75,
  }))

  return {
    draw(ctx, t, dt, { w, h }) {
      ctx.clearRect(0, 0, w, h)
      // Rise from black over the first second and a half.
      const wake = Math.min(1, t / 1.6)
      ctx.globalCompositeOperation = 'lighter'
      for (const p of sparks) {
        p.y -= p.v * dt
        if (p.y < -0.05) {
          p.y = 1.05
          p.x = r()
        }
        const x = (p.x + Math.sin(t * 0.5 + p.w) * 0.012) * w
        const y = p.y * h
        const flick = 0.6 + Math.sin(t * 3 + p.w * 5) * 0.4
        ctx.fillStyle = `rgba(255, ${120 + p.a * 80}, 60, ${p.a * flick * wake * 0.8})`
        ctx.beginPath()
        ctx.arc(x, y, p.s, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalCompositeOperation = 'source-over'
    },
  }
}
