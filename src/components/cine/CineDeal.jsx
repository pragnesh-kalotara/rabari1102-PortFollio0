import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Quote } from 'lucide-react'
import { heroPromises, testimonials } from '../../data/site'
import { payment, process } from '../../data/services'
import { projects } from '../../data/projects'
import { useRevealed } from '../../lib/cine'

// Scene seven, how we work: the part a client actually worries about, said plainly. Five steps on
// a lit track (call, quote, demos, launch, handover), the payment split, the promises, and the
// clients' own words. The testimonials block only appears once data/site.js has real quotes.
export default function CineDeal() {
  const section = useRef(null)
  const live = useRevealed(section, 0.2)
  const quotes = testimonials.filter((t) => t?.quote && t?.name)

  return (
    <section ref={section} id="how" data-scene="How we work" className={`cine-deal ${live ? 'is-live' : ''}`} aria-labelledby="how-title">
      <header className="cs-head">
        <p className="cine-over">Scene 07 · Working together</p>
        <h2 id="how-title">
          How we <em>work</em>
        </h2>
        <p className="cs-sub">No surprises: you know the price, the dates and the next step before anything starts.</p>
      </header>

      <ol className="cd-track">
        {process.map((s, i) => (
          <li key={s.step} className="cd-step" style={{ '--i': i }}>
            <span className="cd-step__n" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className="cd-step__time">{s.time}</p>
            <h3 className="cd-step__title">{s.step}</h3>
            <p className="cd-step__text">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="cd-terms">
        <div className="cd-pay" aria-label="How payment is split">
          <p className="cd-label">You pay in three parts</p>
          <div className="cd-pay__bar">
            {payment.map((p) => (
              <span key={p.label} style={{ flexGrow: p.pct }}>
                <b>{p.pct}%</b> {p.label}
              </span>
            ))}
          </div>
        </div>
        <ul className="cd-promises">
          {[...heroPromises, '30 days of free fixes'].map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      {quotes.length > 0 && (
        <div className="cd-quotes">
          <p className="cine-over">In their words</p>
          <ul>
            {quotes.map((t) => {
              const project = projects.find((p) => p.id === t.project)
              return (
                <li key={t.name}>
                  <figure>
                    <Quote className="cd-quotes__mark" size={22} aria-hidden="true" />
                    <blockquote>
                      <p>{t.quote}</p>
                    </blockquote>
                    <figcaption>
                      <b>{t.name}</b>
                      <span>
                        {t.role}
                        {project && (
                          <>
                            {' · '}
                            <Link to={`/work/${project.id}`}>{project.title}</Link>
                          </>
                        )}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <div className="cd-actions">
        <Link to="/contact" className="cine-btn cine-btn--solid">
          Book a free call <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
        <Link to="/services#estimate" className="cine-btn">
          Get a rough estimate
        </Link>
      </div>
    </section>
  )
}
