// Tells IndexNow-enabled search engines (Bing, Yandex, Seznam, Naver and others) which URLs
// changed, after a deploy is live. Google does not use IndexNow; it reads the sitemap.
//
//   npm run indexnow            dry run: lists the URLs that changed since the last submission
//   npm run indexnow -- --send  submits them and records what was sent
//
// "Changed" means the URL is new or its sitemap <lastmod> moved (src/seo/routes.js), so only
// meaningful content updates are submitted, never the whole site on every build. Run it by hand
// (or from CI) after the production deploy has finished, never from the browser.
//
// The key is public by design: it must be served at https://www.thepragnesh.in/<key>.txt.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, abs, allPaths, metaFor } from '../src/seo/routes.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const stateFile = resolve(root, 'scripts/indexnow-state.json')
const send = process.argv.includes('--send')

const keyFile = readdirSync(resolve(root, 'public')).find((f) => /^[a-f0-9]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('No IndexNow key file (32 hex characters + .txt) in public/')
const key = readFileSync(resolve(root, 'public', keyFile), 'utf8').trim()
if (`${key}.txt` !== keyFile) throw new Error('The IndexNow key file must contain its own name (without .txt)')

const previous = existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, 'utf8')) : {}
const current = Object.fromEntries(allPaths().map((p) => [abs(p), metaFor(p).updated]))
const changed = Object.keys(current).filter((u) => previous[u] !== current[u])
// URLs that disappeared are submitted too, so engines re-crawl them and see the 404.
const removed = Object.keys(previous).filter((u) => !(u in current))
const urlList = [...changed, ...removed]

if (!urlList.length) {
  console.log('IndexNow: nothing changed since the last submission.')
  process.exit(0)
}
console.log(`IndexNow: ${urlList.length} URL(s) to submit:\n  ${urlList.join('\n  ')}`)
if (!send) {
  console.log('Dry run. Re-run with --send after the deploy is live to submit them.')
  process.exit(0)
}

// Check the key file is really live before submitting, otherwise the submission is rejected.
const live = await fetch(`${SITE}/${keyFile}`).then(
  (r) => (r.ok ? r.text() : ''),
  () => '',
)
if (live.trim() !== key) throw new Error(`${SITE}/${keyFile} is not live yet (deploy first).`)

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
  writeFileSync(stateFile, JSON.stringify(current, null, 2) + '\n')
  console.log(`IndexNow: accepted (HTTP ${res.status}). State saved to scripts/indexnow-state.json; commit it.`)
} else {
  // 400 bad request, 403 key not valid, 422 URLs not on this host, 429 too many requests.
  console.error(`IndexNow: failed (HTTP ${res.status} ${res.statusText || ''}). Nothing recorded; safe to retry later.`)
  process.exit(1)
}
