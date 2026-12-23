import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ProjectCover from '../ProjectCover'
import { featured, kindOf, liveLink, projects } from '../../data/projects'
import { useRevealed } from '../../lib/cine'

// Straight after the opening: three real cases, before the film goes on. Each says what it is,
// what my role was, and links to its case study (and to the live product while it is online).
// It moves like the scenes around it: the headline is unmasked line by line, then each case draws
// its rule across, opens its picture like the page-change shutter and lifts its words into place.
// Every case plays when it is reached, so on a phone they arrive one by one. The motion is CSS
// (cine-scenes.css); without JavaScript or with reduced motion everything is simply in place.
export default function CineCases() {
  const head = useRef(null)
  const live = useRevealed(head, 0.6)
  return (
    <section id="cases" className="cine-cases" aria-labelledby="cases-title">
      <header ref={head} className={`cine-cases__head ${live ? 'is-live' : ''}`}>
        <p className="cine-over">Selected work</p>
        <h2 id="cases-title" className="cine-cases__title">
          <span className="cine-cases__line">
            <span>Three products,</span>
          </span>{' '}
          <span className="cine-cases__line">
            <span>
              built <em>end to end.</em>
            </span>
          </span>
        </h2>
      </header>
      <ol className="cine-cases__list">
        {featured.slice(0, 3).map((p, i) => (
          <Case key={p.id} project={p} index={i} />
        ))}
      </ol>
      <p className="cine-cases__more">
        <Link to="/work" className="cine-btn">
          All {projects.length} portfolio entries <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </p>
    </section>
  )
}

function Case({ project: p, index }) {
  const card = useRef(null)
  const live = useRevealed(card, 0.2)
  return (
    <li ref={card} className={`cine-case ${live ? 'is-live' : ''}`} style={{ '--c': p.accent, '--i': index }}>
      <Link to={`/work/${p.id}`} className="cine-case__media" tabIndex={-1} aria-hidden="true">
        <ProjectCover project={p} sizes="(max-width: 760px) 92vw, (max-width: 1000px) 45vw, (max-width: 1430px) 28vw, 392px" />
      </Link>
      <div className="cine-case__copy">
        <p className="cine-case__meta">
          <b>{String(index + 1).padStart(2, '0')}</b> {p.sector} · {p.year}
        </p>
        <h3 className="cine-case__title">
          <Link to={`/work/${p.id}`}>{p.title}</Link>
        </h3>
        <p className="cine-case__line">{p.tagline}.</p>
        <p className="cine-case__role">{p.role || kindOf(p).roleLine}</p>
        <p className="cine-case__links">
          <Link to={`/work/${p.id}`}>
            Read the case study <ArrowRight size={15} aria-hidden="true" />
          </Link>
          {liveLink(p) && (
            <a href={liveLink(p)} target="_blank" rel="noopener noreferrer">
              Open the live product <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </p>
      </div>
    </li>
  )
}
