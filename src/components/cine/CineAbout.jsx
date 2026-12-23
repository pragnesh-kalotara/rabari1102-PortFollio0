import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Figure from './Figure'
import { about, heroFacts } from '../../data/site'
import { usePointerParallax, useRevealed } from '../../lib/cine'

// Scene five, who I am: an editorial poster rather than a photo beside a paragraph. A red slab
// cuts across the frame, a ghost word slides behind it, the headline is unmasked line by line
// and a light sweeps across the hot words; the story then arrives in three short beats, and the
// numbers sit along the bottom like readouts. Every fact comes from data/site.js.
const LINES = [
  { text: 'Not just a developer.', hot: false },
  { text: 'A digital experience builder.', hot: true },
]

export default function CineAbout() {
  const section = useRef(null)
  const live = useRevealed(section, 0.25)
  usePointerParallax(section, 2.2)

  return (
    <section ref={section} id="who" data-scene="Who I am" className={`cine-about ${live ? 'is-live' : ''}`} aria-labelledby="who-title">
      <span className="ca-slab" aria-hidden="true" />
      <span className="ca-stripes" aria-hidden="true" />
      <p className="ca-ghost" aria-hidden="true">
        Builder
      </p>

      <div className="ca-man">
        <Figure scene="hero" drawn="who" />
      </div>

      <div className="ca-copy">
        <p className="cine-over">Scene 05 · Who I am</p>
        <h2 id="who-title" className="ca-title">
          {LINES.map((l, i) => (
            <span key={l.text} className={`ca-line ${l.hot ? 'ca-line--hot' : ''}`} style={{ '--i': i }}>
              <span>{l.text}</span>{' '}
            </span>
          ))}
        </h2>
        <p className="ca-lead">{about.lead}</p>

        <ol className="ca-beats">
          {about.paragraphs.slice(0, 3).map((p, i) => (
            <li key={i} style={{ '--i': i }}>
              <span className="ca-beats__n" aria-hidden="true">
                0{i + 1}
              </span>
              <p>{p}</p>
            </li>
          ))}
        </ol>

        <Link to="/about" className="cine-btn">
          The full story <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>

      <dl className="ca-facts">
        {heroFacts.map((f, i) => (
          <div key={f.label} style={{ '--i': i }}>
            <dt>{f.value}</dt>
            <dd>{f.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
