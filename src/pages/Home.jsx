import { useEffect, useRef } from 'react'
import CineHero from '../components/cine/CineHero'
import CineCases from '../components/cine/CineCases'
import CineUniverse from '../components/cine/CineUniverse'
import CineJourney from '../components/cine/CineJourney'
import CineProjects from '../components/cine/CineProjects'
import CineAbout from '../components/cine/CineAbout'
import CineServices from '../components/cine/CineServices'
import CineDeal from '../components/cine/CineDeal'
import CineFinale from '../components/cine/CineFinale'
import Island from '../components/ui/Island'
import InShort from '../components/home/InShort'
import { useActiveScene, useSceneScroll } from '../lib/cine'

// The home page is a short film in eight scenes: the opening → the creative universe → a journey
// through time → the projects → who I am → what I build → how we work → the closing shot. One scroll controller
// (useSceneScroll) feeds every scene its progress, and the rail on the right lets anyone jump
// straight to a scene without sitting through the ones before it. Right after the opening, three
// featured cases put real work one scroll away, and before the closing shot a block of quick
// answers gives readers and search assistants the facts in brief. Neither is a numbered scene, but
// both move and look like the ones around them.
const SCENES = [
  { id: 'opening', name: 'Opening' },
  { id: 'universe', name: 'Creative universe' },
  { id: 'journey', name: 'Journey' },
  { id: 'projects', name: 'Projects' },
  { id: 'who', name: 'Who I am' },
  { id: 'capabilities', name: 'What I build' },
  { id: 'how', name: 'How we work' },
  { id: 'finale', name: 'Let’s build' },
]

// Where the film stands, and a way to jump to any scene. It keeps its own state: moving from scene to
// scene redraws this list and leaves the scenes themselves alone.
function Rail({ film }) {
  const active = useActiveScene(film)
  return (
    <nav className="cine-rail" aria-label="Scenes">
      <p className="cine-rail__now" aria-hidden="true">
        <b>{String(active + 1).padStart(2, '0')}</b> / {String(SCENES.length).padStart(2, '0')}
        <span>{SCENES[active].name}</span>
      </p>
      <ol>
        {SCENES.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={active === i ? 'step' : undefined}>
              <span className="sr-only">{s.name}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default function Home() {
  const main = useRef(null)
  useSceneScroll(main)

  // The later scenes' figures wait (loading="lazy" in Figure.jsx) so that the opening loads fast.
  // Once the page has settled they are fetched anyway: a jump by the rail, or a quick flick on a
  // phone, then finds each figure ready for its entrance instead of popping in after it. A phone
  // does not show two of them (no width), and those it never needs to fetch.
  useEffect(() => {
    let timer
    const settled = () => {
      timer = setTimeout(() => {
        for (const img of main.current?.querySelectorAll('.cine-figure img[loading="lazy"]') ?? []) if (img.offsetWidth) img.loading = 'eager'
      }, 1500)
    }
    if (document.readyState === 'complete') settled()
    else window.addEventListener('load', settled, { once: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', settled)
    }
  }, [])

  return (
    <main ref={main} id="main" className="cine">
      <Rail film={main} />
      <CineHero />
      <Island>
        <CineCases />
      </Island>
      <Island>
        <CineUniverse />
      </Island>
      <Island>
        <CineJourney />
      </Island>
      <Island>
        <CineProjects />
      </Island>
      <Island>
        <CineAbout />
      </Island>
      <Island>
        <CineServices />
      </Island>
      <Island>
        <CineDeal />
      </Island>
      <Island>
        <InShort />
      </Island>
      <Island>
        <CineFinale />
      </Island>
    </main>
  )
}
