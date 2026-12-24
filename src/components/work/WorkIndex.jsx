import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ProjectCover from '../ProjectCover'
import { liveLink } from '../../data/projects'

const pad = (n) => String(n).padStart(2, '0')

// The work, as an index: one ruled row per project.
// With a mouse, the project's picture floats beside the pointer while a row is hovered (the
// list only writes the pointer position into two CSS variables; the rest is CSS). On touch
// screens the same picture sits inside the row instead.
export default function WorkIndex({ items, start = 0 }) {
  const list = useRef(null)
  // The floating pictures are lazy images inside hidden cards, so the browser would only start
  // fetching one when its row is first hovered and the card would appear empty. As soon as a
  // mouse enters the list, all of them start loading.
  const warmed = useRef(false)
  const warm = (e) => {
    if (warmed.current || e.pointerType !== 'mouse') return
    warmed.current = true
    list.current.querySelectorAll('.irow-cover img').forEach((img) => (img.loading = 'eager'))
  }
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    // Beside the pointer, on the side that has room for it, never past the top or bottom edge
    // and never over the name of the project it belongs to.
    // The width is the one in .irow-cover; the pictures are 16 by 10.
    const vw = document.documentElement.clientWidth
    const vh = window.innerHeight
    const w = Math.min(vw * 0.31, 480)
    const half = w * 0.3125 + 20
    const name = e.target.closest('.irow')?.querySelector('.irow-title').getBoundingClientRect().right ?? 0
    const x = Math.max(name + 12, e.clientX + 30 + w > vw - 12 ? e.clientX - 30 - w : e.clientX + 30)
    const y = Math.max(half, Math.min(vh - half, e.clientY))
    list.current.style.setProperty('--cx', `${Math.round(x)}px`)
    list.current.style.setProperty('--cy', `${Math.round(y)}px`)
  }

  return (
    <ul className="index" ref={list} onPointerEnter={warm} onPointerMove={onMove}>
      {items.map((p, i) => (
        <li key={p.id}>
          <Link to={`/work/${p.id}`} className="irow" style={{ '--c': p.accent }}>
            <span className="irow-idx mono">{pad(start + i + 1)}</span>
            <span className="irow-title">
              {p.title}
              {liveLink(p) && (
                <span className="live-tag mono">
                  <i className="signal-dot" aria-hidden="true" /> Live
                </span>
              )}
            </span>
            <span className="irow-tag">{p.tagline}</span>
            <span className="irow-sector mono">{p.sector}</span>
            <span className="irow-year mono">{p.year}</span>
            <ArrowUpRight className="irow-arrow" size={26} strokeWidth={1.2} aria-hidden="true" />
            <span className="irow-cover" aria-hidden="true">
              {/* beside the pointer on a wide screen, a thumbnail in the row everywhere else (.irow-cover) */}
              <ProjectCover
                project={p}
                sizes="(hover: hover) and (pointer: fine) and (min-width: 1000px) min(31vw, 480px), (min-width: 733px) 220px, (min-width: 360px) 30vw, 108px"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
