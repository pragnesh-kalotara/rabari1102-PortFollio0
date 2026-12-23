// Keeps the Content Security Policy in step with the built site. Runs at the end of `npm run build`.
//
// The policy allows the inline scripts and the inline stylesheet of index.html by their exact
// content (sha256), and nothing else that is inline. Change one letter of them and the old hash no
// longer fits: this check then fails and prints the new one.
//
//   node scripts/csp-check.mjs           check only
//   npm run csp:update                   write the current hashes into deploy/nginx.conf and vercel.json
//
// The policy is report-only: browsers list what it would block in their developer tools, block
// nothing, and send no report to anyone. docs/seo/CSP-PROPOSAL.md explains the way to enforcing it.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import { loadEnv } from 'vite'
import { NGINX, REPORT_ONLY, VERCEL, parsePolicy, productionHeaders, root, vercelHeaders } from './headers.mjs'

const dist = resolve(root, 'dist')
const errors = []

const sha = (text) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`
// Data such as JSON-LD is never run, so the policy does not apply to it.
const runs = (attrs) => !/\ssrc=/.test(attrs) && /^(module|text\/javascript|)$/.test(attrs.match(/\stype="([^"]*)"/)?.[1] ?? '')

const scripts = new Set()
const styles = new Set()
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'))
for (const page of pages) {
  const html = readFileSync(resolve(dist, page), 'utf8')
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) if (runs(attrs)) scripts.add(sha(code))
  for (const [, css] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) styles.add(sha(css))
  // Inline event handlers can only be allowed with exceptions that would allow an attacker's too.
  if (/<[^>]*\son[a-z]+=["']/.test(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ''))) errors.push(`${page} has an inline event handler (onclick="…")`)
}

const withHashes = (policy) =>
  policy
    .replace(/(script-src [^;]*?)(?:\s'sha256-[^']+')+/, (_, start) => `${start} ${[...scripts].join(' ')}`)
    .replace(/(style-src-elem [^;]*?)(?:\s'sha256-[^']+')+/, (_, start) => `${start} ${[...styles].join(' ')}`)

if (process.argv.includes('--write')) {
  for (const file of [NGINX, VERCEL].filter(existsSync)) {
    const text = readFileSync(file, 'utf8')
    const next = withHashes(text)
    if (next !== text) writeFileSync(file, next)
    console.log(`${relative(root, file)}: ${next === text ? 'already up to date' : 'hashes updated'}`)
  }
}

const policy = productionHeaders()[REPORT_ONLY]
if (!policy) {
  errors.push(`deploy/nginx.conf sends no ${REPORT_ONLY} header`)
} else {
  const { 'script-src': script = [], 'style-src-elem': style = [], 'connect-src': connect = [] } = parsePolicy(policy)
  const compare = (what, used, listed) => {
    for (const hash of used) if (!listed.includes(hash)) errors.push(`an inline ${what} of index.html is not allowed by the policy: ${hash}`)
    for (const hash of listed.filter((s) => s.startsWith("'sha256-")))
      if (!used.has(hash)) errors.push(`the policy allows an inline ${what} that no longer exists: ${hash}`)
  }
  compare('script', scripts, script)
  compare('stylesheet', styles, style)

  const vercel = vercelHeaders()
  if (vercel && vercel[REPORT_ONLY] !== policy) errors.push('deploy/nginx.conf and vercel.json carry different policies')

  // The form only talks to another host when it has been set up to send email.
  if (loadEnv('production', root, 'VITE_').VITE_WEB3FORMS_KEY && !connect.includes('https://api.web3forms.com'))
    errors.push(
      'the form sends through Web3Forms (VITE_WEB3FORMS_KEY is set): add https://api.web3forms.com to connect-src in deploy/nginx.conf and vercel.json',
    )
}

if (errors.length) {
  console.error(
    `\nSecurity policy check failed:\n  ${errors.join('\n  ')}\n\nRun "npm run csp:update" to refresh the hashes, then look at the change before committing it.`,
  )
  process.exit(1)
}
console.log(`Security policy check passed: ${pages.length} pages, ${scripts.size} inline scripts and ${styles.size} inline stylesheet by hash, report-only.`)
