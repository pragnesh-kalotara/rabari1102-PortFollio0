import { useState } from 'react'
import PageHead from '../components/ui/PageHead'
import WorkIndex from '../components/work/WorkIndex'
import { categories, portfolioStats, projects } from '../data/projects'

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
const stats = portfolioStats()
const headTitle = `${cap(spell(stats.entries))} portfolio entries,\n*built.*`
const headIntro = `${cap(spell(stats.client))} are client work I built on my own, from a restaurant POS to a children's hospital system; one of them groups six small business websites. ${cap(spell(stats.team))} I built or led inside product companies. ${cap(spell(stats.personal))} are my own products and experiments, not client work. They are kept apart on purpose, so you always know which is which.`

export default function WorkPage() {
  const [filter, setFilter] = useState('all')
  const match = (p) => filter === 'all' || p.categories.includes(filter)
  const client = projects.filter((p) => p.kind === 'freelance' && match(p))
  const team = projects.filter((p) => p.kind === 'team' && match(p))
  const personal = projects.filter((p) => p.kind === 'personal' && match(p))
  const shown = client.length + team.length + personal.length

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
            Showing {shown} of {projects.length} portfolio entries.
          </p>

          {client.length > 0 && (
            <>
              <h2 className="group-label mono">
                <b>Client work</b>
                <span className="rule" aria-hidden="true" />
                <span>solo client projects · designed and built alone · {client.length}</span>
              </h2>
              <WorkIndex items={client} />
            </>
          )}

          {team.length > 0 && (
            <>
              <h2 className={`group-label mono ${client.length ? 'is-team' : ''}`}>
                <b>Inside teams</b>
                <span className="rule" aria-hidden="true" />
                <span>as engineer or team lead · 2023–2026 · {team.length}</span>
              </h2>
              <WorkIndex items={team} start={client.length} />
              <p className="fineprint">
                Team projects were built for employers and their customers. I describe my own part in them and leave the confidential details out.
              </p>
            </>
          )}

          {personal.length > 0 && (
            <>
              <h2 className={`group-label mono ${client.length + team.length ? 'is-team' : ''}`}>
                <b>My own products and experiments</b>
                <span className="rule" aria-hidden="true" />
                <span>built in my own time, not for a client · {personal.length}</span>
              </h2>
              <WorkIndex items={personal} start={client.length + team.length} />
            </>
          )}

          {shown === 0 && <p className="empty">Nothing in this category yet.</p>}
        </div>
      </section>
    </main>
  )
}
