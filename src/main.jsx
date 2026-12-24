import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App, { preloadRoute } from './App'
import Crash from './components/Crash'
import './index.css'

// Tells the safety net in index.html that the app is alive.
window.__app = true

// A new address concerns every link on the page. As a transition it waits until the sections that have
// not started yet are ready, instead of making React draw them again from nothing.
const router = { v7_startTransition: true }

const container = document.getElementById('root')
const app = (
  <Crash>
    <BrowserRouter future={router}>
      <App />
    </BrowserRouter>
  </Crash>
)

// Production pages arrive as real HTML (see scripts/prerender.mjs), so React attaches to what is
// already on screen. In `npm run dev` the root is empty and React renders from scratch.
// The current page's code (if it lives in its own file) is fetched first, so React attaches to
// the prerendered HTML instead of replacing it.
preloadRoute(window.location.pathname).then(
  () => {
    if (container.hasChildNodes()) hydrateRoot(container, app)
    else createRoot(container).render(app)
  },
  // That file did not arrive. The prerendered page is complete and its links are real links, so it
  // is left as plain HTML, with nothing waiting to be animated in.
  () => document.documentElement.classList.remove('js'),
)
