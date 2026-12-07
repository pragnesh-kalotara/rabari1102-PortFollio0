// Conversion events, sent to whichever analytics tool is installed, and to nothing otherwise.
//
// No analytics script ships with the site by default. Set VITE_VERCEL_ANALYTICS=1 in Vercel (and
// enable Web Analytics for the project there) to load Vercel's cookieless analytics, or add GA4 /
// Google Tag Manager yourself (update the privacy page first; see
// docs/seo/CONVERSION-TRACKING-REPORT.md). Either way, these events start arriving without any
// change to the components.
//
// Privacy rules, enforced here and in tests/unit/track.test.mjs:
//   - never send names, emails, phone numbers or message text: only categories and page paths
//   - the referrer is reduced to a source label (google, bing, chatgpt…), never the full URL
//   - nothing is stored beyond this browser tab (sessionStorage), and no cookies are set
import { projects } from '../data/projects.js'
import { profile } from '../data/site.js'

// Referrer hosts → source labels. Only identifiable sources are named; anything without a
// referrer is "direct" and is never assumed to be AI traffic.
const SOURCES = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/, 'chatgpt'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
  [/(^|\.)claude\.ai$/, 'claude'],
  [/(^|\.)gemini\.google\.com$/, 'gemini'],
  [/(^|\.)copilot\.microsoft\.com$/, 'copilot'],
  [/(^|\.)google\.[a-z.]+$/, 'google'],
  [/(^|\.)bing\.com$/, 'bing'],
  [/(^|\.)duckduckgo\.com$/, 'duckduckgo'],
  [/(^|\.)yahoo\.com$/, 'yahoo'],
  [/(^|\.)linkedin\.com$|(^|\.)lnkd\.in$/, 'linkedin'],
  [/(^|\.)github\.com$/, 'github'],
  [/(^|\.)whatsapp\.com$|(^|\.)wa\.me$/, 'whatsapp'],
]

export function sourceOf(referrer, ownHost = '') {
  if (!referrer) return 'direct'
  let host
  try {
    host = new URL(referrer).hostname.toLowerCase()
  } catch {
    return 'other'
  }
  if (ownHost && host.replace(/^www\./, '') === ownHost.replace(/^www\./, '')) return 'internal'
  for (const [re, label] of SOURCES) if (re.test(host)) return label
  return 'other'
}

// utm_* values are campaign labels the owner chose; anything that looks like personal data is dropped.
const cleanUtm = (v) => (v && /^[\w.-]{1,60}$/.test(v) && !/@/.test(v) ? v : undefined)

const KEY = 'pk-attribution'
// Where this visit started: the first page, the source and any campaign tags. Stored for the
// tab only, so every event in the visit can be tied to the page that brought the visitor in.
export function attribution() {
  if (typeof window === 'undefined') return {}
  try {
    const saved = sessionStorage.getItem(KEY)
    if (saved) return JSON.parse(saved)
    const q = new URLSearchParams(window.location.search)
    const first = {
      landing_page: window.location.pathname,
      source: sourceOf(document.referrer, window.location.hostname),
      utm_source: cleanUtm(q.get('utm_source')),
      utm_medium: cleanUtm(q.get('utm_medium')),
      utm_campaign: cleanUtm(q.get('utm_campaign')),
    }
    sessionStorage.setItem(KEY, JSON.stringify(first))
    return first
  } catch {
    return {}
  }
}

export function track(name, params = {}) {
  if (typeof window === 'undefined') return
  // With no analytics tool on the page there is nowhere to send events, so nothing is stored.
  if (typeof window.gtag !== 'function' && typeof window.va !== 'function' && !Array.isArray(window.dataLayer)) return
  try {
    const data = { page_path: window.location.pathname, ...attribution(), ...params }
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
  const m = pathname.match(/^\/(services|solutions|hire)\/([^/]+)$/)
  if (m) track('service_view', { service: `${m[1]}/${m[2]}` })
  const w = pathname.match(/^\/work\/([^/]+)$/)
  if (w) track('case_study_view', { project: w[1] })
  if (pathname === '/pricing') track('pricing_view')
}

const demoUrls = new Map(projects.filter((p) => p.liveUrl).map((p) => [p.liveUrl.replace(/\/$/, ''), p.id]))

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
    else if (demoUrls.has(href.replace(/\/$/, ''))) track('demo_link_click', { project: demoUrls.get(href.replace(/\/$/, '')) })
    else if (/^\/contact(#|$)/.test(href)) track('consultation_click', { from: window.location.pathname })
    else if (/^https?:\/\//.test(href) && !href.startsWith(window.location.origin)) track('outbound_click', { link_domain: new URL(href).hostname })
  }
  document.addEventListener('click', onClick, { capture: true })
  return () => document.removeEventListener('click', onClick, { capture: true })
}

// Optional: Vercel Web Analytics (cookieless). Loaded only when VITE_VERCEL_ANALYTICS=1 at build
// time and Web Analytics is enabled for the project in Vercel; otherwise nothing is loaded.
export const ANALYTICS = import.meta.env?.VITE_VERCEL_ANALYTICS === '1'

export function loadAnalytics() {
  if (typeof window === 'undefined' || !ANALYTICS) return
  window.va = window.va || ((...args) => (window.vaq = window.vaq || []).push(args))
  const s = document.createElement('script')
  s.defer = true
  s.src = '/_vercel/insights/script.js'
  document.head.appendChild(s)
}
