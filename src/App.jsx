import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Seo from './components/Seo'
import Island from './components/ui/Island'
import WhatsAppFab from './components/WhatsAppFab'
import Curtain, { COVER_MS, REVEAL_MS } from './components/fx/Curtain'
import Cursor from './components/fx/Cursor'
import MotionOffer from './components/fx/MotionOffer'
import ScrollProgress from './components/fx/ScrollProgress'
import { useSpotlight } from './components/fx/spotlight'
import Home from './pages/Home'
import WorkPage from './pages/WorkPage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'
import { loadAnalytics, trackContactClicks, trackPage } from './lib/track'
import { loadable } from './lib/loadable'
import { isStill } from './lib/motion'
import { findLink } from './data/landing-links'
import { getProject } from './data/projects'

// Pages added for search are split into their own files, so the home page and the case studies
// do not download them. Each one is loaded before render (see preloadRoute).
const LandingPage = loadable(() => import('./pages/LandingPage'))
const SolutionsPage = loadable(() => import('./pages/SolutionsPage'))
const TechnologiesPage = loadable(() => import('./pages/TechnologiesPage'))
const FaqPage = loadable(() => import('./pages/FaqPage'))
const PrivacyPage = loadable(() => import('./pages/PrivacyPage'))
const BlogIndex = loadable(() => import('./pages/BlogPages').then((m) => ({ default: m.BlogIndex })))
const BlogPost = loadable(() => import('./pages/BlogPages').then((m) => ({ default: m.BlogPost })))

const split = [
  [/^\/(services|solutions|hire)\/[^/]+$/, LandingPage],
  [/^\/solutions$/, SolutionsPage],
  [/^\/technologies$/, TechnologiesPage],
  [/^\/faq$/, FaqPage],
  [/^\/privacy$/, PrivacyPage],
  [/^\/blog$/, BlogIndex],
  [/^\/blog\/[^/]+$/, BlogPost],
]

// Loads the code a URL needs. Called by the build before rendering a page and by the browser
// before attaching to it.
export function preloadRoute(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const hit = split.find(([re]) => re.test(path))
  return hit ? hit[1].load() : Promise.resolve()
}

// Sections that used to live on the one-page home and now have a page of their own.
// Old links such as www.thepragnesh.in/#faq keep working.
const MOVED = {
  '#estimate': '/services',
  '#pricing': '/services',
  '#why': '/services',
  '#faq': '/services#faq',
  '#experience': '/about#experience',
}

// Scroll to the #hash after navigation (e.g. "/services#faq"), otherwise to the top.
function ScrollManager({ location }) {
  // `key` changes on every navigation, so clicking the same link twice scrolls again.
  const { pathname, hash, key } = location
  // useNavigate() returns a new function whenever the URL changes. `location` here is the page
  // on screen, which lags the URL while the shutter closes, so depending on `navigate` would
  // re-run this effect on the click itself and throw the old page to the top before it is
  // covered. Keep it in a ref so the effect runs only when the shown page changes.
  const navigate = useNavigate()
  const navigateRef = useRef(navigate)
  navigateRef.current = navigate
  const first = useRef(true)

  useEffect(() => {
    if (pathname === '/' && MOVED[hash]) {
      navigateRef.current(MOVED[hash], { replace: true })
      return
    }
    const wasFirst = first.current
    first.current = false
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Wait two frames so the target page has rendered and laid out.
      requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: wasFirst ? 'instant' : 'smooth' })))
    } else if (!wasFirst) {
      // On the very first load the browser's own scroll position (e.g. after a refresh) is kept.
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, key])
  return null
}

// Downloaded the first time it is opened, so it costs nothing on a normal visit. If its file does not
// arrive, the services page stands in for it: it links to every page there is.
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').catch(() => {
    window.location.assign('/services')
    return { default: () => null }
  }),
)

const NAMES = {
  '/': 'Home',
  '/work': 'Work',
  '/services': 'Services',
  '/technologies': 'Technologies',
  '/solutions': 'Solutions',
  '/faq': 'FAQ',
  '/about': 'About',
  '/contact': 'Contact',
  '/privacy': 'Privacy',
  '/blog': 'Blog',
}
// The word shown on the page-change shutter.
const nameOf = (pathname) =>
  NAMES[pathname] || findLink(pathname)?.crumb || getProject(pathname.replace('/work/', ''))?.title || (pathname.startsWith('/blog/') ? 'Blog' : 'Not found')
// The slate on the shutter: the main pages are numbered scenes, a project is a case study,
// and every other real page is a feature.
const ORDER = ['/', '/work', '/services', '/technologies', '/about', '/contact']
const sceneOf = (pathname) => {
  const n = ORDER.indexOf(pathname)
  if (n >= 0) return `Scene ${String(n + 1).padStart(2, '0')} / ${String(ORDER.length).padStart(2, '0')}`
  if (getProject(pathname.replace('/work/', ''))) return 'Case study'
  return nameOf(pathname) === 'Not found' ? 'Lost reel' : 'Feature'
}

// framer-motion follows the device, unless the visitor chose to play the animations (lib/motion.js).
const PLAY = typeof document !== 'undefined' && document.documentElement.classList.contains('motion') ? 'never' : 'user'

// How long the shutter may stay closed for a page's file before the page is loaded the ordinary way.
const LOAD_LIMIT_MS = 8000

// The pages and the footer, written down once. The sections of a page start one after another (see
// ui/Island.jsx), and React throws away the HTML of a section that is asked to change before it has
// started. These elements never change, so opening the search or moving the shutter does not ask.
const PAGES = (
  <>
    <Route path="/" element={<Home />} />
    <Route path="/work" element={<WorkPage />} />
    <Route path="/work/:id" element={<ProjectPage />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/pricing" element={<Navigate to="/services" replace />} />
    <Route path="/technologies" element={<TechnologiesPage />} />
    <Route path="/faq" element={<FaqPage />} />
    <Route path="/privacy" element={<PrivacyPage />} />
    <Route path="/solutions" element={<SolutionsPage />} />
    <Route path="/services/:slug" element={<LandingPage />} />
    <Route path="/solutions/:slug" element={<LandingPage />} />
    <Route path="/hire/:slug" element={<LandingPage />} />
    <Route path="/blog" element={<BlogIndex />} />
    <Route path="/blog/:slug" element={<BlogPost />} />
    <Route path="*" element={<NotFound />} />
  </>
)
const FOOTER = (
  <Island>
    <Footer />
  </Island>
)

export default function App() {
  const location = useLocation()

  // Page changes go through a shutter (fx/Curtain): close over the old page, swap, open on the new one.
  // `shown` is the page currently rendered. It lags `location` until the shutter has closed AND the
  // new page's own file (see `split` above) has arrived, so the shutter never opens on an empty page.
  // Visitors for whom the site holds still (lib/motion.js), and same-page #anchor jumps, get no shutter.
  const [shown, setShown] = useState(location)
  const [phase, setPhase] = useState(null) // null | 'cover' | 'reveal'
  const closedAt = useRef(0) // while the shutter is closing: the moment it will be fully closed
  useEffect(() => {
    // `shown` here can be one render behind (a quick Back right after a click), so a same-path
    // location is always applied rather than compared by key: otherwise the old page could stay up.
    const samePage = location.pathname === shown.pathname
    if (samePage) {
      setShown(location)
      // Back to the page on screen while the shutter is still closing over it: carry on below, so
      // the shutter finishes closing and opens again instead of staying shut.
      if (!closedAt.current) return
    }
    const still = isStill()
    if (!still && !samePage) {
      setPhase('cover')
      closedAt.current = performance.now() + COVER_MS
    }

    let latest = true // false once another navigation has taken over
    const swap = () => {
      if (!latest) return
      clearTimeout(limit)
      closedAt.current = 0
      // A page that fell back to its plain form because the script was late (see index.html) stays
      // that way while it is read. The next page has everything again.
      if (!samePage) document.documentElement.classList.add('js')
      setShown(location)
      if (!still) setPhase('reveal')
    }
    // The file failed, or is taking too long: load the page the ordinary way. The address bar
    // already points at it, and the server sends it as complete HTML.
    const giveUp = () => {
      if (latest) window.location.reload()
    }
    const limit = setTimeout(giveUp, LOAD_LIMIT_MS)
    let shut
    const closed = new Promise((resolve) => {
      shut = setTimeout(resolve, still ? 0 : closedAt.current - performance.now())
    })
    Promise.all([closed, preloadRoute(location.pathname)]).then(swap, giveUp)
    return () => {
      latest = false
      clearTimeout(shut)
      clearTimeout(limit)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])
  useEffect(() => {
    if (phase !== 'reveal') return
    const done = setTimeout(() => setPhase(null), REVEAL_MS)
    return () => clearTimeout(done)
  }, [phase])

  // Ctrl / ⌘ + K, or the search button in the header, opens the command palette.
  const [palette, setPalette] = useState(false)
  const [paletteLoaded, setPaletteLoaded] = useState(false)
  // Its first use has to wait for the download. What is typed in the meantime is kept here and handed
  // over; null once the palette takes the keys itself.
  const typed = useRef('')
  useEffect(() => {
    if (palette) setPaletteLoaded(true)
    else if (typed.current) typed.current = ''
    if (!palette) return
    const onKey = (e) => {
      if (typed.current === null || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'Escape') setPalette(false)
      else if (e.key === 'Backspace') typed.current = typed.current.slice(0, -1)
      else if (e.key.length === 1) typed.current += e.key
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [palette])
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((o) => !o)
      }
    }
    const onOpen = () => setPalette(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-palette', onOpen)
    }
  }, [])

  useSpotlight()
  useEffect(() => {
    loadAnalytics()
    return trackContactClicks()
  }, [])
  useEffect(() => trackPage(location.pathname), [location.pathname])

  // The home page is a film that ends on its own closing shot, so it has no site footer.
  const isHome = shown.pathname === '/'

  const page = useMemo(
    () => (
      <Suspense fallback={null}>
        <Routes location={shown}>{PAGES}</Routes>
      </Suspense>
    ),
    [shown],
  )

  return (
    <MotionConfig reducedMotion={PLAY}>
      <Seo />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Cursor />
      <ScrollManager location={shown} />
      <Nav />
      <MotionOffer />
      <div className="route">{page}</div>
      {phase && <Curtain key={phase} phase={phase} label={nameOf(location.pathname)} scene={sceneOf(location.pathname)} />}
      {!isHome && FOOTER}
      <WhatsAppFab />
      {paletteLoaded && (
        <Suspense fallback={null}>
          <CommandPalette open={palette} onClose={() => setPalette(false)} typed={typed} />
        </Suspense>
      )}
      {/* The home page draws its own scenes; every other page stands in the same dark room. */}
      {!isHome && (
        <div className="cine-ambient" aria-hidden="true">
          <i />
        </div>
      )}
      <div className="grain" aria-hidden="true" />
    </MotionConfig>
  )
}
