import { Link } from 'react-router-dom'
import PageHead from '../components/ui/PageHead'
import { FaqList } from '../components/Faq'
import { GroupLabel } from '../components/landing/Blocks'
import { faqGroups } from '../data/faq'

export default function FaqPage() {
  return (
    <main id="main">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { label: 'FAQ' }]}
        label="Frequently asked questions"
        title={'Straight *answers.*'}
        intro="Who I am, what I build, what it costs, how payment and ownership work, and what happens after launch. Each answer starts with the short version."
      />
      <nav className="section faq-toc container" aria-label="FAQ topics">
        <ul className="chips">
          {faqGroups.map((g) => (
            <li key={g.id}>
              <a className="chip" href={`#${g.id}`}>
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {faqGroups.map((g) => (
        <section key={g.id} className="section faq faq-group" id={g.id} aria-labelledby={`${g.id}-h`}>
          <div className="container">
            <GroupLabel id={`${g.id}-h`} note={`${g.items.length} questions`}>
              {g.title}
            </GroupLabel>
            <FaqList items={g.items} idPrefix={`q-${g.id}`} firstOpen={false} />
          </div>
        </section>
      ))}
      <section className="section">
        <div className="container">
          <p className="fineprint">
            Not answered here? <Link to="/contact">Ask me directly</Link>, or read the <Link to="/pricing">pricing</Link> and{' '}
            <Link to="/services">services</Link> pages.
          </p>
        </div>
      </section>
    </main>
  )
}
