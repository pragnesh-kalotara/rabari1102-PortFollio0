import { Link, useLocation } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import PageHead from '../components/ui/PageHead'
import Reveal from '../components/ui/Reveal'
import SectionHead from '../components/ui/SectionHead'
import Island from '../components/ui/Island'
import Faq from '../components/Faq'
import { inr } from '../components/ui/CountUp'
import { GroupLabel, PageCards, ProjectCards, TickList } from '../components/landing/Blocks'
import NotFound from './NotFound'
import { getLanding } from '../data/landing'
import { getProject } from '../data/projects'
import { process, payment } from '../data/services'
import { profile } from '../data/site'
import { setPendingBrief } from '../lib/brief'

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
  const example = l.example && getProject(l.example.project)
  // The enquiry button carries the service over to the contact form (src/components/Contact.jsx).
  const startEnquiry = () => setPendingBrief({ type: l.contact, service: l.crumb })

  const crumbs = [{ to: '/', label: 'Home' }, ...(parents[section] ? [parents[section]] : []), { label: l.crumb }]
  const facts = [
    ['Starts at', l.priceFrom ? `${inr(l.priceFrom)} (fixed quote after a call)` : 'Quoted after a free call'],
    ['Typical first version', `${l.weeks} weeks`],
    ['Built by', `${profile.name}, ${profile.city}`],
    ['You own', 'All code and every account'],
  ]

  return (
    <main id="main" className="landing">
      <PageHead crumbs={crumbs} label={l.label} title={l.h1} intro={l.intro}>
        <div className="hero-ctas">
          <Link to="/contact" className="btn btn-primary btn-lg" onClick={startEnquiry}>
            Discuss your project <ArrowUpRight size={18} />
          </Link>
          <Link to="/pricing#estimate" className="btn btn-ghost btn-lg">
            Estimate the cost <ArrowDownRight size={18} />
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
          {(l.role || example) && (
            <div className="lp-two lp-evidence">
              {l.role && (
                <div>
                  <GroupLabel as="h3" note="who does what">
                    My role
                  </GroupLabel>
                  <p>{l.role}</p>
                </div>
              )}
              {example && (
                <div>
                  <GroupLabel as="h3" note="a real implementation">
                    Example: {example.title}
                  </GroupLabel>
                  <p>
                    {l.example.text} <Link to={`/work/${example.id}`}>Read the {example.title} case study</Link>.
                  </p>
                </div>
              )}
            </div>
          )}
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
                <p>{x.text}</p>
                {x.items && <TickList items={x.items} />}
              </div>
            ))}
          </div>
        </section>
      )}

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
              <GroupLabel as="h3" note="money">
                Price and payment
              </GroupLabel>
              <p>
                {l.priceFrom ? `Starts at ${inr(l.priceFrom)} for a small first version, usually ${l.weeks} weeks.` : l.priceNote} Paid in milestones:{' '}
                {payment.map((p) => `${p.pct}% ${p.label}`).join(', ')}. <Link to="/pricing">See all prices</Link>.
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
              Ask about {l.crumb} <ArrowUpRight size={16} />
            </Link>
          </p>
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
