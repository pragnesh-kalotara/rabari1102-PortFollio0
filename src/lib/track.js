// Conversion events, sent to whichever analytics tool is installed, and to nothing otherwise.
//
// No analytics tool ships with the site. One may be added only after the owner approves it and the
// privacy page describes it; docs/seo/CONVERSION-TRACKING-REPORT.md says how. These events then
// start arriving without any change to the components.
//
// What an event may carry is decided here, not by the code that sends it: a name from the lists
// below and the addresses of this site's own pages. Names, contact details, form answers, campaign
// tags, query strings, referrers and the addresses of outgoing links have no way through. Tested in
// tests/unit/track.test.mjs.
import { projects } from '../data/projects.js'
import { profile } from '../data/site.js'
import { landingLinks, landingPath } from '../data/landing-links.js'

const VIEWS = ['service_view', 'case_study_view']
// Someone shows interest. A draft that was opened is not a message that was sent: whether the
// visitor pressed Send in WhatsApp or in their email app cannot be known here.
const INTENT = [
  'consultation_click',
  'contact_started',
  'whatsapp_draft_opened',
  'brief_copied',
  'whatsapp_click',
  'email_click',
  'phone_click',
  'resume_click',
  'demo_link_click',
  'outbound_click',
]
// An enquiry that did arrive: only the email form service can confirm that (EMAIL_FORM in
// lib/brief.js). Whether it was a good one is something only the owner can note down.
const RECEIVED = ['contact_success']
const NAMES = new Set([...VIEWS, ...INTENT, ...RECEIVED])

// The addresses of this site's own pages, from the small lists every page has anyway. seo/routes.js
// has them too, but it brings the full text of every page with it; a test compares the two.
const MAIN = ['/', '/work', '/services', '/solutions', '/faq', '/about', '/contact', '/privacy']
export const PAGES = new Set([...MAIN, ...projects.map((p) => `/work/${p.id}`), ...landingLinks.map(landingPath)])
const page = (path) => (PAGES.has(path) ? path : undefined)

// The page this visit started on, kept for the browser tab only.
const KEY = 'pk-landing'
function landingPage() {
  const saved = sessionStorage.getItem(KEY)
  if (saved) return page(saved)
  const first = page(window.location.pathname)
  if (first) sessionStorage.setItem(KEY, first)
  return first
}

export function track(name, { from } = {}) {
  if (typeof window === 'undefined' || !NAMES.has(name)) return
  // With no analytics tool on the page there is nowhere to send events, so nothing is stored.
  if (typeof window.gtag !== 'function' && typeof window.va !== 'function' && !Array.isArray(window.dataLayer)) return
  try {
    const data = { page_path: page(window.location.pathname), landing_page: landingPage(), from: page(from) }
    for (const k of Object.keys(data)) if (data[k] === undefined) delete data[k]
    if (typeof window.gtag === 'function') window.gtag('event', name, data)
    if (typeof window.va === 'function') window.va('event', { name, data })
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...data })
  } catch {
    // Analytics must never break the page.
  }
}

// Page-level events, called on every route change.
export function trackPage(pathname) {
  if (/^\/(services|solutions|hire)\/[^/]+$/.test(pathname)) track('service_view')
  if (/^\/work\/[^/]+$/.test(pathname)) track('case_study_view')
}

const bare = (url) => url.replace(/\/$/, '')
const demoUrls = new Set(projects.filter((p) => p.liveUrl).map((p) => bare(p.liveUrl)))

// Clicks on contact, demo and CV links anywhere on the site, recorded once from one listener.
export function trackContactClicks() {
  const onClick = (e) => {
    const a = e.target.closest?.('a[href]')
    if (!a) return
    const href = a.getAttribute('href')
    if (href.startsWith('tel:')) track('phone_click')
    else if (href.startsWith('mailto:')) track('email_click')
    else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track('whatsapp_click')
    else if (href === profile.resume) track('resume_click')
    else if (demoUrls.has(bare(href))) track('demo_link_click')
    else if (/^\/contact(#|$)/.test(href)) track('consultation_click')
    else if (/^https?:\/\//.test(href) && !href.startsWith(window.location.origin)) track('outbound_click')
  }
  document.addEventListener('click', onClick, { capture: true })
  return () => document.removeEventListener('click', onClick, { capture: true })
}

// Optional, and only on Vercel's own hosting: Vercel Web Analytics (cookieless). Loaded only when
// VITE_VERCEL_ANALYTICS=1 at build time; otherwise nothing is loaded.
export const ANALYTICS = import.meta.env?.VITE_VERCEL_ANALYTICS === '1'

export function loadAnalytics() {
  if (typeof window === 'undefined' || !ANALYTICS) return
  window.va = window.va || ((...args) => (window.vaq = window.vaq || []).push(args))
  const s = document.createElement('script')
  s.defer = true
  s.src = '/_vercel/insights/script.js'
  document.head.appendChild(s)
}
