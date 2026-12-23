import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, ExternalLink, PlayCircle } from 'lucide-react'
import { GithubIcon } from './ui/Icons'
import { caseAction, liveLink, statusOf } from '../data/projects'
import { setPendingBrief } from '../lib/brief'

// How far a project is, what of it a visitor can open, and the one next step that is honest for it:
// a walkthrough on a call, a question about my part in a team, or the public code. Used at the end of
// a case study and on a landing page that rests on one project. The contact form learns which
// project it was from the id, kept in this tab's memory: nothing about it is put into the address.
export default function CaseAction({ project }) {
  const { pathname } = useLocation()
  const { label, text } = caseAction(project)
  const status = statusOf(project)
  const live = liveLink(project)
  return (
    <div className="case-action">
      {status.length > 0 && (
        <dl className="case-status">
          {status.map(([part, state]) => (
            <div key={part}>
              <dt className="mono">{part}</dt>
              <dd>{state}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="case-ask">
        <p>{text}</p>
        <p className="case-btns">
          <Link to="/contact" className="btn btn-primary" onClick={() => setPendingBrief({ project: project.id, from: pathname })}>
            <span>{label}</span> <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {live && (
            <a className="btn btn-ghost" href={live} target="_blank" rel="noreferrer">
              Open it <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
          {project.walkthrough && (
            <a className="btn btn-ghost" href={project.walkthrough} target="_blank" rel="noreferrer">
              Watch the recording <PlayCircle size={16} aria-hidden="true" />
            </a>
          )}
        </p>
      </div>
      {project.links && (
        <ul className="case-links">
          {project.links.map((l) => (
            <li key={l.name}>
              <a href={l.url} target="_blank" rel="noreferrer">
                <GithubIcon width={18} height={18} aria-hidden="true" /> {l.name} on GitHub
              </a>
              <span>{l.text}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
