// The security headers production sends (deploy/nginx.conf) and their copy in vercel.json.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { NGINX, REPORT_ONLY, parsePolicy, productionHeaders, vercelHeaders } from '../../scripts/headers.mjs'

const headers = productionHeaders()

test('the protections visitors already have stay in place', () => {
  assert.match(headers['Strict-Transport-Security'], /^max-age=(\d+)$/)
  assert.ok(Number(headers['Strict-Transport-Security'].match(/\d+/)[0]) >= 31536000, 'at least a year')
  assert.equal(headers['X-Frame-Options'], 'SAMEORIGIN')
  assert.equal(headers['X-Content-Type-Options'], 'nosniff')
  assert.equal(headers['Referrer-Policy'], 'strict-origin-when-cross-origin')
  assert.equal(headers['Permissions-Policy'], 'camera=(), microphone=(), geolocation=()')
})

test('no part of the server drops them, and the copy for Vercel says the same', () => {
  // In nginx, one add_header inside a location block silently removes every header set above it.
  const www = readFileSync(NGINX, 'utf8').split('default_server')[1]
  for (const [, block] of www.matchAll(/^ {4}location [^{\n]*\{([\s\S]*?)^ {4}\}/gm)) assert.doesNotMatch(block, /add_header/)
  const { 'Strict-Transport-Security': addedByVercelItself, ...ours } = headers
  assert.deepEqual(vercelHeaders(), ours)
})

test('the content security policy is proposed, not enforced, and reports to nobody', () => {
  assert.ok(headers[REPORT_ONLY])
  assert.equal(headers['Content-Security-Policy'], undefined)
  assert.doesNotMatch(headers[REPORT_ONLY], /report-uri|report-to/)
  assert.equal(headers['Report-To'] ?? headers['Reporting-Endpoints'], undefined)
})

test('the policy makes no broad exception for scripts and names no outside host', () => {
  const policy = parsePolicy(headers[REPORT_ONLY])
  assert.equal(policy['script-src'][0], "'self'")
  assert.ok(policy['script-src'].length > 1)
  for (const source of policy['script-src'].slice(1)) assert.match(source, /^'sha256-[A-Za-z0-9+/]{43}='$/)
  for (const [name, sources] of Object.entries(policy)) {
    for (const source of sources) assert.match(source, /^('self'|'none'|'sha256-[^']+'|'unsafe-inline'|data:)$/, `${name} ${source}`)
    if (sources.includes("'unsafe-inline'")) assert.match(name, /^style-src(-attr)?$/)
    if (sources.includes('data:')) assert.equal(name, 'img-src')
  }
  assert.deepEqual([policy['default-src'], policy['object-src'], policy['base-uri'], policy['form-action']], [["'self'"], ["'none'"], ["'self'"], ["'none'"]])
})
