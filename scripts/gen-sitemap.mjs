// Generates the machine-readable files from the same data the pages are built from, so they can
// never drift apart. Runs automatically before `vite build` (see package.json).
//
//   public/sitemap.xml     every indexable URL with the date its content last changed
//   public/feed.xml        RSS for published articles (removed when there are none)
//   public/llms.txt        a short, factual summary of the site with links (optional convention)
//   public/llms-full.txt   the same with every service, industry and project in full
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, abs, allPaths, metaFor } from '../src/seo/routes.js'
import { profile } from '../src/data/site.js'
import { services } from '../src/data/services.js'
import { groupCounts, groupOf, projects } from '../src/data/projects.js'
import { landingPath, landings, landingsIn } from '../src/data/landing.js'
import { allFaqs } from '../src/data/faq.js'
import { publishedPosts } from '../src/data/posts.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pub = (f) => resolve(root, 'public', f)
mkdirSync(resolve(root, 'public'), { recursive: true })
const xmlEsc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// ── sitemap.xml ───────────────────────────────────────────────────────────
const paths = allPaths()
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map((path) => {
    const m = metaFor(path)
    if (!m.updated) throw new Error(`${path} has no "updated" date for the sitemap`)
    return `  <url>
    <loc>${abs(path)}</loc>
    <lastmod>${m.updated}</lastmod>
  </url>`
  })
  .join('\n')}
</urlset>
`
writeFileSync(pub('sitemap.xml'), sitemap)

// ── feed.xml ──────────────────────────────────────────────────────────────
const posts = publishedPosts()
if (posts.length) {
  const rfc = (d) => new Date(`${d}T00:00:00Z`).toUTCString()
  writeFileSync(
    pub('feed.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEsc(profile.name)}: blog</title>
    <link>${SITE}/blog</link>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Notes on building software, from an independent developer in Ahmedabad.</description>
    <language>en</language>
${posts
  .map(
    (p) => `    <item>
      <title>${xmlEsc(p.title)}</title>
      <link>${SITE}/blog/${p.slug}</link>
      <guid>${SITE}/blog/${p.slug}</guid>
      <description>${xmlEsc(p.description)}</description>
      ${p.published ? `<pubDate>${rfc(p.published)}</pubDate>` : ''}
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`,
  )
} else rmSync(pub('feed.xml'), { force: true })

// ── llms.txt / llms-full.txt ──────────────────────────────────────────────
// A plain-text summary of public facts with canonical links. It is an optional, informal
// convention; search engines rank the HTML pages, not this file.
const inr = (n) => `₹${n.toLocaleString('en-IN')}`
const link = (path) => `[${metaFor(path).title.split(' | ')[0]}](${abs(path)})`

const summary = `# ${profile.name}

> Independent full-stack software developer in Ahmedabad, Gujarat, India. Builds business websites, web applications and SaaS, Android apps, Windows desktop software, backends/APIs and AI automation for clients in India and abroad. ${profile.yearsExperience} years of production experience, team lead since 2025. ${projects.length} projects on this site: ${groupCounts.client} built for clients, ${groupCounts.own} of his own products and experiments, ${groupCounts.team} built inside product companies.

- Location: Ahmedabad, Gujarat, India (IST, UTC+5:30). Works remotely with clients worldwide; no offices elsewhere.
- Hire directly: free 30-minute call, fixed written quote within 48 hours, payment 30% / 40% / 30% by milestone, code in the client's GitHub from day one.
- Languages: ${profile.languages}. Invoices in INR, USD or EUR.
- Contact: ${profile.email} · ${profile.phone} (phone and WhatsApp) · ${SITE}/contact
- Profiles: ${profile.linkedin} · ${profile.github}

## Main pages
${['/', '/about', '/services', '/pricing', '/work', '/faq', '/contact'].map((p) => `- ${link(p)}`).join('\n')}

## Services
${landingsIn('services')
  .map((l) => `- ${link(landingPath(l))}${l.priceFrom ? `: from ${inr(l.priceFrom)}` : ''}`)
  .join('\n')}

## Industry solutions
${landingsIn('solutions')
  .map((l) => `- ${link(landingPath(l))}`)
  .join('\n')}

## Hiring
${landingsIn('hire')
  .map((l) => `- ${link(landingPath(l))}`)
  .join('\n')}

## Case studies
${projects.map((p) => `- [${p.title}](${SITE}/work/${p.id}): ${p.tagline} (${p.kind === 'freelance' ? 'client project, built solo' : 'team project, my part described'})`).join('\n')}

## Optional
- [Full text version](${SITE}/llms-full.txt)
`

const full = `${summary}
---

# Details

## Starting prices (INR, small first version)
${services.map((s) => `- ${s.title}: from ${inr(s.from)}, typically ${s.weeks} weeks. ${s.blurb}`).join('\n')}

${landings
  .map(
    (l) => `## ${l.crumb} (${abs(landingPath(l))})
${l.answer}

What the client gets:
${l.offer.map((o) => `- ${o}`).join('\n')}

Built before:
${l.capabilities.map((c) => `- ${c}`).join('\n')}

${l.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}
`,
  )
  .join('\n')}
## Projects
${projects
  .map(
    (p) => `### ${p.title} (${SITE}/work/${p.id})
${{ client: 'Client project, built solo.', own: 'Own product or experiment, built solo (not client work).', team: 'Built inside a team as engineer / team lead; confidential details left out.' }[groupOf(p)]} ${p.sector}, ${p.year}.${p.liveUrl ? ` Live: ${p.liveUrl}` : ''}
${p.summary}
Stack: ${Object.values(p.stack).flat().join(', ')}
`,
  )
  .join('\n')}
## Frequently asked questions
${allFaqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}
`

writeFileSync(pub('llms.txt'), summary)
writeFileSync(pub('llms-full.txt'), full)

console.log(`sitemap.xml (${paths.length} URLs), llms.txt, llms-full.txt${posts.length ? `, feed.xml (${posts.length} posts)` : ''} written`)
