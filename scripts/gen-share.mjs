// Draws the share cards listed in src/seo/share.js into public/share (1200 x 630 JPEG).
//     npm run share
// Needs the browser Playwright uses for the tests (npx playwright install chromium).
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { shareCards, shareFile } from '../src/seo/share.js'
import { profile } from '../src/data/site.js'

const root = new URL('../', import.meta.url)
const out = new URL('public/share/', root)
const data = (path, type) => `data:${type};base64,${readFileSync(new URL(path, root)).toString('base64')}`
const font = (name, weight, path) => `@font-face { font-family: ${name}; font-weight: ${weight}; src: url(${data(`node_modules/${path}`, 'font/woff2')}) }`

// The PK mark, taken from the icon without its background tile.
const mark = readFileSync(new URL('public/favicon.svg', root), 'utf8')
  .replace(/<rect [^>]*\/>/, '')
  .replace('viewBox="0 0 100 100"', 'viewBox="7 26 86 54"')

const css = `
${font('Anton', 400, '@fontsource/anton/files/anton-latin-400-normal.woff2')}
${font('Oswald', 500, '@fontsource/oswald/files/oswald-latin-500-normal.woff2')}
${font('Geist', '100 900', '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')}
* { box-sizing: border-box; margin: 0 }
body { width: 1200px; height: 630px; overflow: hidden; background: radial-gradient(620px 420px at 980px 330px, #4a100a 0%, #240a08 46%, transparent 100%), #0a0808; color: #f5ede0 }
.card { position: relative; width: 1200px; height: 630px; padding: 72px }
.who, .foot { font: 500 24px/1 Oswald; letter-spacing: 0.2em; text-transform: uppercase }
.who { color: #d9a566 } .who i { font-style: normal; color: #97837a }
.copy { position: absolute; left: 72px; top: 132px; height: 366px; width: 700px; display: flex; flex-direction: column; justify-content: center }
.has-figure .copy { width: 610px }
h1 { font: 400 132px/1.06 Anton; text-transform: uppercase; letter-spacing: 0.004em; text-wrap: balance }
h1 em { font-style: normal; color: #e83220; white-space: nowrap }
p { margin-top: 26px; font: 500 31px/1.35 Geist; color: #d8cfc2; text-wrap: balance }
.foot { position: absolute; left: 72px; bottom: 70px; display: flex; align-items: center; gap: 20px }
.foot::before { content: ''; width: 46px; height: 2px; background: #d4a66a }
.mark { position: absolute; left: 818px; top: 206px; width: 322px }
.mark svg { display: block; width: 100% }
.figure { position: absolute; right: 70px; top: 56px; height: 1090px; filter: drop-shadow(0 0 40px rgba(232, 50, 32, 0.35)) }
`

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const html = (c) => `<!doctype html><meta charset="utf-8"><style>${css}</style><div class="card${c.figure ? ' has-figure' : ''}">
  <div class="who">${esc(profile.name)} <i>&nbsp;·&nbsp; ${esc(profile.town)}</i></div>
  <div class="copy"><h1>${esc(c.title).replace(/\*([^*]+)\*/g, '<em>$1</em>')}</h1>${c.sub ? `<p>${esc(c.sub)}</p>` : ''}</div>
  <div class="foot">${esc(c.foot)}</div>
  ${c.figure ? `<img class="figure" src="${data(`public/cine/${c.figure}.webp`, 'image/webp')}">` : `<div class="mark">${mark}</div>`}
</div>`

mkdirSync(out, { recursive: true })
const wanted = new Map(Object.values(shareCards).map((c) => [shareFile(c), c]))
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const [file, card] of wanted) {
  if (existsSync(new URL(file, out)) && !process.argv.includes('--all')) continue
  await page.setContent(html(card))
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map((i) => i.decode()))
    // the largest headline that keeps its words whole and the block inside its space
    const copy = document.querySelector('.copy')
    const h1 = document.querySelector('h1')
    let size = 132
    const fits = () =>
      h1.scrollWidth <= copy.clientWidth &&
      [...copy.children].reduce((y, el) => y + el.offsetHeight + parseFloat(getComputedStyle(el).marginTop), 0) <= copy.clientHeight
    while (size > 48 && !fits()) h1.style.fontSize = `${(size -= 2)}px`
  })
  writeFileSync(new URL(file, out), await page.screenshot({ type: 'jpeg', quality: 86 }))
  console.log(`public/share/${file}`)
}
await browser.close()
// earlier versions of a card
for (const file of readdirSync(out)) if (/\.jpg$/.test(file) && !wanted.has(file)) rmSync(new URL(file, out))
