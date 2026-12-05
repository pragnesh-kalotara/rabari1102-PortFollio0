import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Calculator, CornerDownLeft, FileText, Home, Mail, Search, User, Wrench } from 'lucide-react'
import { WhatsappIcon } from './ui/Icons'
import { projects } from '../data/projects'
import { profile } from '../data/site'
import { landingPath, landingLinks as landings } from '../data/landing-links'

// Ctrl / ⌘ + K: jump to any page or project, or run a quick action, from the keyboard.
// Opened from the search button in the header too. A proper dialog: focus is trapped in the
// input, arrow keys move through the list, Enter runs, Escape closes and restores focus.
export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const input = useRef(null)
  const list = useRef(null)
  const opener = useRef(null)

  const items = useMemo(() => {
    const go = (to) => () => navigate(to)
    const out = (href) => () => window.open(href, '_blank', 'noopener')
    return [
      { group: 'Pages', label: 'Home', icon: Home, run: go('/') },
      { group: 'Pages', label: 'Work', hint: `${projects.length} projects`, icon: ArrowUpRight, run: go('/work') },
      { group: 'Pages', label: 'Services & pricing', icon: Wrench, run: go('/services') },
      { group: 'Pages', label: 'Pricing', icon: Calculator, run: go('/pricing') },
      { group: 'Pages', label: 'Rough estimate', icon: Calculator, run: go('/pricing#estimate') },
      { group: 'Pages', label: 'FAQ', icon: FileText, run: go('/faq') },
      ...landings.map((l) => ({ group: 'Services & industries', label: l.crumb, hint: l.label, icon: Wrench, run: go(landingPath(l)) })),
      { group: 'Pages', label: 'About', icon: User, run: go('/about') },
      { group: 'Pages', label: 'Contact', icon: Mail, run: go('/contact') },
      ...projects.map((p) => ({
        group: 'Projects',
        label: p.title,
        hint: p.tagline,
        // Searchable but not shown: what the project is, its sector and what it is built with, so a
        // search for "hospital", "Kotlin" or "Razorpay" finds it. Public case-study facts only.
        keywords: [p.topic, p.sector, ...p.categories, ...Object.values(p.stack || {}).flat()].filter(Boolean).join(' '),
        icon: ArrowUpRight,
        run: go(`/work/${p.id}`),
      })),
      { group: 'Actions', label: 'Message on WhatsApp', icon: WhatsappIcon, run: out(`https://wa.me/${profile.whatsapp}`) },
      { group: 'Actions', label: 'Send an email', hint: profile.email, icon: Mail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { group: 'Actions', label: 'Open the CV', icon: FileText, run: out(profile.resume) },
    ]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Every word typed must appear somewhere in the item, in any order: "school app" finds Vidyalay.
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const shown = words.length
    ? items.filter((it) => {
        const text = `${it.label} ${it.hint || ''} ${it.group} ${it.keywords || ''}`.toLowerCase()
        return words.every((w) => text.includes(w))
      })
    : items

  useEffect(() => setIndex(0), [query])

  useEffect(() => {
    if (!open) return
    opener.current = document.activeElement
    const behind = document.querySelectorAll('.route, .footer, header.nav, [data-behind-menu]')
    behind.forEach((el) => el.setAttribute('inert', ''))
    document.body.style.overflow = 'hidden'
    // Focus the field at once (it is in the DOM by now), and again next frame in case the
    // opening animation was still attaching it.
    input.current?.focus()
    const raf = requestAnimationFrame(() => input.current?.focus())
    // Escape closes the palette wherever focus happens to be, even in the instant before the
    // field has taken it.
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onEsc)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onEsc)
      behind.forEach((el) => el.removeAttribute('inert'))
      document.body.style.overflow = ''
      // Start clean next time, so the last search never flashes up when it reopens.
      setQuery('')
      opener.current?.focus?.()
    }
  }, [open])

  // Keep the highlighted row in view.
  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [index, open])

  const run = (it) => {
    onClose()
    it?.run()
  }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => (i + 1) % Math.max(1, shown.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => (i - 1 + shown.length) % Math.max(1, shown.length))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(shown[index])
    } else if (e.key === 'Tab') e.preventDefault() // focus stays in the field; arrows move the list
  }

  let lastGroup = null
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmdk-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="cmdk"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cmdk-field">
              <Search size={18} aria-hidden="true" />
              <input
                ref={input}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKey}
                placeholder="Jump to a page, a project or an action…"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
                aria-activedescendant={shown[index] ? `cmdk-${index}` : undefined}
                aria-label="Search pages, projects and actions"
                autoComplete="off"
                spellCheck="false"
              />
              <kbd>esc</kbd>
            </div>
            <ul className="cmdk-list" id="cmdk-list" role="listbox" aria-label="Results" ref={list}>
              {shown.length === 0 && <li className="cmdk-empty">Nothing matches “{query}”.</li>}
              {shown.map((it, i) => {
                const head = it.group !== lastGroup ? it.group : null
                lastGroup = it.group
                const Icon = it.icon
                return (
                  <li key={it.group + it.label} role="presentation">
                    {head && <p className="cmdk-group mono">{head}</p>}
                    <div
                      id={`cmdk-${i}`}
                      role="option"
                      aria-selected={i === index}
                      className="cmdk-item"
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => run(it)}
                    >
                      <span className="cmdk-icon">
                        <Icon size={16} width={16} height={16} />
                      </span>
                      <span className="cmdk-label">{it.label}</span>
                      {it.hint && <span className="cmdk-hint">{it.hint}</span>}
                      <CornerDownLeft size={14} className="cmdk-enter" aria-hidden="true" />
                    </div>
                  </li>
                )
              })}
            </ul>
            <p className="cmdk-foot mono">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> move
              </span>
              <span>
                <kbd>↵</kbd> open
              </span>
              <span>{shown.length} results</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
