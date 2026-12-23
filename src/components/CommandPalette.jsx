import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CornerDownLeft, FileText, Mail, Phone, Search, Wrench } from 'lucide-react'
import { WhatsappIcon } from './ui/Icons'
import { askMe, searchIndex } from '../data/search-index'
import { prepare, search } from '../lib/search'

const ICONS = { page: FileText, service: Wrench, project: ArrowUpRight, out: ArrowUpRight, whatsapp: WhatsappIcon, mail: Mail, phone: Phone, file: FileText }
const prepared = prepare(searchIndex)

// The rows for what is typed. Nothing typed: everything there is, in groups. Otherwise the best match
// first, whatever its group. No match: what comes closest, and ways to ask me.
function look(query) {
  const { asked, found, close } = search(prepared, query)
  if (!asked) return { rows: searchIndex, grouped: true, count: searchIndex.length }
  if (found.length) return { rows: found, count: found.length }
  const pages = close.filter((row) => row.to).map((row) => ({ ...row, group: 'Closest pages' }))
  return { rows: [...pages, ...askMe], grouped: true, count: 0, close: pages.length }
}

// Quick search, opened with Ctrl / ⌘ + K or the search button in the header. What it knows is in
// data/search-index.js and how it ranks in lib/search.js. What is typed stays in this window: it is
// never put into an address, a message or an event.
//
// A proper dialog: focus stays in the field, arrow keys move through the list, Enter opens, Escape
// closes and gives the focus back.
export default function CommandPalette({ open, onClose, typed }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const input = useRef(null)
  const list = useRef(null)
  const opener = useRef(null)
  const { rows, grouped, count, close } = useMemo(() => look(query), [query])

  const ask = (text) => {
    setQuery(text)
    setIndex(0)
    if (list.current) list.current.scrollTop = 0
  }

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
    // The field takes the keys from here on; what was typed before it was there comes first.
    if (typed.current) ask(typed.current)
    typed.current = null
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
      ask('')
      opener.current?.focus?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Keep the highlighted row in view.
  useEffect(() => {
    if (index) list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
    else if (list.current) list.current.scrollTop = 0
  }, [index, open])

  const run = (row) => {
    if (!row) return
    onClose()
    if (row.to) navigate(row.to)
    else if (row.href.startsWith('https:')) window.open(row.href, '_blank', 'noopener')
    else window.location.href = row.href // mailto: and tel: open the app for it, not a page
  }

  const onKey = (e) => {
    if (e.nativeEvent.isComposing) return // the keys belong to the keyboard for Hindi, Gujarati, Chinese…
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => (i + 1) % rows.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => (i - 1 + rows.length) % rows.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(rows[index])
    } else if (e.key === 'Tab') e.preventDefault() // focus stays in the field; arrows move the list
  }

  const shown = query.trim()
  const nothing = count === 0 && (close ? `No page matches all of “${shown}”.` : `Nothing on this site matches “${shown}”.`)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmdk-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => {
            if (e.target !== e.currentTarget) return
            e.preventDefault() // or the click would take the focus away from where it is given back to
            onClose()
          }}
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
                onChange={(e) => ask(e.target.value)}
                onKeyDown={onKey}
                placeholder="Service, project, tool or city…"
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                aria-controls="cmdk-list"
                aria-activedescendant={`cmdk-${index}`}
                aria-label="Search pages, projects and actions"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck="false"
                enterKeyHint="go"
                maxLength={120}
              />
              <button type="button" className="cmdk-close" onClick={onClose}>
                <kbd aria-hidden="true">esc</kbd>
                <span>Close</span>
              </button>
            </div>
            <p className="sr-only" role="status">
              {shown &&
                (nothing
                  ? `${nothing} ${close ? 'The closest pages follow, and' : 'Below are'} ways to ask me directly.`
                  : count === 1
                    ? '1 result'
                    : `${count} results`)}
            </p>
            {nothing && <p className="cmdk-empty">{nothing}</p>}
            <ul className="cmdk-list" id="cmdk-list" role="listbox" aria-label="Results" ref={list}>
              {rows.map((row, i) => {
                const head = grouped && row.group !== rows[i - 1]?.group ? row.group : null
                const Icon = ICONS[row.icon]
                const hint = grouped || row.group !== 'Projects' ? row.hint : `Project · ${row.hint}`
                return (
                  <li key={row.group + (row.to || row.href)} role="presentation">
                    {head && <p className="cmdk-group mono">{head}</p>}
                    <div
                      id={`cmdk-${i}`}
                      role="option"
                      aria-selected={i === index}
                      className="cmdk-item"
                      // Only a pointer that moves takes the highlight. The list also changes under a
                      // pointer that rests, and Enter would then open whatever slid below it.
                      onMouseMove={(e) => (e.movementX || e.movementY) && setIndex(i)}
                      onClick={() => run(row)}
                    >
                      <span className="cmdk-icon">
                        <Icon size={16} width={16} height={16} aria-hidden="true" />
                      </span>
                      <span className="cmdk-text">
                        <span className="cmdk-label">{row.label}</span> {hint && <span className="cmdk-hint">{hint}</span>}
                      </span>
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
              <span>{count === 1 ? '1 result' : `${count} results`}</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
