import { useState } from 'react'
import PageHead from '../components/ui/PageHead'
import WorkIndex from '../components/work/WorkIndex'
import { categories, groupCounts, groupOf, projects } from '../data/projects'

const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(id)).length)

// The headline counts come from the data, so adding a project never leaves the page out of date.
const ONES = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
]
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty']
const spell = (n) => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : ''))
const cap = (s) => s[0].toUpperCase() + s.slice(1)
const headTitle = `${cap(spell(projects.length))} projects,\n*built.*`
const headIntro = `${cap(spell(groupCounts.client))} I built on my own for clients, from a restaurant POS to a children's hospital system. ${cap(spell(groupCounts.own))} are my own products and experiments, and ${spell(groupCounts.team)} I built or led inside product companies. They are kept apart on purpose, so you always know which is which.`

export default function WorkPage() {
  const [filter, setFilter] = useState('all')
  const match = (p) => filter === 'all' || p.categories.includes(filter)
  const client = projects.filter((p) => groupOf(p) === 'client' && match(p))
  const own = projects.filter((p) => groupOf(p) === 'own' && match(p))
  const team = projects.filter((p) => groupOf(p) === 'team' && match(p))
  const shown = client.length + own.length + team.length

  return (
    <main id="main">
      <PageHead crumbs={[{ to: '/', label: 'Home' }, { label: 'Work' }]} label="Work" title={headTitle} intro={headIntro} />

      <section className="section work-index">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter projects by type">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                className={`filter ${filter === c.id ? 'is-on' : ''}`}
                onClick={() => setFilter(c.id)}
              >
                <span className="filter-label">
                  {c.label} <sup>{count(c.id)}</sup>
                </span>
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            Showing {shown} of {projects.length} projects.
          </p>

          {client.length > 0 && (
            <>
              <h2 className="group-label mono">
                <b>Client work</b>
                <span className="rule" aria-hidden="true" />
                <span>designed and built solo · {client.length}</span>
              </h2>
              <WorkIndex items={client} />
            </>
          )}

          {own.length > 0 && (
            <>
              <h2 className={`group-label mono ${client.length ? 'is-team' : ''}`}>
                <b>Own products &amp; experiments</b>
                <span className="rule" aria-hidden="true" />
                <span>built solo, not for a client · {own.length}</span>
              </h2>
              <WorkIndex items={own} start={client.length} />
            </>
          )}

          {team.length > 0 && (
            <>
              <h2 className={`group-label mono ${client.length + own.length ? 'is-team' : ''}`}>
                <b>Inside teams</b>
                <span className="rule" aria-hidden="true" />
                <span>as engineer or team lead · 2023–2026 · {team.length}</span>
              </h2>
              <WorkIndex items={team} start={client.length + own.length} />
              <p className="fineprint">
                Team projects were built for employers and their customers. I describe my own part in them and leave the confidential details out.
              </p>
            </>
          )}

          {shown === 0 && <p className="empty">Nothing in this category yet.</p>}
        </div>
      </section>
    </main>
  )
}
