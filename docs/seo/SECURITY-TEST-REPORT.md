# Security test report (Phase 31)

**Date:** 2026-12-04

## Dependency audit

`npm audit` reports **2 vulnerabilities (1 high, 1 moderate)**. **Both existed before this branch;** no dependency was added or changed in this work.

| Package | Range | Advisories | Exposure on this site |
| --- | --- | --- | --- |
| `react-router` (via `react-router-dom` 6) | 6.0.0 – 7.18.2 | GHSA-wrjc-x8rr-h8h6 (open redirect via backslash in `<Link>`/`useNavigate`), GHSA-337j-9hxr-rhxg (constructor injection in SSR hydration `deserializeErrors`), GHSA-7m2v-44vx-v55w (open redirect via tab in `redirect()`), GHSA-x8j4-g9rr-8j87 (ReDoS in `matchPath` trailing-slash handling) | **Low in practice**, but should be fixed. Details below. |

**Why the exposure is low:**
- All `<Link>` targets are hard-coded site paths from the data files, never user input.
- The site uses `StaticRouter`/`BrowserRouter`, not data routers. It does not use `redirect()` loaders or serialised SSR errors.
- Route patterns are fixed.

**Fix:** upgrade to `react-router-dom` 7.18.7 or later. This is a **major version** change, so it was not forced here. It needs its own branch, a full e2e run, and a check of the `future` flags and the `StaticRouter` import path. It is listed in MANUAL-ACTIONS.

## Code review of this branch's changes

| Check | Result |
| --- | --- |
| Secrets in the repository | None added. The only new key is the **IndexNow key**, which is public by design: it must be served at `/<key>.txt`. The Web3Forms key stays in the `VITE_WEB3FORMS_KEY` environment variable (it is a public form key). |
| `dangerouslySetInnerHTML` | Not used anywhere in `src/`. |
| Head HTML built as strings (prerender) | Every attribute value is escaped (`esc()` in `routes.js`). JSON-LD escapes `<` as `<`, so `</script>` cannot break out. Covered by the unit test "head tags are escaped". |
| Rich text in articles (`RichText`) | Only creates links for site paths (`/…`) and `https://` URLs. External links open with `rel="noreferrer"`. `javascript:` URLs cannot match. |
| Analytics events | `track()` sends only event names, page paths and categories (project type, size). No names, emails, phones or messages. |
| Contact form | Unchanged behaviour. It never claims success unless the service responds OK (e2e test). |
| Draft articles | Not built into production unless `SHOW_DRAFTS=1` is set at build time, so they cannot leak to the live site. |
| Confidential project details | Team projects remain described at the level already public on the site; no new client data was added. |

## HTTP headers (`vercel.json`, unchanged)

Present:
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: SAMEORIGIN`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- HSTS is applied by Vercel on its domains.

**Not present: Content-Security-Policy.** A CSP is recommended but was **not** added blind. The site has inline JSON-LD, Framer Motion inline styles and calls to Web3Forms, so a wrong CSP would break the form or the page.

A starting point to test in `Content-Security-Policy-Report-Only` first:

```
default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;
font-src 'self'; connect-src 'self' https://api.web3forms.com; frame-ancestors 'self';
base-uri 'self'; form-action 'self' https://api.web3forms.com
```

**Caveat:** JSON-LD in `<script type="application/ld+json">` is not executed, so `script-src 'self'` does not block it.

## Tests that guard behaviour

- **Unit:** 38 pass. Includes escaping, unknown routes, and no ratings in the JSON-LD.
- **e2e:** 106 pass, including a 404 that is not indexable, and form behaviour.
