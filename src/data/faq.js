// The site-wide FAQ on /faq. Each answer opens with a direct, one-sentence answer and then the
// detail, so it reads well to a person skimming and can be quoted accurately by search and
// answer engines. Every figure comes from site.js, services.js or projects.js.
//
// The shorter FAQ on /services (services.js → faqs) stays as it is; the questions here that
// repeat it reuse the same answer text so the two never contradict each other.
import { faqs as serviceFaqs, services } from './services.js'
import { profile } from './site.js'

const from = (id) => `₹${services.find((s) => s.id === id).from.toLocaleString('en-IN')}`
const reuse = (q) => serviceFaqs.find((f) => f.q === q).a

export const faqGroups = [
  {
    id: 'about',
    title: 'About me',
    items: [
      {
        q: 'Who is Pragnesh Kalotara?',
        a: `Pragnesh Kalotara is an independent full-stack software developer based in Ahmedabad, Gujarat, India. He has ${profile.yearsExperience} years of experience building production software in product companies, has been a team lead since 2025, and builds complete web, mobile, desktop and backend products for his own clients.`,
      },
      {
        q: 'Where is he located?',
        a: 'In Ahmedabad, Gujarat, India (IST, UTC+5:30). He works with clients across Gujarat and India by video call, and remotely with clients abroad.',
      },
      {
        q: 'Is he an independent freelancer or an agency?',
        a: 'An independent developer. There is no agency, sales team or account manager: the person on the first call is the person who writes the code.',
      },
      {
        q: 'Which languages can we talk in?',
        a: `${profile.languages}.`,
      },
      {
        q: 'How do I contact him?',
        a: `By email at ${profile.email}, by phone or WhatsApp on ${profile.phone}, or with the short brief form on the contact page. The first 30-minute call is free.`,
      },
    ],
  },
  {
    id: 'services',
    title: 'What I build',
    items: [
      {
        q: 'Do you develop both websites and mobile apps?',
        a: 'Yes. I build business websites, web applications and SaaS, native Android apps (and React Native apps for Android and iOS), Windows desktop software and the backends behind them.',
      },
      {
        q: 'Can one developer handle frontend, backend and deployment?',
        a: 'Yes. I design the database, write the API, build the screens and deploy to your own cloud, store or office PCs, so one person is accountable from the first call to launch.',
      },
      {
        q: 'Can you build complete custom software for a small business?',
        a: 'Yes. Examples on this site include school management software, pharmacy billing software, a children’s hospital system and a bulk-automation tool for bank staff.',
      },
      {
        q: 'Which technologies do you use?',
        a: 'Mostly React and Next.js for web screens, Node.js with NestJS or Express for APIs, PostgreSQL for data, Kotlin and Jetpack Compose for Android, and Electron or Java for desktop software.',
      },
      {
        q: 'Which industries have you worked with?',
        a: 'Education, healthcare, pharmacy retail, transport and fleet, banking, hospitality, construction materials, heavy engineering, IoT and enterprise security.',
      },
      {
        q: 'Do you add AI to existing software?',
        a: 'Yes, where it saves real time: chat and search over your own documents, document reading and extraction, and automation of repetitive data entry.',
      },
    ],
  },
  {
    id: 'cost',
    title: 'Cost and timelines',
    items: [
      {
        q: 'How much does a website cost in Ahmedabad?',
        a: `With me, a small business website starts at ${from('website')} and usually takes one to three weeks. Catalogues, booking flows and 3D product viewers cost more.`,
      },
      {
        q: 'How much does mobile app development cost?',
        a: `A mobile app starts at ${from('mobile')} for a small first version including its API, and usually takes six to ten weeks.`,
      },
      {
        q: 'How much does a web application or SaaS cost?',
        a: `A first version starts at ${from('web')} and usually takes four to eight weeks. Size, roles, payments and real-time features change the price.`,
      },
      {
        q: 'How much does desktop software cost?',
        a: `Windows desktop software starts at ${from('desktop')}. Billing, stock and offline sync are common in the medium size range.`,
      },
      {
        q: 'How do I get an exact price?',
        a: 'After a free 30-minute call you get a written scope with screens, features, price and dates within 48 hours. The estimator on the pricing page gives a rough figure first.',
      },
      {
        q: 'How do payments work?',
        a: '30% to start, 40% at the halfway demo and 30% on launch. You never pay 100% upfront. Clients outside India can pay in USD or EUR.',
      },
    ],
  },
  {
    id: 'trust',
    title: 'Trust and ownership',
    items: [
      { q: 'How do I know you are not a scam?', a: reuse('How do I know you are not a scam?') },
      { q: 'Who owns the source code?', a: reuse('Who owns the code?') },
      { q: 'What if you get sick or disappear?', a: reuse('What if you get sick or disappear?') },
      {
        q: 'Is a freelancer or a software company better?',
        a: 'For a focused product, an experienced freelancer is usually faster and cheaper because there is no sales or management layer. A company makes more sense when you need several people full time for months. I will tell you honestly if your project is the second kind.',
      },
    ],
  },
  {
    id: 'after',
    title: 'After launch',
    items: [
      { q: 'What happens after launch?', a: reuse('What happens after launch?') },
      {
        q: 'What is included in software maintenance?',
        a: 'Updates of libraries and the platform, backups, monitoring, small changes and fixes. The first 30 days after launch are free; after that a monthly care plan is optional.',
      },
      { q: 'Can you fix or finish an app someone else started?', a: reuse('Can you fix or finish an app someone else started?') },
      { q: 'Do you work with clients outside India?', a: reuse('Do you work with clients outside India?') },
    ],
  },
]

export const allFaqs = faqGroups.flatMap((g) => g.items)
