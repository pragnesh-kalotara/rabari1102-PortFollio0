import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHead from '../ui/SectionHead'
import Reveal from '../ui/Reveal'
import { inr } from '../ui/CountUp'
import { landingPath, landingsIn } from '../../data/landing-links'
import { profile } from '../../data/site'
import { services } from '../../data/services'
import { groupCounts, projects } from '../../data/projects'

const cheapest = Math.min(...services.map((s) => s.from))

// The facts a person (or a search assistant summarising this page) needs, as short direct
// answers, followed by a way into every service and industry page.
const answers = [
  {
    q: 'Who is Pragnesh Kalotara?',
    a: `An independent full-stack software developer with ${profile.yearsExperience} years of production experience and a team lead since 2025. ${projects.length} projects across web, mobile and desktop on this site: ${groupCounts.client} built for clients, ${groupCounts.own} of his own products and experiments, and ${groupCounts.team} built inside product companies.`,
  },
  { q: 'Where is he based?', a: 'Ahmedabad, Gujarat, India. He works with clients across Gujarat and India, and remotely with clients abroad.' },
  {
    q: 'What does he build?',
    a: 'Business websites, web applications and SaaS, Android apps, Windows desktop software, APIs and backends, and AI automation.',
  },
  { q: 'Can I hire him directly?', a: 'Yes. No agency or marketplace: a free 30-minute call, a fixed written quote, and payment in three milestones.' },
  { q: 'What does it cost?', a: `Projects start at ${inr(cheapest)} for a small website. Every service’s starting price is on the pricing page.` },
]

export default function InShort({ num }) {
  return (
    <section className="section in-short" id="in-short">
      <div className="container">
        <SectionHead num={num} label="In short" title={'The *quick* answers.'} />
        <div className="in-short-grid">
          <dl className="in-short-qa">
            {answers.map((x, i) => (
              <Reveal key={x.q} delay={i * 0.04}>
                <dt>{x.q}</dt>
                <dd>{x.a}</dd>
              </Reveal>
            ))}
          </dl>
          <div className="in-short-links">
            {[
              { title: 'Services', items: landingsIn('services') },
              { title: 'Industries', items: landingsIn('solutions') },
              { title: 'Hiring', items: landingsIn('hire') },
            ].map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <p className="mono">{g.title}</p>
                <ul>
                  {g.items.map((l) => (
                    <li key={l.slug}>
                      <Link to={landingPath(l)} className="tlink">
                        {l.crumb} <ArrowUpRight size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <p>
              <Link to="/faq" className="tlink">
                More questions answered <ArrowUpRight size={14} />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
