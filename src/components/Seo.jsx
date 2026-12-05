import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// Keeps <head> in step with the URL during in-app navigation. On a fresh page load the right
// tags are already in the HTML (the build writes them, see scripts/prerender.mjs), so nothing
// is done then, and the route table with all its page data is only downloaded after the
// visitor's first click on an internal link.
function meta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function apply({ OG_IMAGE, canonical, jsonLd, metaFor }, pathname) {
  const m = metaFor(pathname)
  const url = canonical(m)
  document.title = m.title
  meta('name', 'description', m.description)
  meta('name', 'robots', m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1')

  let link = document.head.querySelector('link[rel="canonical"]')
  if (m.noindex) link?.remove()
  else {
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', url)
  }

  meta('property', 'og:title', m.title)
  meta('property', 'og:description', m.description)
  meta('property', 'og:url', url)
  meta('property', 'og:image', OG_IMAGE)
  meta('name', 'twitter:title', m.title)
  meta('name', 'twitter:description', m.description)

  const ld = document.head.querySelector('script[type="application/ld+json"]')
  if (ld) ld.textContent = JSON.stringify(jsonLd(m))
}

export default function Seo() {
  const { pathname } = useLocation()
  // In production the first page's head is already right. `npm run dev` serves an empty shell,
  // so there the head is filled in on the first render too.
  const first = useRef(import.meta.env.PROD)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    let live = true
    import('../seo/routes').then((routes) => live && apply(routes, pathname))
    return () => {
      live = false
    }
  }, [pathname])

  return null
}
