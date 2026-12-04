// Conversion events, sent to whichever analytics tool is installed, and to nothing otherwise.
//
// No analytics script ships with the site today. If one is added later (Vercel Web Analytics,
// Google Analytics 4 or Google Tag Manager; see docs/seo/CONVERSION-TRACKING-REPORT.md, and update
// the privacy page first), these events start arriving without any change to the components. Never put personal data (names, emails, phone numbers, message
// text) in `params`: only categories such as the project type or the page path.
export function track(name, params = {}) {
  if (typeof window === 'undefined') return
  try {
    const data = { page_path: window.location.pathname, ...params }
    if (typeof window.gtag === 'function') window.gtag('event', name, data)
    if (typeof window.va === 'function') window.va('event', { name, data })
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...data })
  } catch {
    // Analytics must never break the page.
  }
}

// Clicks on contact links anywhere on the site, recorded once from one listener.
export function trackContactClicks() {
  const onClick = (e) => {
    const a = e.target.closest?.('a[href]')
    if (!a) return
    const href = a.getAttribute('href')
    if (href.startsWith('tel:')) track('phone_click')
    else if (href.startsWith('mailto:')) track('email_click')
    else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track('whatsapp_click')
    else if (/^https?:\/\//.test(href) && !href.startsWith(window.location.origin)) track('outbound_click', { link_domain: new URL(href).hostname })
  }
  document.addEventListener('click', onClick, { capture: true })
  return () => document.removeEventListener('click', onClick, { capture: true })
}
