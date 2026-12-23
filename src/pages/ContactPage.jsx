import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Mail, Phone } from 'lucide-react'
import PageHead from '../components/ui/PageHead'
import Reveal from '../components/ui/Reveal'
import Contact from '../components/Contact'
import { WhatsappIcon } from '../components/ui/Icons'
import { process } from '../data/services'
import { profile } from '../data/site'

export default function ContactPage() {
  return (
    <main id="main">
      {/* The title is smaller here than on other pages, so that every way to reach me is on the
          first screen. They are plain links: they work before, and without, JavaScript. */}
      <PageHead
        className="is-compact"
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Contact' }]}
        label="Contact"
        title={'Have an idea worth building?\nLet’s make it *real.*'}
        intro="Message, call or email me now, or write a short brief below. The first call is free, and a fixed written quote follows it."
      >
        <div className="contact-now">
          <a className="btn btn-primary" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
            <WhatsappIcon width={18} height={18} /> WhatsApp
          </a>
          <a className="btn btn-ghost" href={profile.phoneHref}>
            <Phone size={17} /> Call <span className="contact-now__detail">{profile.phone}</span>
          </a>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
            <Mail size={17} /> Email <span className="contact-now__detail">{profile.email}</span>
          </a>
          <a className="btn btn-ghost" href="#brief">
            Jump to brief <ArrowDown size={17} />
          </a>
        </div>
      </PageHead>

      <Contact />

      <section className="section next-steps">
        <div className="container">
          <h2 className="group-label mono">
            <b>What happens next</b>
            <span className="rule" aria-hidden="true" />
            <span>the first three steps</span>
          </h2>
          <ol className="next-grid">
            {process.slice(0, 3).map((p, i) => (
              <Reveal as="li" key={p.step} className="next" delay={i * 0.06} data-spot>
                <span className="next-n">{i + 1}</span>
                <p className="mono">{p.time}</p>
                <h3>{p.step}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="section-cta">
            <Link to="/services#faq" className="link-arrow">
              Questions first? Read the FAQ
              <span className="round-arrow">
                <ArrowUpRight size={17} />
              </span>
            </Link>
            <Link to="/services" className="link-arrow">
              See what I build
              <span className="round-arrow">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
