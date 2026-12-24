import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Figure from './Figure'
import ProjectCover from '../ProjectCover'
import { stageProjects } from '../../data/cinema'
import { kindOf, liveLink, projects } from '../../data/projects'
import { usePointerParallax, useRevealed } from '../../lib/cine'

// The amphitheatre: where each screen stands around the figure. x / y are % of the stage,
// s is its size, ry its turn toward the centre, z its depth (1 = nearest).
const stackOf = (p) => (Array.isArray(p.stack) ? p.stack : Object.values(p.stack || {}).flat()).slice(0, 5)

// Each has a place of its own: a screen may stand close to another, but no name is ever covered,
// not by a neighbour, the figure or the focus panel (bottom left).
const SLOTS = [
  { x: 50, y: 12, s: 1.3, ry: 0, z: 0.9 },
  { x: 14, y: 34, s: 1.06, ry: 26, z: 1.1 },
  { x: 86, y: 34, s: 1.06, ry: -26, z: 1.1 },
  { x: 30, y: 8, s: 1.0, ry: 18, z: 0.8 },
  { x: 70, y: 8, s: 1.0, ry: -18, z: 0.8 },
  { x: 26, y: 41, s: 0.68, ry: 12, z: 0.55 },
  { x: 36.5, y: 41, s: 0.68, ry: 6, z: 0.5 },
  { x: 63.5, y: 41, s: 0.68, ry: -6, z: 0.5 },
  { x: 74, y: 41, s: 0.68, ry: -12, z: 0.55 },
  { x: 82.5, y: 71, s: 0.68, ry: -16, z: 0.7 },
  { x: 34, y: 66, s: 1.0, ry: 16, z: 1.0 },
  { x: 68, y: 66, s: 1.0, ry: -16, z: 1.0 },
]

// Scene four, the projects: twelve real projects stand around the figure on a lit floor. They
// rise as one system, far row first, then float; the pointer moves the whole room by depth and
// hovering a screen lifts it toward you while the rest ease back.
export default function CineProjects() {
  const section = useRef(null)
  const live = useRevealed(section, 0.2)
  const [hot, setHot] = useState(null)
  // The last screen you looked at stays in the focus panel, so its links can be reached.
  const [pick, setPick] = useState(0)
  const look = (i) => {
    setHot(i)
    setPick(i)
  }
  const focus = stageProjects[pick]
  usePointerParallax(section, 2.4)

  return (
    <section
      ref={section}
      id="projects"
      data-scene="Projects"
      className={`cine-projects ${live ? 'is-live' : ''} ${hot !== null ? 'has-hot' : ''}`}
      aria-labelledby="projects-title"
    >
      <div className="cine-projects__room" aria-hidden="true">
        <span className="cp-floor" />
        <span className="cp-ring cp-ring--a" />
        <span className="cp-ring cp-ring--b" />
        <span className="cp-ring cp-ring--c" />
      </div>

      <h2 id="projects-title" className="cp-label cp-label--title">
        Projects
      </h2>
      <p className="cp-label cp-label--ideas" aria-hidden="true">
        Ideas
        <br />
        Interfaces
        <br />
        Systems
        <br />
        <b>Real impact</b>
      </p>
      <p className="cp-label cp-label--real" aria-hidden="true">
        Real
        <br />
        projects
        <br />
        real
        <br />
        clients
      </p>
      <span className="cp-label cp-label--num" aria-hidden="true">
        {String(pick + 1).padStart(2, '0')}
      </span>

      <div className="cine-projects__world">
        <ul className="cp-deck">
          {stageProjects.map((p, i) => {
            const s = SLOTS[i]
            return (
              <li
                key={p.id}
                className={`cp-card ${hot === i ? 'is-hot' : ''} ${hot === null && pick === i ? 'is-picked' : ''}`}
                style={{ '--x': `${s.x}%`, '--y': `${s.y}%`, '--s': s.s, '--ry': `${s.ry}deg`, '--z': s.z, '--i': i, '--c': p.accent }}
              >
                <Link
                  to={`/work/${p.id}`}
                  className="cp-card__link"
                  onPointerEnter={() => look(i)}
                  onPointerLeave={() => setHot(null)}
                  onFocus={() => look(i)}
                  onBlur={() => setHot(null)}
                >
                  {/* the width of .cp-card: a grid up to 1100px, then its place in the room */}
                  <ProjectCover
                    project={p}
                    sizes={`(max-width: 599px) 45vw, (max-width: 860px) 31vw, (max-width: 1100px) 23vw, min(${(12.7 * s.s).toFixed(1)}vw, ${Math.round(320 * s.s)}px)`}
                  />
                  <span className="cp-card__cap">
                    <span className="cp-card__title">{p.title}</span>
                    <span className="cp-card__meta">
                      {p.sector} · {p.year}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="cine-projects__man">
          <Figure scene="projects" />
        </div>
      </div>

      <aside className="cp-focus" aria-label="Project in focus">
        <p className="cp-focus__kind">
          {focus.kindLabel || kindOf(focus).short} · {focus.year}
        </p>
        <h3 className="cp-focus__title">{focus.title}</h3>
        <p className="cp-focus__line">{focus.tagline}</p>
        <ul className="cp-focus__stack" aria-label="Built with">
          {stackOf(focus).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="cp-focus__links">
          <Link to={`/work/${focus.id}`}>
            Case study <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          {liveLink(focus) && (
            <a href={liveLink(focus)} target="_blank" rel="noopener noreferrer">
              Live site <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </p>
      </aside>

      <div className="cine-projects__foot">
        <Link to="/work" className="cine-btn">
          Browse all {projects.length} portfolio entries <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
