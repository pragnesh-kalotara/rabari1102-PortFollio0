# Security test report (Phase 31)

**Date:** 2026-12-04, brought up to date on 2026-12-24.

## Dependency audit

`npm audit` reports **2 vulnerabilities (1 high, 1 moderate)**, the same on 24 December as on 4 December. No dependency was added or changed in this work.

| Package | Range | Advisories | Exposure on this site |
| --- | --- | --- | --- |
| `react-router` (via `react-router-dom` 6) | 6.0.0 – 7.18.2 | GHSA-wrjc-x8rr-h8h6 (open redirect via backslash in `<Link>`/`useNavigate`), GHSA-337j-9hxr-rhxg (constructor injection in SSR hydration `deserializeErrors`), GHSA-7m2v-44vx-v55w (open redirect via tab in `redirect()`), GHSA-x8j4-g9rr-8j87 (ReDoS in `matchPath` trailing-slash handling) | **Low in practice**, but should be fixed. Details below. |

**Why the exposure is low:**
- All `<Link>` targets are hard-coded site paths from the data files, never user input.
- The site uses `StaticRouter`/`BrowserRouter`, not data routers. It does not use `redirect()` loaders or serialised SSR errors.
- Route patterns are fixed.

**Fix:** upgrade to `react-router-dom` 7.18.8 or later. This is a **major version** change, so it was not forced here. It needs its own branch, a full e2e run, and a check of the `future` flags and the `StaticRouter` import path. It is listed in [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) §7.

## Code review

| Check | Result |
| --- | --- |
| Secrets in the repository | None added. The only new key is the **IndexNow key**, which is public by design: it must be served at `/<key>.txt`. The Web3Forms key stays in the `VITE_WEB3FORMS_KEY` environment variable (it is a public form key). |
| `dangerouslySetInnerHTML` | Not used anywhere in `src/`. |
| Head HTML built as strings (prerender) | Every attribute value is escaped (`esc()` in `routes.js`). JSON-LD escapes `<` as `<`, so `</script>` cannot break out. Covered by the unit test "head tags are escaped". |
| Rich text in articles (`RichText`) | Only creates links for site paths (`/…`) and `https://` URLs. External links open with `rel="noreferrer"`. `javascript:` URLs cannot match. |
| Analytics events | No analytics tool is installed. If one is added, `track()` can pass on only a name from a fixed list and addresses of this site's own pages. No name, phone number, form text, query string or outgoing address has a way through (unit and e2e tests with made-up details). |
| Contact form | Switched off in the HTML until its script has started, with `method="dialog"`, no address and no field names, so the browser cannot put a brief into the site's address, whatever happens to the script. The visitor is told about the handoff to WhatsApp before it happens; long messages, and visitors who prefer it, get an empty chat and a copied text. It never claims that a message was sent (e2e tests). |
| Quick search | What is typed goes into no address, request or storage (e2e test). |
| Draft articles | Not built into production unless `SHOW_DRAFTS=1` is set at build time, so they cannot leak to the live site. |
| Confidential project details | Team projects remain described at the level already public on the site; no new client data was added. |

## HTTP headers

Set in `deploy/nginx.conf`, with the same values in `vercel.json` as the way back to Vercel. `tests/unit/headers.test.mjs` fails if one disappears or the two files differ.

| Header | Value |
| --- | --- |
| `Strict-Transport-Security` | `max-age=63072000` |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `SAMEORIGIN` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |
| `Content-Security-Policy-Report-Only` | Proposed on 23 December 2026. It blocks nothing yet and sends no report to anyone: [CSP-PROPOSAL.md](CSP-PROPOSAL.md) |

## Tests that guard behaviour

- **Unit:** escaping of everything written into the head, unknown routes, the headers and the policy, no personal data in events, no ratings in the structured data.
- **Browser:** every page with the policy enforced and nothing blocked, the form before, without and after its script, and a 404 that is not indexable.

[SEO-REGRESSION-TESTS.md](SEO-REGRESSION-TESTS.md) lists all of them.
