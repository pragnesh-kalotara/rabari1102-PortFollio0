import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, PlayCircle } from 'lucide-react'
import ProjectCover from '../components/ProjectCover'
import Reveal from '../components/ui/Reveal'
import Kinetic from '../components/fx/Kinetic'
import CaseAction from '../components/CaseAction'
import NotFound from './NotFound'
import { getProject, isSolo, kindOf, liveLink, platformLabels, projects, relatedProjects } from '../data/projects'
import { caseLinkText, landingPath, landingsForProject } from '../data/landing-links'

export default function ProjectPage() {
  const { id } = useParams()
  const project = getProject(id)
  // Keyed so moving between projects replays the entrance instead of morphing in place.
  return project ? <ProjectView key={project.id} project={project} /> : <NotFound />
}

function ProjectView({ project }) {
  const coverRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: coverRef, offset: ['start end', 'end start'] })
  const coverY = useTransform(scrollYProgress, [0, 1], ['-3%', '3%'])

  const idx = projects.indexOf(project)
  const next = projects[(idx + 1) % projects.length]
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const related = relatedProjects(project)
  const solo = isSolo(project)
  const live = liveLink(project)

  const meta = [
    ['Sector', project.sector],
    ['Type', platformLabels[project.platform]],
    ['Year', project.year],
    ['My role', kindOf(project).role],
  ]

  // Each block is one part of the case study. Blocks with nothing real to say are left out.
  const blocks = [
    { h: 'Overview', body: <p className="pp-lead">{project.summary}</p> },
    { h: 'The challenge', body: <p>{project.problem}</p> },
    {
      h: solo ? 'What I built' : 'My part in it',
      body: (
        <div>
          <p>{project.solution}</p>
          {project.note && <p className="pp-note">{project.note}</p>}
        </div>
      ),
    },
    {
      h: 'Key features',
      body: (
        <ol className="pp-features">
          {project.features.map((f, i) => (
            <li key={f}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              {f}
            </li>
          ))}
        </ol>
      ),
    },
    {
      h: 'Stack, layer by layer',
      body: (
        <dl className="pp-stack">
          {Object.entries(project.stack).map(([layer, items]) => (
            <div key={layer}>
              <dt className="mono">{layer}</dt>
              <dd className="chips">
                {items.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
  ]

  return (
    <main id="main" className="project-page" style={{ '--c': project.accent }}>
      <div className="container">
        <nav className="crumbs mono in" aria-label="Breadcrumb" style={{ '--d': '0ms' }}>
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/work">Work</Link>
            </li>
            <li>
              <span aria-current="page">{project.title}</span>
            </li>
          </ol>
        </nav>

        <header className="pp-head">
          <p className="pp-kind mono in" style={{ '--d': '40ms' }}>
            <span className="pp-swatch" /> {project.kindLabel || kindOf(project).label}
          </p>
          <Kinetic as="h1" mode="css" className="pp-title" text={project.title} />
          <p className="pp-tagline in" style={{ '--d': '300ms' }}>
            {project.tagline}
          </p>

          <dl className="pp-meta in" style={{ '--d': '380ms' }}>
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          {(live || project.walkthrough) && (
            <p className="pp-actions in" style={{ '--d': '440ms' }}>
              {live && (
                <a className="btn btn-ghost pp-live" href={live} target="_blank" rel="noreferrer">
                  Open the live product <ExternalLink size={16} />
                </a>
              )}
              {project.walkthrough && (
                <a className="btn btn-ghost pp-live" href={project.walkthrough} target="_blank" rel="noreferrer">
                  Watch the walkthrough <PlayCircle size={16} />
                </a>
              )}
            </p>
          )}
        </header>

        <div ref={coverRef} className="pp-cover in" style={{ '--d': '420ms' }}>
          <motion.div style={{ y: coverY }}>
            <ProjectCover project={project} large sizes="(max-width: 1690px) 94vw, 1582px" eager />
          </motion.div>
        </div>

        <dl className="pp-numbers" aria-label="Results">
          {project.numbers.map((n, i) => (
            <Reveal key={n.label} className="pp-number" delay={i * 0.06} data-spot>
              <dt>{n.value}</dt>
              <dd>{n.label}</dd>
            </Reveal>
          ))}
        </dl>

        <div className="pp-body">
          {blocks.map((b, i) => (
            <Reveal as="section" className="pp-block" key={b.h}>
              <h2 className="mono">
                <span>{String(i + 1).padStart(2, '0')}</span> {b.h}
              </h2>
              {b.body}
            </Reveal>
          ))}
        </div>

        <section className="pp-action" aria-labelledby="action-h">
          <h2 className="group-label mono" id="action-h">
            <b>What you can see today</b>
            <span className="rule" aria-hidden="true" />
            <span>said plainly</span>
          </h2>
          <CaseAction project={project} />
        </section>

        {related.length > 0 && (
          <section className="pp-related" aria-labelledby="related-h">
            <h2 className="group-label mono" id="related-h">
              <b>Related projects</b>
              <span className="rule" aria-hidden="true" />
              <span>similar problems, solved</span>
            </h2>
            <ul className="related-grid">
              {related.map((p, i) => (
                <Reveal as="li" key={p.id} delay={i * 0.06}>
                  <Link to={`/work/${p.id}`} className="related" style={{ '--c': p.accent }} data-spot>
                    <span className="mono">
                      {kindOf(p).short} · {p.year}
                    </span>
                    <strong>{p.title}</strong>
                    <span className="related-tag">{p.tagline}</span>
                    <span className="round-arrow" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </section>
        )}

        {landingsForProject(project.id).length > 0 && (
          <section className="pp-related" aria-labelledby="services-h">
            <h2 className="group-label mono" id="services-h">
              <b>Need something like this?</b>
              <span className="rule" aria-hidden="true" />
              <span>related services</span>
            </h2>
            <ul className="chips pp-services">
              {landingsForProject(project.id).map((l) => (
                <li key={landingPath(l)}>
                  <Link to={landingPath(l)} className="chip">
                    {caseLinkText(project.id, l)} <ArrowUpRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav className="pp-pager" aria-label="More projects">
          <Link to={`/work/${prev.id}`} className="pp-pager-link" style={{ '--c': prev.accent }}>
            <span className="mono">
              <ArrowLeft size={14} /> Previous
            </span>
            <strong>{prev.title}</strong>
          </Link>
          <Link to={`/work/${next.id}`} className="pp-pager-link is-next" style={{ '--c': next.accent }}>
            <span className="mono">
              Next <ArrowRight size={14} />
            </span>
            <strong>{next.title}</strong>
          </Link>
        </nav>
      </div>
    </main>
  )
}
