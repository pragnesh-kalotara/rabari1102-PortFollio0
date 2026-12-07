// Fetches every URL in the built sitemap from a running server and checks that it answers 200
// directly (no redirect) and that the page's canonical tag is exactly its sitemap <loc>.
//
//   npm run preview                                   (in another terminal)
//   node scripts/check-sitemap.mjs                    checks http://127.0.0.1:4173
//   node scripts/check-sitemap.mjs https://www.thepragnesh.in   checks production after a deploy
//
// The sitemap's own host (SITE) is swapped for the base URL given, so a local build can be
// checked before it goes live.
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE } from '../src/seo/routes.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const base = (process.argv[2] || 'http://127.0.0.1:4173').replace(/\/$/, '')
const sitemap = readFileSync(resolve(root, 'dist', 'sitemap.xml'), 'utf8')
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

const problems = []
let i = 0
async function check(loc) {
  if (!loc.startsWith(SITE)) return problems.push(`${loc}: not on ${SITE}`)
  const url = base + loc.slice(SITE.length)
  const res = await fetch(url, { redirect: 'manual' })
  if (res.status !== 200) return problems.push(`${loc}: HTTP ${res.status}${res.headers.get('location') ? ` → ${res.headers.get('location')}` : ''}`)
  const html = await res.text()
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  if (canon !== loc) problems.push(`${loc}: canonical is ${canon}`)
}
// a few at a time, to be gentle with a live server
const queue = [...locs]
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    await check(queue.shift())
    i++
  }
}))

if (problems.length) {
  for (const p of problems) console.error(`  error ${p}`)
  console.error(`Sitemap check failed: ${problems.length} of ${locs.length} URLs.`)
  process.exit(1)
}
console.log(`Sitemap check passed: ${i} URLs answer 200 at ${base} and match their canonical.`)
