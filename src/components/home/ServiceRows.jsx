import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHead from '../ui/SectionHead'
import { services } from '../../data/services'

const pad = (n) => String(n).padStart(2, '0')

// What I build, as a list: one ruled row per service. The row inverts under the pointer.
export default function ServiceRows({ num }) {
  return (
    <section className="section srows" id="services">
      <div className="container">
        <SectionHead
          num={num}
          label="Services"
          title={'One engineer,\nthe *whole* product.'}
          intro="Pick the row that sounds like your situation. Every project gets a fixed written quote after one call."
        />

        <ul className="srow-list">
          {services.map((s, i) => (
            <li key={s.id}>
              <Link to={`/services#${s.id}`} className="srow" data-cursor="Details">
                <span className="srow-idx mono">{pad(i + 1)}</span>
                <span className="srow-title">{s.title}</span>
                <span className="srow-problem">{s.problem}</span>
                <span className="srow-price mono">
                  <span>{s.weeks} weeks</span>
                </span>
                <ArrowUpRight className="srow-arrow" size={30} strokeWidth={1.2} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="section-cta">
          <Link to="/contact" className="btn btn-ghost">
            Ask for a quote
          </Link>
          <Link to="/services" className="tlink">
            Everything each service includes
          </Link>
        </p>
      </div>
    </section>
  )
}
