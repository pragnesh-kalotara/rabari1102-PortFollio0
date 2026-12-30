// The quick answers on the home page. The visible list (components/home/InShort.jsx) and the FAQPage
// structured data of the home page (src/seo/routes.js) both read this list, so their words are the
// same. It has a file of its own so the home page does not download the whole /faq page.
import { portfolioStats } from './projects.js'
import { profile } from './site.js'

const stats = portfolioStats()

export const homeFaqs = [
  {
    q: 'Who is Pragnesh Kalotara?',
    a: `An independent full-stack software developer with ${profile.yearsExperience} years of production experience and a team lead since 2025. ${stats.entries} portfolio entries across web, mobile and desktop: ${stats.client} solo client projects, ${stats.team} team contributions and a set of personal experiments.`,
  },
  { q: 'Where is he based?', a: 'Ahmedabad, Gujarat, India. He works with clients across Gujarat and India, and remotely with clients abroad.' },
  {
    q: 'What does he build?',
    a: 'Business websites, web applications and SaaS, Android apps, Windows desktop software, APIs and backends, and AI automation.',
  },
  { q: 'Can I hire him directly?', a: 'Yes. No agency or marketplace: a free 30-minute call, a fixed written quote, and payment in three milestones.' },
  { q: 'What does it cost?', a: 'Every project is quoted individually: a fixed written quote within 48 hours of a free call, based on the scope you need.' },
  {
    q: 'Can you build software outside restaurants, clinics and schools?',
    a: 'Yes. Those are examples from my portfolio. I build any kind of software, mobile app or website — the same direct process applies whatever your industry.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes, remotely. I work from Ahmedabad (IST) with clients in India and abroad, invoice in INR, USD or EUR, and keep weekly demos so you always see real progress.',
  },
]
