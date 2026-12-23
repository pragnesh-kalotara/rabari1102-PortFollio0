# Content Security Policy: a proposal, not yet enforced

**Date:** 2026-12-23. **Status:** stage 1 of 3. The policy is sent as `Content-Security-Policy-Report-Only`, so browsers block nothing. Enforcing it is the owner's decision.

A Content Security Policy tells the browser which files a page may load and which code it may run. If someone ever managed to slip their own script into a page, a browser with an enforced policy would refuse to run it.

## The policy

One line in [`deploy/nginx.conf`](../../deploy/nginx.conf), with the same value in [`vercel.json`](../../vercel.json). Broken up here for reading:

| Part | Allows | Why |
| --- | --- | --- |
| `default-src 'self'` | Only files from this site | The base rule for everything not listed below |
| `script-src 'self'` + 2 hashes | The site's own script files, and the two inline scripts of `index.html` by their exact content | No `'unsafe-inline'`, no `'unsafe-eval'`, no outside host |
| `style-src-elem 'self'` + 1 hash | The site's stylesheet, and the inline one that styles the opening titles | |
| `style-src-attr 'unsafe-inline'` | `style="…"` on an element | The prerendered pages and the animations position things this way. A style can't run code. |
| `style-src 'self' 'unsafe-inline'` | The two rules above, for browsers that don't know them (Safari before 15.4) | Newer browsers ignore this line |
| `img-src 'self' data:` | The site's images | Two small patterns in the stylesheet are `data:` images |
| `font-src`, `connect-src`, `manifest-src 'self'` | Fonts, requests and the manifest from this site | The site makes no request to any other host |
| `object-src 'none'`, `base-uri 'self'` | No plugins; no page can redirect relative links elsewhere | |
| `form-action 'none'` | No form may submit to an address | The brief is handed to WhatsApp or email by a link, never by a form submission. This also stops an accidental one. |
| `frame-ancestors 'self'` | Only this site may put its pages in a frame | The same rule as `X-Frame-Options`, which stays |

There is no `report-uri` and no `report-to`: no browser sends a report to anyone, so nothing about a visit leaves the page. What the policy *would* block shows up in the browser's developer tools and in the tests.

JSON-LD is data, not code, so the policy doesn't apply to it.

## What keeps it right

- **The build** (`scripts/csp-check.mjs`) compares the hashes with the inline code of every built page. If you edit an inline script in `index.html`, the build stops and says so. Run `npm run csp:update`, look at the change, commit it.
- **Unit tests** (`tests/unit/headers.test.mjs`) fail if one of the older headers disappears, if a broad script exception or an outside host is added, or if the policy starts being enforced.
- **Browser tests** (`tests/e2e/csp.spec.js`) open every page of the sitemap and the 404 page with the policy *enforced*, scroll to the end, move between pages, search, and write a brief. Nothing may be blocked.

## The three stages

1. **Now: report-only.** After the next deploy, open a few pages in Chrome, Safari and Firefox with the developer tools open, and look for lines that mention "Content Security Policy". Firefox notes that a report-only policy has no report address; that is intended.
2. **Review.** Run the whole test suite under the enforced policy:

   ```bash
   npm run build
   ```

   ```bash
   CSP=enforce npm run preview
   ```

   and, in a second terminal while that is running:

   ```bash
   npm run test:e2e
   ```

3. **Enforce, when you decide to.** Rename the header to `Content-Security-Policy` in `deploy/nginx.conf` and `vercel.json`, and change `REPORT_ONLY` in `scripts/headers.mjs` and the "proposed, not enforced" test to match. To go back, rename it again.

## Before you add something new

| If you turn on… | Also add |
| --- | --- |
| Email delivery of the form (`VITE_WEB3FORMS_KEY`) | `https://api.web3forms.com` to `connect-src`. The build reminds you. |
| Vercel Web Analytics, on Vercel's own hosting | Nothing: its script is served from this site's address |
| Any other analytics, a map, a video or a chat widget | Its exact hosts, after `/privacy` has been updated to mention it |
