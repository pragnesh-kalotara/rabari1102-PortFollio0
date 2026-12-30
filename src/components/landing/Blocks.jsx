// Small building blocks shared by the landing, FAQ and blog pages. They reuse the
// site's existing classes (group-label, related, next, chips, tick) so new pages look like
// they were always part of the edition.
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionHead from '../ui/SectionHead'
import CaseAction from '../CaseAction'
import GroupLabel from './GroupLabel'
import { getProject, kindOf } from '../../data/projects'
import { availabilityOn } from '../../data/site'
import { useToday } from '../../lib/hooks'
import { getLanding } from '../../data/landing'
import { metaFor } from '../../seo/routes'

export function TickList({ items, className = '' }) {
  return (
    <ul className={`service-gets ${className}`}>
      {items.map((d) => (
        <li key={d}>
          <span className="tick" aria-hidden="true">
            <Check size={12} strokeWidth={3} />
          </span>
          <span>
            <RichText text={d} />
          </span>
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

// A link inside a card or a sentence: to a page of this site, or to an address outside it.
function GoLink({ to, children, ...rest }) {
  return to.startsWith('/') ? (
    <Link to={to} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={to} target="_blank" rel="noreferrer" {...rest}>
      {children}
    </a>
  )
}

// The part only this page has (`guides` in src/data/landing.js): a comparison, a set of made-up
// examples, the steps of an integration, or how far one project is.
export function Guide({ guide: g }) {
  const { text: availability } = availabilityOn(useToday())
  const fill = (text) => text.replace('{availability}', availability)
  const cards = g.steps || g.items || []
  const List = g.steps ? 'ol' : 'ul'
  return (
    <section className="section lp-guide">
      <div className="container">
        <SectionHead label={g.label} title={g.title} intro={g.intro} />
        {cards.length > 0 && (
          // cards with rows line up row by row on a wide screen, so they can be compared
          <List
            className={`guide ${cards.length % 3 ? 'guide--pairs' : ''}`}
            style={{ '--rows': cards[0].rows?.length }}
            data-compare={cards.every((c) => c.rows) || undefined}
          >
            {cards.map((c, i) => (
              <Reveal as="li" className="guide-card" key={c.title} delay={(i % 3) * 0.05}>
                {g.steps && (
                  <span className="next-n" aria-hidden="true">
                    {i + 1}
                  </span>
                )}
                <h3>{c.title}</h3>
                {c.text && !g.example && <p>{fill(c.text)}</p>}
                {c.rows && (
                  <dl>
                    {c.rows.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {c.text && g.example && <p>{c.text}</p>}
                {c.list && <TickList items={c.list} />}
                {c.seen && <p className="guide-seen">{c.seen}</p>}
                {(c.link || c.note) && (
                  <p className="guide-more">
                    {c.link && (
                      <GoLink to={c.link.to}>
                        {c.link.label.replace(/\S+$/, '')}
                        {/* the arrow stays on the line of the last word */}
                        <span className="nowrap">
                          {c.link.label.match(/\S+$/)[0]} <ArrowUpRight size={15} aria-hidden="true" />
                        </span>
                      </GoLink>
                    )}
                    {c.note && <span>{c.note}</span>}
                  </p>
                )}
              </Reveal>
            ))}
          </List>
        )}
        {g.table && <DataTable table={g.table} />}
        {g.project && <CaseAction project={getProject(g.project)} />}
        {g.close && (
          <p className="guide-close">
            <RichText text={g.close} />
          </p>
        )}
      </div>
    </section>
  )
}

// A plain table: { head: [column], rows: [[row name, cell, …]] }.
export function DataTable({ table }) {
  return (
    <div className="table-wrap">
      <table className="price-table">
        <thead>
          <tr>
            {table.head.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([name, ...cells]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {cells.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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
      <GoLink key={m.index} to={href}>
        {label}
      </GoLink>,
    )
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}
