// Small building blocks shared by the landing, pricing, FAQ and blog pages. They reuse the
// site's existing classes (group-label, related, next, chips, tick) so new pages look like
// they were always part of the edition.
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { getProject } from '../../data/projects'
import { getLanding } from '../../data/landing'
import { metaFor } from '../../seo/routes'

export function GroupLabel({ children, note, id, as: Tag = 'h2' }) {
  return (
    <Tag className="group-label mono" id={id}>
      <b>{children}</b>
      <span className="rule" aria-hidden="true" />
      {note && <span>{note}</span>}
    </Tag>
  )
}

export function TickList({ items, className = '' }) {
  return (
    <ul className={`service-gets ${className}`}>
      {items.map((d) => (
        <li key={d}>
          <span className="tick" aria-hidden="true">
            <Check size={12} strokeWidth={3} />
          </span>
          {d}
        </li>
      ))}
    </ul>
  )
}

// Cards linking to case studies, used as evidence on landing pages and articles.
export function ProjectCards({ ids }) {
  const list = ids.map(getProject).filter(Boolean)
  if (!list.length) return null
  return (
    <ul className="related-grid">
      {list.map((p, i) => (
        <Reveal as="li" key={p.id} delay={i * 0.06}>
          <Link to={`/work/${p.id}`} className="related" style={{ '--c': p.accent }} data-spot>
            <span className="mono">
              {p.kind === 'freelance' ? 'Client project · built solo' : 'Team project · my part described'} · {p.year}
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
  )
}

// Cards linking to other pages on the site, labelled with their real titles.
const labelFor = (path) => {
  const m = path.match(/^\/(services|solutions|hire)\/(.+)$/)
  const l = m && getLanding(m[1], m[2])
  if (l) return { kicker: l.label, title: l.crumb, text: l.intro }
  const meta = metaFor(path)
  return { kicker: meta.crumbs.at(-1)?.name || 'Page', title: meta.title.split(' | ')[0], text: meta.description }
}

export function PageCards({ paths }) {
  return (
    <ul className="related-grid">
      {paths.map((path, i) => {
        const c = labelFor(path)
        return (
          <Reveal as="li" key={path} delay={i * 0.06}>
            <Link to={path} className="related" data-spot>
              <span className="mono">{c.kicker}</span>
              <strong>{c.title}</strong>
              <span className="related-tag">{c.text}</span>
              <span className="round-arrow" aria-hidden="true">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </Reveal>
        )
      })}
    </ul>
  )
}

// Turns "[label](/path)" in plain text into links. Only site paths and https URLs become links.
export function RichText({ text }) {
  const parts = []
  const re = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g
  let last = 0
  let m
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const [, label, href] = m
    parts.push(
      href.startsWith('/') ? (
        <Link key={m.index} to={href}>
          {label}
        </Link>
      ) : (
        <a key={m.index} href={href} target="_blank" rel="noreferrer">
          {label}
        </a>
      ),
    )
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}
