# Security audit

Date: 2026-12-05. Scope: the static site, its build, its dependencies and its hosting headers. There is no server code, database or login. The earlier report is [`docs/seo/SECURITY-TEST-REPORT.md`](../seo/SECURITY-TEST-REPORT.md).

## Findings

| ID | Finding | Severity | Status |
| --- | --- | --- | --- |
| S-01 | `react-router` 6.30 had known advisories: `npm audit` reported **2 vulnerabilities (1 high, 1 moderate)**: open-redirect bypasses (backslash in `<Link>`/`useNavigate`, tab character in `redirect()`), a ReDoS in `matchPath`/`matchRoutes`, and an SSR hydration deserialisation issue (GHSA-wrjc-x8rr-h8h6, GHSA-7m2v-44vx-v55w, GHSA-x8j4-g9rr-8j87, GHSA-337j-9hxr-rhxg). The site renders user-controlled paths through the router, so the open-redirect class applied in principle. | High | **Fixed**: `react-router-dom` 7.18.7 (a major version, tested: build, all 44 unit tests and all 107 e2e tests pass). `npm audit`: **0 vulnerabilities**. |
| S-02 | **No Content-Security-Policy.** Production sent HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`, but no CSP. | Medium | **Fixed**: CSP in `vercel.json` (below). |
| S-03 | The two inline scripts in `index.html` would be blocked by a strict CSP, and a later edit to them would silently break the page under it. | (risk introduced by S-02) | **Guarded**: `scripts/seo-check.mjs` hashes every inline script in every built page and **fails the build** if a hash is missing from the CSP. Verified by changing a hash on purpose: the build failed. |
| S-04 | No secrets in the repository | | Checked: no `.env` file tracked; the only build variable is `VITE_WEB3FORMS_KEY`, a Web3Forms *access key* that is public by design (it can only submit the form to the owner's inbox). |
| S-05 | No `dangerouslySetInnerHTML`, `eval` or `new Function` in `src/` | | Checked by search. JSON-LD is serialised at build time by the prerenderer, not injected from user input. |
| S-06 | External links opened in a new tab | | All carry `rel="noreferrer"` (which implies `noopener`). |
| S-07 | Contact form spam | Low | A honeypot field (`botcheck`) is sent to Web3Forms; the form never reports success unless the service says so (e2e test). |
| S-08 | Confidential project information | | The case studies and JSON-LD contain only what the visible pages say. Team projects name the employer as the owner chose; no client contracts, internal URLs or repository links were added. |

## The Content-Security-Policy (all pages)

```
default-src 'self';
script-src 'self' 'sha256-…' 'sha256-…';      (the two inline scripts in index.html, by hash)
style-src 'self' 'unsafe-inline';               (React and Framer Motion set inline styles)
img-src 'self' data: blob:;
font-src 'self' data:;
connect-src 'self' https://api.web3forms.com;  (the contact form)
object-src 'none';
base-uri 'self';
form-action 'self' https://api.web3forms.com;
frame-ancestors 'self';
upgrade-insecure-requests
```

Script execution is restricted to the site's own files and the two hashed inline scripts: no `unsafe-inline` or `unsafe-eval` for scripts. `style-src 'unsafe-inline'` is needed because the animation code writes inline `style` attributes; it does not allow script execution. WhatsApp, email and phone links are navigations, not fetches, so they are not affected.

**Verified:** `scripts/serve-dist.mjs` now applies the `vercel.json` headers to local responses, so the whole e2e suite (107 tests) and a CSP violation check over 8 pages (home, work, TripKoz, services, pricing, contact, FAQ, 404, with scrolling) run under the real policy: **no violations**, and the app starts (`window.__app` set).

## Headers after deploy

| Header | Before (production) | After (this branch) |
| --- | --- | --- |
| Strict-Transport-Security | `max-age=63072000` (Vercel default) | unchanged |
| X-Frame-Options | SAMEORIGIN | SAMEORIGIN |
| X-Content-Type-Options | nosniff | nosniff |
| Referrer-Policy | strict-origin-when-cross-origin | unchanged |
| Permissions-Policy | camera=(), microphone=(), geolocation=() | unchanged |
| Content-Security-Policy | **none** | as above |

## Not changed, on purpose

- **Bot protection**: no firewall or challenge rule was touched (the brief says not to disable protection blindly; none was found blocking crawlers).
- **Dependencies other than the router**: not bulk-updated. Only the package with advisories was upgraded, then tested.
- **`frame-ancestors 'self'`** matches the existing `X-Frame-Options: SAMEORIGIN`; if the site should be embeddable elsewhere, change both.

## After deploy

Check the live headers with `curl -sI https://www.thepragnesh.in/ | grep -i content-security` and open the browser console on the home page and a case study: there should be no "Refused to execute" messages.
