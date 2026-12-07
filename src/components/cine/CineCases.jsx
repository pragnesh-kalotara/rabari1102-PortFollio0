import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ProjectCover from '../ProjectCover'
import { featured, kindOf, liveLink, projects } from '../../data/projects'

// Straight after the opening: three real cases, before the film goes on. Each says what it is,
// what my role was, and links to its case study (and to the live product while it is online).
// Plain HTML from the build, so it reads the same without JavaScript or motion.
export default function CineCases() {
  const cases = featured.slice(0, 3)
  return (
    <section id="cases" className="cine-cases" aria-labelledby="cases-title">
      <div className="cine-cases__head">
        <p className="cine-cases__label">Selected work</p>
        <h2 id="cases-title" className="cine-cases__title">
          Three products, built end to end.
        </h2>
      </div>
      <ol className="cine-cases__list">
        {cases.map((p, i) => (
          <li key={p.id} className="cine-case" style={{ '--c': p.accent }}>
            <Link to={`/work/${p.id}`} className="cine-case__media" tabIndex={-1} aria-hidden="true">
              <ProjectCover project={p} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 45vw, 400px" />
            </Link>
            <p className="cine-case__meta">
              <b>{String(i + 1).padStart(2, '0')}</b> {p.sector} · {p.year}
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
          </li>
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
