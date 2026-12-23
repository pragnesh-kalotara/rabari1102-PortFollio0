import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Kinetic from '../fx/Kinetic'
import Scramble from '../fx/Scramble'
import Reveal from '../ui/Reveal'
import { landingPath, landingsIn } from '../../data/landing-links'
import { profile } from '../../data/site'
import { portfolioStats } from '../../data/projects'

const stats = portfolioStats()

// The facts a person (or a search assistant summarising this page) needs, as short direct
// answers, followed by a way into every service and industry page. Headed like the scenes around
// it, but without a number: it is not one of the film's eight.
const answers = [
  {
    q: 'Who is Pragnesh Kalotara?',
    a: `An independent full-stack software developer with ${profile.yearsExperience} years of production experience and a team lead since 2025. ${stats.entries} portfolio entries across web, mobile and desktop: ${stats.client} solo client projects, ${stats.team} team contributions and a set of personal experiments.`,
  },
  { q: 'Where is he based?', a: 'Ahmedabad, Gujarat, India. He works with clients across Gujarat and India, and remotely with clients abroad.' },
  {
    q: 'What does he build?',
    a: 'Business websites, web applications and SaaS, Android apps, Windows desktop software, APIs and backends, and AI automation.',
  },
  { q: 'Can I hire him directly?', a: 'Yes. No agency or marketplace: a free 30-minute call, a fixed written quote, and payment in three milestones.' },
  { q: 'What does it cost?', a: 'Every project is quoted individually: a fixed written quote within 48 hours of a free call, based on the scope you need.' },
]

export default function InShort() {
  return (
    <section className="section in-short" id="in-short">
      <div className="container">
        <header className="cs-head">
          <p className="cine-over">
            <Scramble text="In short" />
          </p>
          <Kinetic text={'The *quick* answers'} />
        </header>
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
            ].map((g, i) => (
              <Reveal key={g.title} delay={0.1 + i * 0.08}>
                <nav aria-label={g.title}>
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
              </Reveal>
            ))}
            <Reveal as="p" delay={0.3}>
              <Link to="/faq" className="tlink">
                More questions answered <ArrowUpRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
