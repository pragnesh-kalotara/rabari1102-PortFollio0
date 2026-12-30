import { Link } from 'react-router-dom'
import PageHead from '../components/ui/PageHead'
import GroupLabel from '../components/landing/GroupLabel'
import { TechMark } from '../components/cine/CineUniverse'
import { alsoKnown, technologies, technologyCount } from '../data/technologies'

// A tool used almost everywhere names this many projects; the rest open on request.
const SHOWN = 6

const ProjectLink = ({ project }) => (
  <Link to={`/work/${project.id}`} className="chip tech-use">
    {project.title}
  </Link>
)

function Uses({ tech }) {
  const { name, projects, jobs } = tech
  if (!projects.length)
    return (
      <p className="tech-uses">
        {jobs.map((company) => (
          <span key={company} className="tech-job">
            In my job at {company}
          </span>
        ))}
      </p>
    )
  // One hidden project would take as much room as the button that opens it.
  const cut = projects.length > SHOWN + 1 ? SHOWN : projects.length
  const rest = projects.slice(cut)
  return (
    <div className="tech-uses">
      {projects.slice(0, cut).map((p) => (
        <ProjectLink key={p.id} project={p} />
      ))}
      {rest.length > 0 && (
        <details className="tech-more">
          <summary className="chip">
            +{rest.length} more<span className="sr-only"> projects with {name}</span>
          </summary>
          <div className="tech-uses">
            {rest.map((p) => (
              <ProjectLink key={p.id} project={p} />
            ))}
          </div>
        </details>
      )}
    </div>
  )
}

export default function TechnologiesPage() {
  return (
    <main id="main">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Technologies' }]}
        label="Technical expertise"
        title={'The right tool, *not*\nthe trendy one.'}
        intro={`${technologyCount} technologies, each next to the work it was used in. I pick the stack for your budget and your team, so open any project to see what was built with it.`}
      />

      <nav className="section faq-toc container" aria-label="Kinds of technology">
        <ul className="chips">
          {technologies.map((g) => (
            <li key={g.id}>
              <a className="chip" href={`#${g.id}`}>
                {g.title}
              </a>
            </li>
          ))}
          <li>
            <a className="chip" href="#also">
              Also in my toolbox
            </a>
          </li>
        </ul>
      </nav>

      {technologies.map((g) => (
        <section key={g.id} className="section tech-group" id={g.id} aria-labelledby={`${g.id}-h`}>
          <div className="container tech-grid">
            <div className="tech-about">
              <GroupLabel id={`${g.id}-h`} note={`${g.items.length} technologies`}>
                {g.title}
              </GroupLabel>
              <p>{g.text}</p>
            </div>
            <ul className="tech-list">
              {g.items.map((t) => (
                <li key={t.name} className="tech-row">
                  <h3>
                    <span className="tech-logo" aria-hidden="true">
                      <TechMark name={t.logo} />
                    </span>
                    {t.name}
                  </h3>
                  <Uses tech={t} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="section tech-group tech-also" id="also" aria-labelledby="also-h">
        <div className="container tech-grid">
          <div className="tech-about">
            <GroupLabel id="also-h">Also in my toolbox</GroupLabel>
            <p>
              Tools I know, without a project on this site to show for them. The list is not an offer: what I build for clients is on the{' '}
              <Link to="/services">services</Link> page.
            </p>
          </div>
          <ul className="tech-list">
            {alsoKnown.map((g) => (
              <li key={g.title} className="tech-row">
                <h3>{g.title}</h3>
                <ul className="chips">
                  {g.items.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
