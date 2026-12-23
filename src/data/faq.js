// The site-wide FAQ on /faq. Each answer opens with a direct, one-sentence answer and then the
// detail, so it reads well to a person skimming and can be quoted accurately by search and
// answer engines. Every figure comes from site.js, services.js or projects.js. Prices are not
// published: every project is quoted after a free call.
//
// The shorter FAQ on /services (services.js → faqs) stays as it is; the questions here that
// repeat it reuse the same answer text so the two never contradict each other.
import { windowsStorage } from './projects.js'
import { faqs as serviceFaqs } from './services.js'
import { profile } from './site.js'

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
        a: 'Yes. I build business websites, web applications and SaaS, native Android apps in Kotlin, iOS apps scoped project by project, progressive web apps (PWA), Windows desktop software and the backends behind them.',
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
        q: 'Does your Windows software work without internet?',
        a: `It depends on the design. ${windowsStorage} If your counter has to keep going through an outage, say so on the first call.`,
      },
      {
        q: 'Do you add AI to existing software?',
        a: 'Yes, where it saves real time: chat and search over your own documents, document reading and extraction, and automation of repetitive data entry.',
      },
      {
        q: 'How do I turn my idea into an app?',
        a: 'Start with a free call where you describe the idea in your own words. I write down the smallest first version worth building (screens, features and dates), you see a live link every week while it is built, and it launches under your own accounts. More features come after real users have tried it.',
      },
      {
        q: 'Should I build for Android or iOS first?',
        a: 'Build first for the phones your users carry. In India that is mostly Android, which is why my mobile portfolio is native Android in Kotlin. If your users are mainly on iPhones, the quote says how iOS will be built, or I suggest an iOS specialist.',
      },
      {
        q: 'Custom software or ready-made software: which is better for my business?',
        a: 'If a ready-made product fits most of your process at a fair yearly price, use it. Custom software pays off when your process is your advantage, when licence fees grow with every user, or when two systems need to talk to each other.',
      },
    ],
  },
  {
    id: 'cost',
    title: 'Cost and timelines',
    items: [
      {
        q: 'How much does it cost to make an app or a website?',
        a: 'Every project is quoted on its own scope. Size, user roles, payments, real-time features and a second mobile platform all change the work involved, so there is no fixed price list.',
      },
      {
        q: 'How long does a project take?',
        a: 'A small business website usually takes one to three weeks, a web application four to eight weeks, and a mobile app with its API six to ten weeks.',
      },
      {
        q: 'Do you charge by the hour?',
        a: 'Not for projects: every project gets a fixed written quote for an agreed scope, paid in three milestones, so the cost does not grow with the hours spent. For ongoing work you can also book me part-time, a set number of hours a week alongside your team, or on a monthly retainer, both agreed in writing.',
      },
      {
        q: 'How do I get a quote?',
        a: 'After a free 30-minute call you get a written scope with screens, features, price and dates within 48 hours.',
      },
      {
        q: 'How do payments work?',
        a: '30% to start, 40% at the halfway demo and 30% on launch. You never pay 100% upfront. Clients outside India can pay in USD or EUR by international bank transfer (SWIFT), PayPal or Payoneer, and US clients get a signed W-8BEN form on request.',
      },
    ],
  },
  {
    id: 'trust',
    title: 'Trust and ownership',
    items: [
      { q: 'How do I know you are not a scam?', a: reuse('How do I know you are not a scam?') },
      { q: 'Who owns the source code?', a: reuse('Who owns the code?') },
      {
        q: 'Will you sign an NDA to protect my idea before I share it?',
        a: 'Yes. If you ask, I sign your non-disclosure agreement (NDA) before you share the details, so you can explain the idea freely on the first call.',
      },
      {
        q: 'Who owns the intellectual property?',
        a: 'You do, for everything made for your project. The code sits in your GitHub from day one, and all intellectual property made for the project (code, designs and content) is assigned to you in writing when the final milestone is paid. That IP assignment is part of the written quote.',
      },
      { q: 'What if you get sick or disappear?', a: reuse('What if you get sick or disappear?') },
      {
        q: 'Is it safe to hire a freelance developer?',
        a: 'It is, if the protections are in place: a written scope, payment in milestones instead of 100% upfront, the code in your own GitHub from day one, and a live link every week. With those, you can stop at any milestone and keep everything you have paid for.',
      },
      {
        q: 'How do I find a good software developer?',
        a: 'Look for work you can check: software you can see working, in a browser or on a call, a work history with dates, and public code. Then talk to them: a good developer asks about your business before talking about technology, and tells you what they would not build.',
      },
      {
        q: 'How do I vet a freelance developer?',
        a: 'Check what can be verified: a dated work history, public code, software shown to you while it runs, and how they answer on a first call. A reliable freelance developer asks about your business before the technology, puts the scope in writing and never asks for 100% upfront.',
      },
      {
        q: 'What should I ask before hiring a developer?',
        a: 'Ask for a written scope listing screens and features, not a single number. Ask who owns the code and the accounts (it should be you), how payment is split (never 100% upfront), and to see something they built working.',
      },
      {
        q: 'Freelancer, agency or software company: which is better?',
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
        q: 'What is included in app maintenance and support?',
        a: 'Updates of libraries and the platform, backups, monitoring, small changes and fixes. The first 30 days after launch are free; after that a monthly care plan is optional.',
      },
      { q: 'Can you fix or take over an existing codebase, finish an unfinished app or rescue a failed project?', a: reuse('Can you fix or finish an app someone else started?') },
      { q: 'Do you work with clients outside India?', a: reuse('Do you work with clients outside India?') },
      {
        q: 'Do you offer a monthly retainer or part-time work?',
        a: 'Yes. After launch, or for a product that is already running, you can book a monthly retainer for ongoing changes and support, or part-time hours each week alongside your own team. Both are agreed in writing, with the hours and the response times stated.',
      },
      {
        q: 'Can you work as a fractional CTO or technical lead?',
        a: 'Yes, part-time, for startups and businesses without a senior engineer: architecture and stack choices, code reviews, guiding other developers, planning releases and talking to vendors on your behalf. It builds on my time as team lead at Binstellar, where I led the team building enterprise platforms.',
      },
      {
        q: 'Do you do DevOps: Docker, CI/CD and cloud setup?',
        a: 'Yes, for products I build or take over: Docker, CI/CD pipelines, deployment on AWS or Vercel, backups, logs and monitoring, all set up in your own accounts. A large Kubernetes estate is better served by a dedicated DevOps team, and I say so.',
      },
    ],
  },
]

export const allFaqs = faqGroups.flatMap((g) => g.items)
