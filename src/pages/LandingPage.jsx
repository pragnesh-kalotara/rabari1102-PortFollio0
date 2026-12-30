import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHead from '../components/ui/PageHead'
import Reveal from '../components/ui/Reveal'
import SectionHead from '../components/ui/SectionHead'
import Island from '../components/ui/Island'
import Faq from '../components/Faq'
import { Guide, PageCards, ProjectCards, RichText, TickList } from '../components/landing/Blocks'
import GroupLabel from '../components/landing/GroupLabel'
import NotFound from './NotFound'
import { getLanding } from '../data/landing'
import { getProject, usingIt } from '../data/projects'
import { process, payment } from '../data/services'
import { profile } from '../data/site'
import { setPendingBrief } from '../lib/brief'

const longDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const parents = {
  services: { to: '/services', label: 'Services' },
  solutions: { to: '/solutions', label: 'Solutions' },
}

// One template for every service, industry-solution and hiring page (data: src/data/landing.js).
// The order follows the questions a visitor has: what is it → is it for me → what do I get →
// has he done it before → how does it work and what does it cost → my remaining questions.
export default function LandingPage() {
  const { pathname } = useLocation()
  const [, section, slug] = pathname.split('/')
  const l = getLanding(section, slug)
  if (!l) return <NotFound />
  // The enquiry button carries the service over to the contact form (src/components/contact/BriefForm.jsx).
  const startEnquiry = () => setPendingBrief({ type: l.contact, about: l.crumb, from: pathname })

  const crumbs = [{ to: '/', label: 'Home' }, ...(parents[section] ? [parents[section]] : []), { label: l.crumb }]
  const facts = [
    ['Price', 'Fixed quote after a free call'],
    ['Typical first version', `${l.weeks} weeks`],
    ['Built by', `${profile.name}, ${profile.city}`],
    ['You own', l.product ? `All code and every account of a custom build. ${usingIt(getProject(l.product))}` : 'All code and every account'],
  ]

  return (
    <main id="main" className="landing">
      <PageHead crumbs={crumbs} label={l.label} title={l.h1} intro={l.opening || l.intro}>
        <div className="hero-ctas">
          <Link to="/contact" className="btn btn-primary btn-lg" onClick={startEnquiry}>
            Discuss your project <ArrowUpRight size={18} />
          </Link>
        </div>
      </PageHead>

      <section className="section lp-short" aria-labelledby="lp-short-h">
        <div className="container lp-short-grid">
          <div>
            <GroupLabel id="lp-short-h" note="the direct answer">
              In short
            </GroupLabel>
            <p className="lp-answer">{l.answer}</p>
            {l.opening && <p className="lp-more">{l.intro}</p>}
            {l.more && (
              <p className="lp-more">
                <RichText text={l.more} />
              </p>
            )}
            {l.showUpdated && (
              <p className="lp-more mono">
                Last updated: <time dateTime={l.updated}>{longDate(l.updated)}</time>
              </p>
            )}
          </div>
          <dl className="lp-facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section lp-fit">
        <div className="container lp-two">
          <Reveal>
            <GroupLabel note="the usual starting point">Sound familiar?</GroupLabel>
            <ul className="lp-problems">
              {l.problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06}>
            <GroupLabel note="deliverables">What you get</GroupLabel>
            <TickList items={l.offer} />
          </Reveal>
        </div>
      </section>

      {l.guides
        .filter((g) => !g.after)
        .map((g) => (
          <Guide key={g.label} guide={g} />
        ))}

      <section className="section lp-proof">
        <div className="container">
          <SectionHead
            label="Proof"
            title={'Built *before,* not promised.'}
            intro="Concrete things I have already shipped of this kind. Each case study says whether I built it alone for a client or as part of a team."
          />
          <ol className="pp-features lp-caps">
            {l.capabilities.map((c, i) => (
              <li key={c}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                {c}
              </li>
            ))}
          </ol>
          <div className="lp-two lp-evidence">
            <div>
              <GroupLabel as="h3" note="who does what">
                My role
              </GroupLabel>
              <p>{l.role}</p>
            </div>
            {l.examples.map((x) => {
              const { id, title } = getProject(x.project)
              return (
                <div key={id}>
                  <GroupLabel as="h3" note="a real implementation">
                    Example: {title}
                  </GroupLabel>
                  <p>
                    {x.text} <Link to={`/work/${id}`}>Read the {title} case study</Link>.
                  </p>
                </div>
              )
            })}
          </div>
          <GroupLabel as="h3" note="case studies">
            Related work
          </GroupLabel>
          <ProjectCards ids={l.projects} />
        </div>
      </section>

      {l.extra?.length > 0 && (
        <section className="section lp-extra">
          <div className="container lp-extra-grid">
            {l.extra.map((x) => (
              <div key={x.heading}>
                <GroupLabel note="in detail">{x.heading}</GroupLabel>
                <p>
                  <RichText text={x.text} />
                </p>
                {x.items && <TickList items={x.items} />}
              </div>
            ))}
          </div>
        </section>
      )}

      {l.guides
        .filter((g) => g.after)
        .map((g) => (
          <Guide key={g.label} guide={g} />
        ))}

      <section className="section lp-how">
        <div className="container">
          <SectionHead label="How it works" title={'From first call to *launch.*'} />
          <ol className="next-grid lp-steps">
            {process.map((p, i) => (
              <Reveal as="li" key={p.step} className="next" delay={i * 0.05} data-spot>
                <span className="next-n">{i + 1}</span>
                <p className="mono">{p.time}</p>
                <h3>{p.step}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ol>
          <div className="lp-two lp-terms">
            <div>
              <GroupLabel as="h3" note="technologies">
                Built with
              </GroupLabel>
              <div className="chips">
                {l.stack.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <GroupLabel as="h3" note="how it works">
                Quote and payment
              </GroupLabel>
              <p>
                A fixed written quote within 48 hours of a free call{l.weeks ? `; a first version usually takes ${l.weeks} weeks` : ''}. Paid in milestones:{' '}
                {payment.map((p) => `${p.pct}% ${p.label}`).join(', ')}.
              </p>
            </div>
          </div>
          {l.limits?.length > 0 && (
            <div className="lp-limits">
              <GroupLabel as="h3" note="said plainly">
                What this does not include
              </GroupLabel>
              <ul className="lp-problems">
                {l.limits.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          )}
          <p className="lp-next-step">
            <Link to="/contact" className="btn btn-primary" onClick={startEnquiry}>
              {section === 'hire' ? 'Tell me about your project' : `Ask about ${l.crumb}`} <ArrowUpRight size={16} />
            </Link>
          </p>
          {section !== 'hire' && (
            <p className="lp-more">
              Start with a{' '}
              <Link to="/contact" onClick={startEnquiry}>
                free 30-minute call
              </Link>
              , or <Link to="/work">see the case studies</Link>.
            </p>
          )}
        </div>
      </section>

      <Island>
        <Faq
          items={l.faqs}
          id="questions"
          label="Questions"
          title={'Asked *before* hiring.'}
          intro="Straight answers to what people ask about this kind of project."
        />
      </Island>

      <section className="section lp-next">
        <div className="container">
          <GroupLabel note="read next">Related pages</GroupLabel>
          <PageCards paths={l.related} />
        </div>
      </section>
    </main>
  )
}
