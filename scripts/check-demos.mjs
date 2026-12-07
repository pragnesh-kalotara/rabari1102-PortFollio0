// Checks the public demo links in src/data/projects.js against the live internet. Separate from the
// build on purpose: third-party sites go up and down, and that must never block a deploy.
//
//   npm run check:demos
//
// For each project with a liveUrl it prints the HTTP result next to the liveStatus recorded in the
// data, and flags any mismatch (a "live" link that no longer answers 200, or a paused/offline one
// that works again). Update `liveStatus` and `liveChecked` in projects.js by hand afterwards:
// nothing here edits the data, so a temporary outage cannot hide a project by itself.
import { projects } from '../src/data/projects.js'

const today = new Date().toISOString().slice(0, 10)
let mismatches = 0
for (const p of projects.filter((x) => x.liveUrl)) {
  let result
  try {
    const res = await fetch(p.liveUrl, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'portfolio-demo-check/1.0' } })
    result = res.status
  } catch (e) {
    result = `error (${e.cause?.code || e.message})`
  }
  const works = result === 200
  const recorded = p.liveStatus || 'unset'
  const ok = (recorded === 'live') === works
  if (!ok) mismatches++
  console.log(`${ok ? '  ok      ' : '  CHANGED '} ${p.id.padEnd(18)} ${String(result).padEnd(22)} recorded: ${recorded} (checked ${p.liveChecked || 'never'})  ${p.liveUrl}`)
}
console.log(
  mismatches
    ? `\n${mismatches} demo link(s) differ from projects.js. Update liveStatus and set liveChecked: '${today}'.`
    : `\nAll demo links match projects.js (${today}).`,
)
// Informational only: always exits 0 so it can run in CI without blocking anything.
