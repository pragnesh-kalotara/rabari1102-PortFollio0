import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHead from '../components/ui/PageHead'
import ServiceList from '../components/ServiceList'
import Process from '../components/Process'
import Faq from '../components/Faq'
import Island from '../components/ui/Island'
import { GroupLabel } from '../components/landing/Blocks'
import { landingPath, landingsIn } from '../data/landing'

// The directory: every service, industry and hiring page, as plain links a visitor (and a
// crawler) can follow from one place.
const directory = [
  { id: 'dir-services', title: 'Services', note: 'what I build', items: landingsIn('services') },
  { id: 'dir-solutions', title: 'Industries', note: 'software I have shipped for', items: landingsIn('solutions') },
  { id: 'dir-hire', title: 'Hiring', note: 'how to work with me', items: landingsIn('hire') },
]

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Services' }]}
        label="Services"
        title={'One person,\n*every* layer.'}
        intro="Design, frontend, backend, database, mobile and deployment, from one senior engineer. Below is what I build, who it is for, and what you receive."
      >
        <div className="hero-ctas">
          <Link to="/contact" className="btn btn-primary btn-lg">
            Discuss a project <ArrowUpRight size={18} />
          </Link>
        </div>
      </PageHead>

      <section className="section services-full">
        <div className="container">
          <ServiceList />
          <p className="fineprint">Every project gets a fixed written quote after a free call.</p>
        </div>
      </section>

      <section className="section services-directory" aria-labelledby="dir-h">
        <div className="container">
          <h2 className="sr-only" id="dir-h">
            Every service page
          </h2>
          <div className="lp-extra-grid">
            {directory.map((g) => (
              <nav key={g.id} aria-labelledby={g.id}>
                <GroupLabel id={g.id} note={g.note}>
                  {g.title}
                </GroupLabel>
                <ul className="dir-list">
                  {g.items.map((l) => (
                    <li key={landingPath(l)}>
                      <Link to={landingPath(l)}>{l.crumb}</Link>
                      <span>{l.intro.split('. ')[0].replace(/\.$/, '')}.</span>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </section>

      <Island>
        <Process />
      </Island>
      <Island>
        <Faq />
      </Island>
    </main>
  )
}
