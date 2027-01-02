// One source of truth for every URL on the site: its title, description, breadcrumb trail,
// last-modified date and structured data. The browser uses it (components/Seo.jsx), the build
// uses it to write each page's <head> into real HTML (scripts/prerender.mjs), and the sitemap,
// RSS feed and llms.txt are generated from it (scripts/gen-sitemap.mjs).
// Plain JavaScript on purpose, so Node scripts can import it directly.
import { getProject, isSolo, liveLink, portfolioStats, projectTopic, projects } from '../data/projects.js'
import { SITE_URL, emailFor, profile } from '../data/site.js'
import { experience } from '../data/experience.js'
import { HERO_FIGURE_SIZES, figureImage } from '../lib/images.js'
import { sceneFigures } from '../data/cinema.js'
import { services } from '../data/services.js'
import { allFaqs } from '../data/faq.js'
import { homeFaqs } from '../data/home-faqs.js'
import { getLanding, landingPath, landings } from '../data/landing.js'
import { getPost, publishedPosts } from '../data/posts.js'
import { shareImage } from './share.js'

export const SITE = SITE_URL
export const NAME = profile.name
export const PERSON_ID = `${SITE}/#pragnesh`
export const WEBSITE_ID = `${SITE}/#website`

// The date a page's content last changed in a meaningful way (sitemap <lastmod>).
// Bump the date of a page when you change what it says, not on every build.
const SEO_RELEASE = '2026-12-04'
// 7 Dec 2026: service-page evidence, new frontend and Android pages, facts and analytics events.
const PROJECTS_UPDATED = '2026-12-07'
// 23 Dec 2026: the home page's statement, the contact flow, release status and a next step on every
// case study, how the Windows software keeps its data, and what using an existing product means.
// Service pages carry their own date (`updated` in src/data/landing.js).
const CONTENT_UPDATED = '2026-12-23'
// 30 Dec 2026: the home page's statement, answers and links, and the availability line there and on
// /contact.
const HOME_UPDATED = '2026-12-30'
// 30 Dec 2026: the technologies page.
const TECH_UPDATED = '2026-12-30'
// 2 Jan 2027: the privacy page's contact address, and the section on businesses I write to first.
const PRIVACY_UPDATED = '2027-01-02'
const stats = portfolioStats()

const pages = {
  '/': {
    title: `${NAME} | Freelance Full-Stack Developer in Ahmedabad`,
    description: `${NAME} is a freelance full-stack developer in Ahmedabad who builds any software, mobile app or website a business needs, directly with you.`,
    type: 'WebPage',
    crumb: 'Home',
    priority: '1.0',
    changefreq: 'weekly',
    updated: HOME_UPDATED,
  },
  '/work': {
    title: `Portfolio: ${stats.entries} software case studies | ${NAME}`,
    description: `${stats.entries} portfolio entries: ${stats.client} solo client projects, ${stats.team} team contributions and ${stats.personal} of my own: school, hospital, fleet, POS, pharmacy and IoT software.`,
    type: 'CollectionPage',
    crumb: 'Work',
    priority: '0.9',
    changefreq: 'monthly',
    updated: PROJECTS_UPDATED,
  },
  '/services': {
    title: `Software development services | ${NAME}`,
    description:
      'What I build: web apps and SaaS, Android apps, Windows desktop software, websites, APIs and automation, with a fixed written quote after a free call.',
    type: 'CollectionPage',
    crumb: 'Services',
    priority: '0.9',
    changefreq: 'monthly',
    updated: CONTENT_UPDATED,
  },
  '/technologies': {
    title: `Technologies I work with | ${NAME}`,
    description: 'Every technology in my portfolio, from React, NestJS and PostgreSQL to Kotlin and Electron, each one next to the projects it was used in.',
    type: 'CollectionPage',
    crumb: 'Technologies',
    priority: '0.8',
    changefreq: 'monthly',
    updated: TECH_UPDATED,
  },
  '/solutions': {
    title: 'Custom software for schools, hospitals, pharmacies & fleets',
    description:
      'Custom software for the industries I have shipped products for: school management, hospital and clinic software, pharmacy billing and school bus tracking.',
    type: 'CollectionPage',
    crumb: 'Solutions',
    priority: '0.8',
    changefreq: 'monthly',
    updated: SEO_RELEASE,
  },
  '/faq': {
    title: `FAQ: hiring a freelance developer | ${NAME}`,
    description:
      'Straight answers about hiring Pragnesh Kalotara: who he is, what he builds, what it costs, how payment and code ownership work, and what happens after launch.',
    type: 'FAQPage',
    crumb: 'FAQ',
    priority: '0.7',
    changefreq: 'monthly',
    updated: CONTENT_UPDATED,
  },
  '/about': {
    title: `About ${NAME}: software engineer in Ahmedabad`,
    description: `Who I am and how I work: ${profile.yearsExperience} years building production software, team lead since 2025, backend at the core. My experience and how AI fits into my work.`,
    type: 'ProfilePage',
    crumb: 'About',
    priority: '0.8',
    changefreq: 'monthly',
    updated: TECH_UPDATED,
  },
  '/contact': {
    title: `Contact: discuss your project | ${NAME}`,
    description:
      'Tell me what you want to build. Send a short brief, email me or message me on WhatsApp. The first call is free and you get a fixed written quote after it.',
    type: 'ContactPage',
    crumb: 'Contact',
    priority: '0.8',
    changefreq: 'yearly',
    updated: HOME_UPDATED,
  },
  '/privacy': {
    title: `Privacy policy | ${NAME}`,
    description:
      'What this website collects when you contact me (only what you type into the form or send me), where it goes, how long it is kept and how to have it deleted.',
    type: 'WebPage',
    crumb: 'Privacy',
    priority: '0.2',
    changefreq: 'yearly',
    updated: PRIVACY_UPDATED,
  },
}

// The blog index exists only once at least one article is published.
const blogPage = () =>
  publishedPosts().length
    ? {
        title: `Blog: notes on building software | ${NAME}`,
        description: 'Articles on what software costs, how to hire a developer and what I learned building school, hospital, pharmacy and fleet software.',
        type: 'Blog',
        crumb: 'Blog',
        priority: '0.6',
        changefreq: 'weekly',
        updated: publishedPosts()[0].updated || publishedPosts()[0].published,
      }
    : null

const sectionCrumb = { services: { name: 'Services', path: '/services' }, solutions: { name: 'Solutions', path: '/solutions' } }

const normalise = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname)
const withName = (title) => (`${title} | ${NAME}`.length <= 65 ? `${title} | ${NAME}` : title)
const twoLevel = (name, path) => [
  { name: 'Home', path: '/' },
  { name, path },
]

// Everything a page's <head> needs. Unknown URLs get a noindex "not found" entry.
export function metaFor(rawPath) {
  const path = normalise(rawPath.split(/[?#]/)[0] || '/')

  const page = path === '/blog' ? blogPage() : pages[path]
  if (page) {
    return { ...page, path, found: true, crumbs: path === '/' ? [] : twoLevel(page.crumb, path) }
  }

  let m = path.match(/^\/(services|solutions|hire)\/([^/]+)$/)
  const landing = m && getLanding(m[1], m[2])
  if (landing) {
    const parent = sectionCrumb[landing.section]
    return {
      path,
      found: true,
      type: 'WebPage',
      landing,
      title: landing.title,
      description: landing.description,
      priority: '0.8',
      changefreq: 'monthly',
      updated: landing.updated || SEO_RELEASE,
      crumbs: [{ name: 'Home', path: '/' }, ...(parent ? [parent] : []), { name: landing.crumb, path }],
    }
  }

  m = path.match(/^\/work\/([^/]+)$/)
  const project = m && getProject(m[1])
  if (project) {
    return {
      path,
      found: true,
      type: 'WebPage',
      project,
      title: withName(`${project.title}: ${projectTopic(project)} case study`),
      description: project.description,
      priority: '0.7',
      changefreq: 'monthly',
      updated: project.updated || CONTENT_UPDATED,
      crumbs: [
        { name: 'Home', path: '/' },
        { name: 'Work', path: '/work' },
        { name: project.title, path },
      ],
    }
  }

  m = path.match(/^\/blog\/([^/]+)$/)
  const post = m && getPost(m[1])
  if (post) {
    return {
      path,
      found: true,
      type: 'WebPage',
      post,
      title: withName(post.title),
      description: post.description,
      priority: '0.6',
      changefreq: 'monthly',
      updated: post.updated || post.published || SEO_RELEASE,
      crumbs: [
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path },
      ],
    }
  }

  return {
    path,
    found: false,
    noindex: true,
    type: 'WebPage',
    title: `Page not found | ${NAME}`,
    description: 'This page does not exist. Head back home, or see the work.',
    crumbs: [],
  }
}

// Every indexable URL, in sitemap order.
export const allPaths = () => [
  ...Object.keys(pages),
  ...landings.map(landingPath),
  ...projects.map((p) => `/work/${p.id}`),
  ...(publishedPosts().length ? ['/blog', ...publishedPosts().map((p) => `/blog/${p.slug}`)] : []),
]

export const abs = (path) => `${SITE}${path === '/' ? '/' : path}`
export const canonical = (meta) => abs(meta.path)

const currentJob = experience.find((e) => e.current)

const areaServed = [{ '@type': 'City', name: 'Ahmedabad' }, { '@type': 'State', name: 'Gujarat' }, { '@type': 'Country', name: 'India' }, 'Worldwide (remote)']

const questions = (faqs) => faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))

// schema.org JSON-LD for a page. Only facts that appear on the site itself.
export function jsonLd(meta) {
  const person = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: NAME,
    url: `${SITE}/`,
    description: `Freelance full-stack developer and software engineer in Ahmedabad, Gujarat, India. Builds websites, web applications and SaaS, Android apps, Windows desktop software and backends for clients in India and abroad.`,
    jobTitle: profile.jobTitle,
    // The current employer, kept apart from the freelance work (src/data/experience.js).
    ...(currentJob ? { worksFor: { '@type': 'Organization', name: currentJob.company } } : {}),
    workLocation: {
      '@type': 'Place',
      name: 'Ahmedabad, Gujarat, India',
      address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
    },
    email: emailFor(meta.path),
    telephone: profile.phoneHref.replace('tel:', ''),
    address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
    sameAs: [profile.linkedin, profile.github],
    knowsLanguage: ['en', 'hi', 'gu'],
    knowsAbout: [
      'Web application development',
      'Frontend development',
      'SaaS development',
      'Backend and API engineering',
      'Android app development',
      'Jetpack Compose',
      'Desktop software development',
      'Website development',
      'Business automation',
      'Node.js',
      'NestJS',
      'React',
      'Next.js',
      'Kotlin',
      'Electron',
      'PostgreSQL',
      'Three.js',
    ],
    image: { '@type': 'ImageObject', url: abs(profile.portrait), width: 600, height: 600, caption: `${NAME}` },
  }

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE}/`,
    name: NAME,
    alternateName: ['Pragnesh Kalotara, freelance developer', 'thepragnesh.in'],
    description: 'Freelance web, mobile, desktop and backend software from one independent developer in Ahmedabad, Gujarat, India.',
    publisher: { '@id': PERSON_ID },
    inLanguage: 'en',
  }

  const graph = [person, website]
  if (!meta.found) return { '@context': 'https://schema.org', '@graph': graph }

  const url = canonical(meta)
  const page = {
    '@type': meta.type,
    '@id': `${url}#page`,
    url,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': WEBSITE_ID },
    inLanguage: 'en',
    ...(meta.updated ? { dateModified: meta.updated } : {}),
  }
  if (meta.type === 'ProfilePage' || meta.type === 'ContactPage') page.mainEntity = { '@id': PERSON_ID }
  else page.about = { '@id': PERSON_ID }

  if (meta.crumbs.length) {
    const crumbs = {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: meta.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
    }
    page.breadcrumb = { '@id': crumbs['@id'] }
    graph.push(crumbs)
  }
  graph.push(page)

  if (meta.path === '/') {
    graph.push(
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE}/#service`,
        name: NAME,
        url: SITE,
        areaServed,
        currenciesAccepted: 'INR, USD, EUR',
        founder: { '@id': PERSON_ID },
        sameAs: [profile.linkedin, profile.github],
      },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: questions(homeFaqs), isPartOf: { '@id': page['@id'] } },
    )
  }

  if (meta.path === '/faq') {
    page.mainEntity = questions(allFaqs)
    delete page.about
  }

  if (meta.path === '/services') {
    graph.push({
      '@type': 'OfferCatalog',
      '@id': `${url}#offers`,
      name: 'Software development services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.blurb, provider: { '@id': PERSON_ID } },
      })),
    })
  }

  if (meta.landing) {
    const l = meta.landing
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: l.crumb,
      serviceType: l.serviceType,
      description: meta.description,
      url,
      provider: { '@id': PERSON_ID },
      areaServed,
      mainEntityOfPage: { '@id': page['@id'] },
    })
    if (l.faqs?.length) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: questions(l.faqs),
        isPartOf: { '@id': page['@id'] },
      })
    }
  }

  if (meta.project) {
    const p = meta.project
    graph.push({
      '@type': 'CreativeWork',
      '@id': `${url}#project`,
      name: p.title,
      headline: p.tagline,
      description: p.summary,
      url,
      dateCreated: p.year,
      keywords: Object.values(p.stack).flat().join(', '),
      ...(liveLink(p) ? { sameAs: liveLink(p) } : {}),
      // Solo work (client or personal) is credited to me alone; team work names me as a contributor.
      [isSolo(p) ? 'creator' : 'contributor']: { '@id': PERSON_ID },
      mainEntityOfPage: { '@id': page['@id'] },
    })
  }

  if (meta.post) {
    const p = meta.post
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: p.title,
      description: p.description,
      url,
      ...(p.published ? { datePublished: p.published } : {}),
      ...(p.updated || p.published ? { dateModified: p.updated || p.published } : {}),
      author: { '@id': PERSON_ID },
      publisher: { '@id': PERSON_ID },
      image: abs(shareImage(meta.path).path),
      keywords: p.tags.join(', '),
      mainEntityOfPage: { '@id': page['@id'] },
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

// The <meta> tags of a page, as [attribute, name, content]. One list for the build (headHtml, below)
// and for moving between pages in the browser (components/Seo.jsx), so a page's search summary and
// its social card are the same whichever way it was reached.
export function headTags(meta) {
  const image = shareImage(meta.path)
  return [
    ['name', 'description', meta.description],
    ['name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'],
    ['property', 'og:type', meta.project || meta.post ? 'article' : 'website'],
    ['property', 'og:site_name', NAME],
    ['property', 'og:locale', 'en_IN'],
    ['property', 'og:url', canonical(meta)],
    ['property', 'og:title', meta.title],
    ['property', 'og:description', meta.description],
    ['property', 'og:image', abs(image.path)],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', image.alt],
    ...(meta.post?.published ? [['property', 'article:published_time', meta.post.published]] : []),
    ...(meta.post ? [['property', 'article:author', `${SITE}/about`]] : []),
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', meta.title],
    ['name', 'twitter:description', meta.description],
    ['name', 'twitter:image', abs(image.path)],
    ['name', 'twitter:image:alt', image.alt],
  ]
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The opening figure is the one picture the home page needs at first paint: fetched first, at the
// width the screen will draw it (the <img> in components/cine/Figure.jsx uses the same values).
function heroPreload() {
  const img = figureImage(sceneFigures.hero)
  if (!img) return ''
  return `<link rel="preload" as="image" href="${sceneFigures.hero}" imagesrcset="${img.srcSet}" imagesizes="${HERO_FIGURE_SIZES}" fetchpriority="high" />`
}

// Everything in <head> that differs from page to page, as HTML for the build to drop in.
export function headHtml(meta) {
  const lines = [
    `<title>${esc(meta.title)}</title>`,
    meta.noindex ? '' : `<link rel="canonical" href="${canonical(meta)}" />`,
    ...headTags(meta).map(([attr, name, content]) => `<meta ${attr}="${name}" content="${esc(content)}" />`),
    meta.path === '/' ? heroPreload() : '',
    publishedPosts().length ? `<link rel="alternate" type="application/rss+xml" title="${esc(NAME)}: blog" href="${SITE}/feed.xml" />` : '',
    `<script type="application/ld+json">${JSON.stringify(jsonLd(meta)).replace(/</g, '\\u003c')}</script>`,
  ]
  return lines.filter(Boolean).join('\n    ')
}
