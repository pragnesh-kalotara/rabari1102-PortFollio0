// Turns the single-page app into real pages.
//
// `vite build` produces one index.html with an empty <div id="root">. This script renders every
// URL of the site with React on the server and writes the result to dist/, so that:
//   - each page arrives as readable HTML, with its own title, description, canonical URL,
//     social-share tags and structured data (search engines and WhatsApp / LinkedIn previews
//     do not have to run JavaScript to see them),
//   - the main text is on screen before any script has loaded,
//   - a URL that does not exist gets dist/404.html, which hosts serve with a real 404 status.
//
// Runs as the last step of `npm run build`. The list of URLs comes from src/seo/routes.js.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssr = resolve(root, 'dist-ssr')

const { render, preloadRoute, allPaths, headHtml, metaFor } = await import(pathToFileURL(resolve(ssr, 'entry-server.js')).href)
const template = await readFile(resolve(dist, 'index.html'), 'utf8')

if (!template.includes('<!--seo-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html lost its <!--seo--> markers or its empty #root; prerender cannot fill it in.')
}

// The body font is needed for the very first paint, so ask for it early.
const assets = await readdir(resolve(dist, 'assets'))
const bodyFont = assets.find((f) => /^geist-latin-wght-normal-.+\.woff2$/.test(f))
// Every page title (and the home page's wordmark) is set in Anton by the cinematic theme
// (--f-head in src/styles/cine-pages.css), so that is the headline font to fetch early. The
// Instrument Serif files are still declared in fonts.css but no page renders them any more.
const headFont = assets.find((f) => /^anton-latin-400-normal-.+\.woff2$/.test(f))
// Both the body font and the headline font are needed for the very first paint.
const preload = [bodyFont, headFont]
  .filter(Boolean)
  .map((f) => `\n    <link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('')

// Pages that live in their own chunk (see `split` in src/App.jsx). The browser fetches that
// chunk before attaching to the page, so it is announced in <head> to save a round trip.
const manifest = JSON.parse(await readFile(resolve(dist, '.vite/manifest.json'), 'utf8'))
const pageSource = [
  [/^\/(services|solutions|hire)\/[^/]+$/, 'src/pages/LandingPage.jsx'],
  [/^\/solutions$/, 'src/pages/SolutionsPage.jsx'],
  [/^\/pricing$/, 'src/pages/PricingPage.jsx'],
  [/^\/faq$/, 'src/pages/FaqPage.jsx'],
  [/^\/privacy$/, 'src/pages/PrivacyPage.jsx'],
  [/^\/blog(\/[^/]+)?$/, 'src/pages/BlogPages.jsx'],
]
function chunkPreloads(url) {
  const src = pageSource.find(([re]) => re.test(url))?.[1]
  if (!src) return ''
  if (!manifest[src]) throw new Error(`${src} is not in the Vite manifest; update pageSource in prerender.mjs`)
  const files = new Set()
  const walk = (key) => {
    const entry = manifest[key]
    if (!entry || entry.isEntry || files.has(entry.file)) return
    files.add(entry.file)
    for (const i of entry.imports || []) walk(i)
  }
  walk(src)
  // Same crossorigin mode as Vite's own preloads, and nothing the template already preloads,
  // otherwise the browser would download a file twice.
  return [...files]
    .filter((f) => !template.includes(`/${f}"`))
    .map((f) => `\n    <link rel="modulepreload" crossorigin href="/${f}" />`)
    .join('')
}

function page(url) {
  const head = headHtml(metaFor(url)) + preload + chunkPreloads(url)
  // Function replacers, so "$" in the rendered HTML is never read as a replacement pattern.
  return template.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => head).replace('<div id="root"></div>', () => `<div id="root">${render(url)}</div>`)
}

const paths = allPaths()
for (const path of paths) {
  const file = path === '/' ? resolve(dist, 'index.html') : resolve(dist, path.slice(1), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await preloadRoute(path) // pages in their own chunk must be loaded before renderToString
  await writeFile(file, page(path))
}

// Any URL that matches no route renders the "not found" page (noindex, no canonical).
await writeFile(resolve(dist, '404.html'), page('/404'))

await rm(ssr, { recursive: true, force: true })
await rm(resolve(dist, '.vite'), { recursive: true, force: true })
console.log(`prerendered ${paths.length} pages + 404.html`)
