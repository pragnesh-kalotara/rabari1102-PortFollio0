// The response headers production sends, read from the server configuration itself, so the test
// server, the checks and the live site can never drift apart.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const NGINX = resolve(root, 'deploy/nginx.conf')
export const VERCEL = resolve(root, 'vercel.json')
export const REPORT_ONLY = 'Content-Security-Policy-Report-Only'

// Everything the www server adds to every answer. Cache-Control depends on the file and is left out.
export function productionHeaders() {
  const conf = readFileSync(NGINX, 'utf8')
  const www = conf.slice(conf.indexOf('default_server'))
  return Object.fromEntries([...www.matchAll(/^\s*add_header\s+(\S+)\s+"([^"]*)"\s+always;/gm)].map(([, name, value]) => [name, value]))
}

// The same headers in vercel.json, which is kept as a way back to Vercel.
export function vercelHeaders() {
  if (!existsSync(VERCEL)) return null
  const all = JSON.parse(readFileSync(VERCEL, 'utf8')).headers.find((h) => h.source === '/(.*)')
  return Object.fromEntries(all.headers.map(({ key, value }) => [key, value]))
}

// "script-src 'self' 'sha256-…'; …" → { 'script-src': ["'self'", "'sha256-…'"], … }
export const parsePolicy = (policy) =>
  Object.fromEntries(
    policy
      .split(';')
      .map((d) => d.trim().split(/\s+/))
      .filter(([name]) => name)
      .map(([name, ...sources]) => [name, sources]),
  )
