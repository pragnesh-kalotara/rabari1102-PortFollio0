import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Figure from './Figure'
import { finaleCopy, wordmark } from '../../data/cinema'
import { profile } from '../../data/site'
import { rng, useCanvasScene, usePointerParallax, useRevealed } from '../../lib/cine'
import { useToday } from '../../lib/hooks'

const Lines = ({ lines }) =>
  lines.map((l, i) => (
    <span key={i}>
      {l}
      {i < lines.length - 1 && <br />}
    </span>
  ))

// The closing shot. A dim ember world comes up first, then the name surfaces through red fog
// and sharpens; the figure stands in front; the captions hold the corners and a quiet row at
// the bottom carries every way to reach me.
export default function CineFinale() {
  const section = useRef(null)
  const canvas = useRef(null)
  const live = useRevealed(section, 0.35)
  usePointerParallax(section, 2)
  // the fog is pure blur, so a third of the resolution looks the same and costs a ninth
  useCanvasScene(canvas, section, fogFx, { scale: 0.34 })
  const year = useToday().slice(0, 4)

  return (
    <section ref={section} id="finale" data-scene="Let's build" className={`cine-finale ${live ? 'is-live' : ''}`} aria-labelledby="finale-title">
      <canvas ref={canvas} className="cine-finale__fog" aria-hidden="true" />

      <p className="cine-finale__word" aria-hidden="true">
        {wordmark}
      </p>
      <div className="cine-finale__man">
        <Figure facing="toward" scene="finale" />
      </div>

      <div className="cine-finale__end">
        <h2 id="finale-title" className="cine-finale__ask">
          Have something worth building?
        </h2>
        <div className="cine-finale__cta">
          <div className="cine-finale__btns">
            <Link to="/contact" className="cine-btn cine-btn--solid">
              Start a project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a href={`https://wa.me/${profile.whatsapp}`} className="cine-btn" target="_blank" rel="noopener noreferrer">
              WhatsApp me
            </a>
          </div>
          <p className="cine-finale__reply">I reply within 24 hours · free first call</p>
        </div>
      </div>

      <p className="f-cap f-cap--tl" aria-hidden="true">
        <Lines lines={finaleCopy.topLeft} />
      </p>
      <blockquote className="f-cap f-cap--quote">
        <p>
          “<Lines lines={finaleCopy.quote} />”
        </p>
      </blockquote>
      <p className="f-cap f-cap--bl" aria-hidden="true">
        <Lines lines={finaleCopy.bottomLeft} />
      </p>
      <p className="f-cap f-cap--tr" aria-hidden="true">
        <Lines lines={finaleCopy.topRight} />
      </p>
      <p className="f-cap f-cap--br" aria-hidden="true">
        <Lines lines={finaleCopy.bottomRight} />
      </p>

      <div className="cine-finale__bar">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <nav aria-label="Elsewhere">
          <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={profile.github} target="_blank" rel="me noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="me noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
        </nav>
        <small>
          © {year} {profile.name}
        </small>
      </div>
    </section>
  )
}

// Drifting fog banks in the scene's red. The steady glow behind them is a still CSS background
// on the canvas element and the film grain is the site-wide overlay, so each frame only moves the
// fog, drawn small (see the scale above).
function fogFx() {
  const r = rng(53)
  const blobs = Array.from({ length: 9 }, () => ({
    x: r(),
    y: 0.35 + r() * 0.6,
    rad: 0.25 + r() * 0.3,
    sx: (r() - 0.5) * 0.02,
    ph: r() * 6.28,
    a: 0.25 + r() * 0.3,
  }))
  return {
    draw(ctx, t, dt, { w, h }) {
      ctx.clearRect(0, 0, w, h)
      for (const f of blobs) {
        const x = ((f.x + Math.sin(t * 0.07 + f.ph) * 0.08 + t * f.sx) % 1.3) * w
        const y = (f.y + Math.sin(t * 0.11 + f.ph) * 0.03) * h
        const rad = f.rad * Math.max(w, h)
        const fog = ctx.createRadialGradient(x, y, 0, x, y, rad)
        fog.addColorStop(0, `rgba(170, 34, 22, ${f.a * 0.35})`)
        fog.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = fog
        ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2)
      }
    },
  }
}
