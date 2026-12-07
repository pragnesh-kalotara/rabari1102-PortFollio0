import { useRef } from 'react'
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
// straight to a scene without sitting through the ones before it. Before the closing shot, a plain
// section of quick answers (not a scene) gives readers and search assistants the facts in brief.
// Right after the opening, three featured cases (not a scene either) put real work one scroll away.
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

export default function Home() {
  const main = useRef(null)
  useSceneScroll(main)
  const active = useActiveScene(main)

  return (
    <main ref={main} id="main" className="cine">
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
        <InShort num="07" />
      </Island>
      <Island>
        <CineFinale />
      </Island>
    </main>
  )
}
