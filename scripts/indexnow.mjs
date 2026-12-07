// Tells IndexNow-enabled search engines (Bing, Yandex, Seznam, Naver and others) which URLs
// changed, after a deploy is live. Google does not use IndexNow; it reads the sitemap.
//
//   npm run indexnow            dry run: lists the URLs that changed since the last submission
//   npm run indexnow -- --send  checks production, submits them and records what was sent
//
// "Changed" means the URL is new, its sitemap <lastmod> moved (src/seo/routes.js) or it was
// removed. Only meaningful content updates are submitted, never the whole site on every build.
//
// Safety rules (see docs/seo/POST-DEPLOYMENT-CHECKLIST.md):
//   - production only: URLs are built from SITE_URL (src/data/site.js), never a preview host
//   - only what is really deployed: each URL is submitted only if production's sitemap already
//     shows the same <lastmod> as this checkout (removed URLs only once they answer 404 / 410)
//   - no repeats: the state file stops the same change being sent twice, and nothing is sent
//     within 5 minutes of the previous submission (IndexNow FAQ)
//   - every run that sends is appended to scripts/indexnow-log.jsonl
//
// The key is public by design: it must be served at <SITE>/<key>.txt.
import { appendFileSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, abs, allPaths, metaFor } from '../src/seo/routes.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const stateFile = resolve(root, 'scripts/indexnow-state.json')
const logFile = resolve(root, 'scripts/indexnow-log.jsonl')
const send = process.argv.includes('--send')
const MIN_GAP_MS = 5 * 60 * 1000

const log = (entry) => appendFileSync(logFile, JSON.stringify({ at: new Date().toISOString(), ...entry }) + '\n')

const keyFile = readdirSync(resolve(root, 'public')).find((f) => /^[a-f0-9]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('No IndexNow key file (32 hex characters + .txt) in public/')
const key = readFileSync(resolve(root, 'public', keyFile), 'utf8').trim()
if (`${key}.txt` !== keyFile) throw new Error('The IndexNow key file must contain its own name (without .txt)')
if (!/^https:\/\/[^/]+$/.test(SITE) || /vercel\.app|localhost|127\.0\.0\.1/.test(SITE)) throw new Error(`SITE_URL ${SITE} is not a production origin`)

const saved = existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, 'utf8')) : {}
// Older state files were a plain { url: lastmod } map.
const previous = saved.urls || (saved.lastSentAt === undefined ? saved : {})
const current = Object.fromEntries(allPaths().map((p) => [abs(p), metaFor(p).updated]))
const changed = Object.keys(current).filter((u) => previous[u] !== current[u])
// URLs that disappeared are submitted too, so engines re-crawl them and see the 404.
const removed = Object.keys(previous).filter((u) => !(u in current))

if (!changed.length && !removed.length) {
  console.log('IndexNow: nothing changed since the last submission.')
  process.exit(0)
}
console.log(`IndexNow: ${changed.length} changed and ${removed.length} removed URL(s) since the last submission:`)
for (const u of changed) console.log(`  changed  ${u}  (lastmod ${current[u]})`)
for (const u of removed) console.log(`  removed  ${u}`)
if (!send) {
  console.log('Dry run. After the production deploy is live, run: npm run indexnow -- --send')
  process.exit(0)
}

if (saved.lastSentAt && Date.now() - Date.parse(saved.lastSentAt) < MIN_GAP_MS) {
  console.error('IndexNow: the last submission was less than 5 minutes ago. Try again later.')
  process.exit(1)
}

// The key file must be live, or the submission is rejected.
const live = await fetch(`${SITE}/${keyFile}`).then(
  (r) => (r.ok ? r.text() : ''),
  () => '',
)
if (live.trim() !== key) throw new Error(`${SITE}/${keyFile} is not live yet (deploy first).`)

// Only URLs that production already serves in their new state.
const liveSitemap = await fetch(`${SITE}/sitemap.xml`).then((r) => (r.ok ? r.text() : ''))
const liveLastmod = Object.fromEntries([...liveSitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]))
const ready = changed.filter((u) => liveLastmod[u] === current[u])
const notYet = changed.filter((u) => liveLastmod[u] !== current[u])
const gone = []
for (const u of removed) {
  const status = await fetch(u, { redirect: 'manual' }).then(
    (r) => r.status,
    () => 0,
  )
  if (status === 404 || status === 410 || (status >= 300 && status < 400)) gone.push(u)
  else notYet.push(u)
}
if (notYet.length) console.log(`IndexNow: ${notYet.length} URL(s) are not live in that state yet and are held back:\n  ${notYet.join('\n  ')}`)
const urlList = [...ready, ...gone]
if (!urlList.length) {
  console.log('IndexNow: nothing to send yet. Deploy first, then run this again.')
  process.exit(0)
}

const body = JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${keyFile}`, urlList: urlList.slice(0, 10000) })
let res
for (let attempt = 1; attempt <= 4; attempt++) {
  res = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body }).catch(
    (e) => ({ ok: false, status: 0, statusText: e.message }),
  )
  // 200 = received, 202 = received, key validation pending. 429 / 5xx / network errors are retried.
  if (res.status === 200 || res.status === 202) break
  if (![0, 429, 500, 502, 503, 504].includes(res.status)) break
  await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt))
}

if (res.status === 200 || res.status === 202) {
  const urls = { ...previous }
  for (const u of ready) urls[u] = current[u]
  for (const u of gone) delete urls[u]
  writeFileSync(stateFile, JSON.stringify({ lastSentAt: new Date().toISOString(), urls }, null, 2) + '\n')
  log({ status: res.status, sent: urlList, heldBack: notYet })
  console.log(`IndexNow: accepted (HTTP ${res.status}) for ${urlList.length} URL(s). State saved to scripts/indexnow-state.json; commit it.`)
} else {
  // 400 bad request, 403 key not valid, 422 URLs not on this host, 429 too many requests.
  log({ status: res.status, error: res.statusText || '', attempted: urlList })
  console.error(`IndexNow: failed (HTTP ${res.status} ${res.statusText || ''}). Nothing recorded as sent; safe to retry later.`)
  process.exit(1)
}
