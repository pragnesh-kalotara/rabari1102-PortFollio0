import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import PageHead from '../components/ui/PageHead'
import Reveal from '../components/ui/Reveal'
import Island from '../components/ui/Island'
import Estimator from '../components/Estimator'
import WhyCheaper from '../components/WhyCheaper'
import Faq from '../components/Faq'
import { inr } from '../components/ui/CountUp'
import { GroupLabel, TickList } from '../components/landing/Blocks'
import { payment, services } from '../data/services'
import { serviceLanding } from '../data/landing'
import { faqGroups } from '../data/faq'

// How engagements are priced. Only models that the rest of the site already commits to.
const models = [
  {
    title: 'Fixed-price project',
    text: 'The default. A written scope with screens, features, price and dates within 48 hours of the first call. The price does not move unless you change the scope.',
  },
  {
    title: 'Paid audit, then a quote',
    text: 'For an existing app that someone else started: a few days to find out what is worth keeping, then a fixed quote for the rest.',
  },
  {
    title: 'Monthly care plan',
    text: 'After the 30 free days of fixes: updates, backups, monitoring and small changes for a monthly fee. Optional; you can also take maintenance in-house.',
  },
]

export default function PricingPage() {
  return (
    <main id="main">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Pricing' }]}
        label="Pricing"
        title={'What it *costs,*\nin plain numbers.'}
        intro="Starting prices for a small first version of each kind of project, how payment works, and an estimator that gives a rough range in a minute. The real number comes as a fixed written quote after a free call."
      >
        <div className="hero-ctas">
          <Link to="/pricing#estimate" className="btn btn-primary btn-lg">
            Estimate my project <ArrowDownRight size={18} />
          </Link>
          <Link to="/contact" className="btn btn-ghost btn-lg">
            Ask for a quote <ArrowUpRight size={18} />
          </Link>
        </div>
      </PageHead>

      <section className="section" aria-labelledby="price-table-h">
        <div className="container">
          <GroupLabel id="price-table-h" note="INR, small first version">
            Starting prices
          </GroupLabel>
          <div className="table-wrap">
            <table className="price-table">
              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">Starts at</th>
                  <th scope="col">Typical timeline</th>
                  <th scope="col">Usually for</th>
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.id}>
                    <th scope="row">
                      <Link to={serviceLanding[s.id]}>{s.title}</Link>
                    </th>
                    <td className="mono">{inr(s.from)}</td>
                    <td className="mono">{s.weeks} weeks</td>
                    <td>{s.audience}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fineprint">
            Prices are starting points for a small first version, in INR. For clients outside India I quote in USD or EUR. Size, user roles, payments, live
            features and a second mobile platform add to the price; the estimator below shows by how much.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="models-h">
        <div className="container">
          <GroupLabel id="models-h" note="ways to work together">
            Engagement models
          </GroupLabel>
          <ol className="next-grid">
            {models.map((m, i) => (
              <Reveal as="li" key={m.title} className="next" delay={i * 0.06} data-spot>
                <span className="next-n">{i + 1}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </Reveal>
            ))}
          </ol>
          <div className="lp-two lp-terms">
            <div>
              <GroupLabel as="h3" note="never 100% upfront">
                How payment works
              </GroupLabel>
              <TickList items={payment.map((p) => `${p.pct}% ${p.label}`)} />
            </div>
            <div>
              <GroupLabel as="h3" note="included in every project">
                Always included
              </GroupLabel>
              <TickList
                items={['Code in your GitHub from day one', 'Every account in your name', 'A live link every week', '30 days of free fixes after launch']}
              />
            </div>
          </div>
        </div>
      </section>

      <Island>
        <Estimator />
      </Island>
      <Island>
        <WhyCheaper />
      </Island>
      <Island>
        <Faq
          items={faqGroups.find((g) => g.id === 'cost').items}
          id="cost-faq"
          label="Cost questions"
          title={'Money, *answered.*'}
          intro="The questions about price that come up on almost every first call."
        />
      </Island>
    </main>
  )
}
