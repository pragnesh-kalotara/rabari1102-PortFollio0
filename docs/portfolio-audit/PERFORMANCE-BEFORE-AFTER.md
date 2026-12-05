# Performance: before and after

Date: 2026-12-05.

## Method

- **Tool:** Lighthouse 12.8.2 (installed in a scratch folder, not added to the project), mobile form factor, default simulated throttling: 150 ms RTT, about 1.6 Mbps, 4× CPU slowdown.
- **Before:** the original build (commit `e4d4db0`, the code production serves), built and served locally by its own `scripts/serve-dist.mjs`.
- **After:** the final build of this branch, served the same way, on the same machine, in the same session.
- **Two runs per page**, both shown. Lab numbers from a local server: useful for before/after comparison, not a substitute for field data (Search Console's Core Web Vitals report after deploy).
- "Observed LCP" is the real, unthrottled LCP of the same run (local network, no CPU slowdown).

## Results

| Page | Build | Perf | LCP (sim.) | Observed LCP | FCP | TBT | CLS | Bytes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | before | 69 / 68 | 8.1 / 7.5 s | 2.06 / 2.02 s | 3.2 s | 82 / 157 ms | 0.001 | 1,920 KB |
| `/` | **after** | **76 / 77** | **4.5 / 4.5 s** | **1.76 / 1.77 s** | 3.0 s | 166 / 118 ms | **0** | **1,152 KB** |
| `/services` | before | 80 / 80 | 3.5 / 3.5 s | 0.28 / 0.25 s | 3.0 s | 2 / 0 ms | **0.142** | 382 KB |
| `/services` | **after** | **87 / 85** | 3.3 / 3.2 s | 0.19 / 0.26 s | 3.0 / 2.7 s | 50 / 214 ms | **0** | 375 KB |
| `/pricing` | before | 77 / 73 | 3.3 / 3.5 s | 0.26 / 0.24 s | 3.1 s | 122 / 211 ms | **0.188** | 402 KB |
| `/pricing` | **after** | **87 / 87** | 3.2 / 3.2 s | 0.24 / 0.22 s | 3.0 s | 61 / 79 ms | **0** | 398 KB |
| `/about` | before | 85 / 91 | 3.0 / 3.0 s | 0.23 / 0.22 s | 2.6 s | 145 / 53 ms | 0.127 / 0 | 348 KB |
| `/about` | **after** | **91 / 91** | 2.8 / 2.8 s | 0.20 / 0.22 s | 2.6 / 2.5 s | 106 / 169 ms | **0** | 340 KB |
| `/work/tripkoz` | before | 88 / 88 | 3.3 / 3.3 s | 0.17 / 0.17 s | 2.6 / 2.7 s | 103 / 89 ms | 0.001 | 396 KB |
| `/work/tripkoz` | **after** | **88 / 90** | 3.2 / 3.0 s | 0.23 / 0.18 s | 2.6 s | 123 / 94 ms | **0** | 389 KB |

Accessibility, Best Practices and SEO scored **100** on every page, before and after.

## Against the targets

| Metric | Target | Before | After |
| --- | --- | --- | --- |
| LCP (lab, simulated slow 4G) | ≤ 2.5 s | 3.0–8.1 s | 2.8–4.5 s: **improved, not met in this lab setting** |
| LCP (observed, unthrottled) | ≤ 2.5 s | 0.17–2.06 s | 0.18–1.77 s: met |
| CLS | ≤ 0.1 | **0.127–0.188 on three pages** | **0 on every page: met** |
| INP | ≤ 200 ms | not measurable in the lab; TBT proxy 0–211 ms | TBT 50–214 ms; one run over 200 ms (/services, 214 ms), the other 50 ms: run-to-run noise |

INP needs real user interactions; use Search Console's Core Web Vitals report or Vercel Speed Insights 28 days after deploy.

## What changed

| Change | Effect |
| --- | --- |
| The hero figure is fetched once (CORS mode for the preload, the warm-up loaders, the `<img>` and the CSS mask) | −380 KB on the home page; it was downloaded twice |
| Later scenes' figures attach only near the viewport | −390 KB more on first load, and those bytes no longer compete with the first screen |
| Metric-matched fallback fonts for Anton and Oswald | CLS 0.142 / 0.188 / 0.127 → 0: titles no longer rewrap when the font arrives |
| Preload Anton (the font of every H1) instead of Instrument Serif (unused) | +2 to +4 Performance points on inner pages, measured with and without this change alone (/services 82–85 → 84–86, /pricing 82–83 → 86–87, /work/tripkoz 85 → 89) |
| Hero foot visible at 1.9 s instead of 3.3 s | The H1 and buttons arrive sooner; does not change the LCP element |

## What still limits the home page, and why it was left

The home page's LCP element is a letter of the giant PRAGNESH wordmark. Lighthouse splits its 4.5 s simulated LCP into 0.45 s to the first byte and 4.1 s of **render delay**, with no load delay: the letters rise in with a staggered entrance, after the opening titles. That entrance is the signature of the design, and the brief says to preserve it. Options for the owner, none applied:

1. Start the letters without a delay on the first visit (loses the staggered rise).
2. Skip the opening titles on slow connections (`navigator.connection.effectiveType`), keeping them elsewhere.
3. Inline the critical CSS for the first screen. Lighthouse estimates 0.45 s off First Contentful Paint (the stylesheet blocks rendering), but no LCP gain while the entrance animation holds the letters back.

## Reproduce

```bash
npm run build
node scripts/serve-dist.mjs 4173
npx lighthouse http://127.0.0.1:4173/ --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new"
```
