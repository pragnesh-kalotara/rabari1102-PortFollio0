import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import SectionHead from './ui/SectionHead'
import Reveal from './ui/Reveal'
import { LinkedinIcon } from './ui/Icons'
import { experience } from '../data/experience'
import { profile } from '../data/site'
import { FOLD_MS, hold } from '../lib/hold'

export default function Experience() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section experience" id="experience">
      <div className="container exp-grid">
        <div className="exp-intro">
          <SectionHead
            label="Experience"
            title={'Trained on *real* teams.'}
            intro={`${profile.yearsExperience} years in product companies, team lead since 2025. That is where I learned to ship on time, review code properly and keep clients in the loop. Now you get that, without the company around it.`}
          />
          <Reveal className="exp-links" delay={0.2}>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Read the CV <ArrowUpRight size={17} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <LinkedinIcon width={16} height={16} /> Check it on LinkedIn
            </a>
          </Reveal>
        </div>

        <ol className="exp-list">
          {experience.map((e, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={e.company} className={`exp ${isOpen ? 'is-open' : ''}`} delay={i * 0.06}>
                <button
                  className="exp-head"
                  onClick={(e) => hold(e.currentTarget, () => setOpen(isOpen ? -1 : i), FOLD_MS)}
                  aria-expanded={isOpen}
                  aria-controls={`exp-${i}`}
                >
                  <span className="exp-period mono">
                    {e.current && <i className="pulse-dot" />}
                    {e.period}
                  </span>
                  <span className="exp-role">
                    <strong>{e.company}</strong>
                    <span>
                      {e.role} · {e.location}
                    </span>
                  </span>
                  <motion.span className="exp-toggle" animate={{ rotate: isOpen ? 45 : 0 }}>
                    <Plus size={18} />
                  </motion.span>
                </button>
                {/* Always in the HTML, collapsed with CSS, so every role's detail can be read and indexed. */}
                <div id={`exp-${i}`} className={`exp-body acc ${isOpen ? 'is-open' : ''}`}>
                  <div className="acc-in">
                    <div className="exp-body-in">
                      <ul>
                        {e.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                      <div className="chips">
                        {e.technologies.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
