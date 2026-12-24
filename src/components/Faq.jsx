import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionHead from './ui/SectionHead'
import Reveal from './ui/Reveal'
import { faqs } from '../data/services'
import { FOLD_MS, hold } from '../lib/hold'

// An accordion of questions. Every answer is always in the HTML (collapsed with CSS, see
// .acc in pages.css), so search engines, answer engines and in-page search can read all of
// them, not only the one that happens to be open.
export function FaqList({ items, idPrefix = 'faq', firstOpen = true }) {
  const [open, setOpen] = useState(firstOpen ? 0 : -1)
  return (
    <div className="faq-list">
      {items.map((f, i) => {
        const isOpen = open === i
        const id = `${idPrefix}-${i}`
        return (
          <Reveal key={f.q} className={`faq-item ${isOpen ? 'is-open' : ''}`} delay={Math.min(i, 8) * 0.04} y={18}>
            <h3 className="faq-h">
              <button id={`${id}-q`} onClick={(e) => hold(e.currentTarget, () => setOpen(isOpen ? -1 : i), FOLD_MS)} aria-expanded={isOpen} aria-controls={id}>
                <span className="faq-n mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq-q">{f.q}</span>
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="faq-icon" aria-hidden="true">
                  <Plus size={20} />
                </motion.span>
              </button>
            </h3>
            <div id={id} role="region" aria-labelledby={`${id}-q`} className={`faq-a acc ${isOpen ? 'is-open' : ''}`}>
              <div className="acc-in">
                <p>{f.a}</p>
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

export default function Faq({ items = faqs, label = 'Questions', title = 'Fair *questions.*', intro, id = 'faq' }) {
  return (
    <section className="section faq" id={id}>
      <div className="container faq-grid">
        <SectionHead
          label={label}
          title={title}
          intro={intro ?? 'The things clients usually ask on the first call, including the awkward ones. If yours is not here, just ask.'}
        />
        <FaqList items={items} idPrefix={id} />
      </div>
    </section>
  )
}
