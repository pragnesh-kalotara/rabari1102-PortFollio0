// Everything personal lives here, so updating the site never means hunting through components.
import { portfolioStats } from './projects.js'
import { experienceYears } from './experience.js'
import { BUILD_DAY, dayInIndia } from '../lib/today.js'

// Years of production experience: the employment periods in experience.js, merged so overlaps
// are not counted twice and gaps are not counted at all, up to the day the site is built.
// Rounded down to one decimal, so it never overstates. Pages, structured data and llms.txt all take
// this one value, and an open page keeps it, so no two places can show a different figure.
const years = String(experienceYears(Date.parse(BUILD_DAY)))

// One number for calls and WhatsApp. Both links below are made from it, so they cannot disagree.
const PHONE = '+91 74360 61528'
const digits = PHONE.replace(/\D/g, '')

// The one production address of the site. The host redirects https://thepragnesh.in to it, so
// every canonical tag, sitemap entry, robots.txt line, Open Graph URL, structured-data URL / @id
// and llms.txt link is built from this value (src/seo/routes.js, scripts/gen-sitemap.mjs).
// Change it here and nowhere else.
export const SITE_URL = 'https://www.thepragnesh.in'
export const profile = {
  name: 'Pragnesh Kalotara',
  short: 'Pragnesh',
  role: 'Freelance full-stack developer',
  // The professional title in structured data (schema.org Person jobTitle).
  jobTitle: 'Freelance Full-Stack Developer and Software Engineer',
  town: 'Ahmedabad',
  city: 'Ahmedabad, India',
  timezone: 'Asia/Kolkata',
  languages: 'English, Hindi and Gujarati',
  yearsExperience: years,
  email: 'pkb110201@gmail.com',
  phone: PHONE,
  phoneHref: `tel:+${digits}`,
  // WhatsApp uses the same number. Put another one here (digits only, with the country code) if
  // that ever changes.
  whatsapp: digits,
  github: 'https://github.com/pragnesh-kalotara',
  linkedin: 'https://www.linkedin.com/in/pragnesh-kalotara/',
  // Availability: the note in the opening, beside the contact form, on the local hiring page and in
  // llms.txt. It is shown while `available` is true; set that to false and `availabilityLater` takes
  // its place. This line names no month, so it has no end date. For a line that does ("2 projects for
  // March"), write its last day into `availableUntil` (YYYY-MM-DD, a day in India): after that day
  // `availabilityLater` takes over by itself.
  availability: 'Available for new projects — free 30-minute call, reply within 24 hours',
  available: true,
  availableUntil: '',
  availabilityLater: 'Ask me for the next start date',
  // Optional: a real photo of you (put the file in /public and set e.g. '/pragnesh.jpg').
  // A face is the single strongest trust signal on a freelancer site. Leave '' to hide it.
  photo: '',
  // Optional: a full-length cut-out of you (PNG with a transparent background, in /public, e.g.
  // '/pragnesh-cutout.png'). It replaces the drawn silhouette in every scene of the home page.
  cutout: '/pragnesh-cutout.webp',
  // A square head-and-shoulders crop of the same photo, for structured data and profile cards.
  portrait: '/pragnesh-kalotara.jpg',
}

// The email address shown on a page. The privacy page has its own, for data requests and objections,
// in its text and in the menu and footer around it; every other page shows `profile.email`.
export const PRIVACY_EMAIL = 'hello@thepragnesh.in'
export const emailFor = (path) => (path === '/privacy' ? PRIVACY_EMAIL : profile.email)

// What the site says about taking on work on a day in India ('YYYY-MM-DD'). Components pass
// useToday() (src/lib/hooks.js), so a note with an end date changes on the right day without a new
// build. `note` is only for the tests.
export function availabilityOn(day = BUILD_DAY, note = profile) {
  const open = Boolean(note.available && note.availability && (!note.availableUntil || day <= note.availableUntil))
  return { open, text: open ? note.availability : note.availabilityLater }
}
export const isAvailable = (now = Date.now()) => availabilityOn(dayInIndia(now)).open

// The hero. Wrap the accent words in *asterisks*; "\n" starts a new line on wide screens.
export const hero = {
  // The page's H1: what I do and where, in the words people search with. The big sentence below it
  // is the creative tagline and is deliberately not the H1.
  h1: 'Freelance full-stack, web & app developer in Ahmedabad, Gujarat',
  title: 'I turn ambitious\nideas into\n*real* *products.*',
  sub: 'Web applications, Android apps, desktop software and the backends behind them. I design, build and launch the whole product myself, so one person is accountable from the first call to the day it goes live.',
}

// The credibility strip under the hero. Every number here comes from the project and
// experience data below it in this folder. Only keep figures you can back up on a call.
export const heroFacts = [
  { value: String(portfolioStats().entries), label: 'portfolio entries across web, mobile and desktop' },
  { value: `${years} yrs`, label: 'building production software, team lead since 2025' },
  { value: '6', label: 'developers led across backend, frontend and mobile' },
  { value: '5,000+', label: 'live IoT devices on a platform I architected' },
]

// The short biography. Plain facts only: who, what, how. Used on the home page and /about.
export const about = {
  lead: 'I am Pragnesh, a full-stack developer in Ahmedabad who builds the whole product, not one slice of it.',
  paragraphs: [
    `I have spent ${years} years building production software inside product companies, as a team lead since 2025, and I build complete products for my own clients.`,
    'My core is backend engineering: APIs, access control, real-time systems and the data behind them, mostly in Node.js, NestJS and PostgreSQL. Around that core I build the parts people actually touch: React and Next.js web apps, native Android apps in Kotlin, and Windows desktop software.',
    'Most of what I build is operations software, the system a school, a clinic, a pharmacy or a bank branch runs on every day. It has to be fast, hard to break and easy for non-technical staff to use.',
    'I work in the open. You get a fixed written quote, a live link every week and the code in your own GitHub from day one. I use AI tools to get through boilerplate faster, and I read every line before it ships.',
  ],
  facts: [
    { k: 'Based in', v: 'Ahmedabad, India (IST, UTC+5:30)' },
    { k: 'Works with', v: 'Clients in India and abroad' },
    { k: 'Languages', v: 'English, Hindi, Gujarati' },
    { k: 'Invoices in', v: 'INR, USD or EUR' },
  ],
}

// The three promises under the hero buttons. Each one is repeated, with detail, further down the page.
export const heroPromises = ['Fixed quote, in writing', 'Pay in 3 milestones', 'Code in your GitHub from day one']

export const marqueeWords = [
  'React', 'Next.js', 'Node.js', 'NestJS', 'TypeScript', 'Kotlin', 'Jetpack Compose', 'Electron',
  'Java', 'PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Drizzle', 'Socket.io', 'MQTT', 'Three.js',
  'GSAP', 'Docker', 'AWS', 'Vercel', 'Razorpay', 'Twilio', 'OpenAI', 'Gemini', 'Claude',
]

// ── "Don't trust me. Verify me." ─────────────────────────────────────────────
// Things a stranger can check on their own, without taking my word for anything.
// Where each one leads is in `verifyLinks` below, by `key`.
export const verifyChecks = [
  {
    key: 'linkedin',
    title: 'My work history, with dates',
    text: 'Five companies since January 2023, as a team lead since 2025. Colleagues and employers are right there to ask.',
    cta: 'Open LinkedIn',
  },
  {
    key: 'github',
    title: 'My code, in public',
    text: 'A real GitHub profile you can browse: repositories, commits, activity.',
    cta: 'Open GitHub',
  },
  {
    key: 'phone',
    title: 'A phone number that I answer',
    text: 'Call or WhatsApp. Same number, same person, no call centre in between.',
    cta: 'Call or WhatsApp',
  },
  {
    key: 'call',
    title: 'My face, before any money',
    text: 'The first 30 minutes are a free video call. You see who you are hiring and I walk you through a product I have shipped.',
    cta: 'Ask for a call',
  },
]

export const verifyLinks = {
  linkedin: profile.linkedin,
  github: profile.github,
  phone: `https://wa.me/${profile.whatsapp}`,
  call: '/contact',
}

// How the client is protected once work starts. Every line here is a promise made elsewhere on
// the site too (process, payment split, FAQ), so keep them in sync if you change one.
export const protections = [
  {
    icon: 'split',
    title: 'Never 100% upfront',
    text: '30% to start, 40% at the halfway demo, 30% on launch. You only pay the next part after you have seen the last one working.',
  },
  {
    icon: 'git',
    title: 'Code in your GitHub from day one',
    text: 'Every commit lands in a repository you own. If I vanished tomorrow, another developer could open the README and carry on.',
  },
  {
    icon: 'key',
    title: 'Every account in your name',
    text: 'Servers, domain, Play Store, payment gateway. I work inside your accounts, I never hold your product hostage.',
  },
  {
    icon: 'demo',
    title: 'A live link, every week',
    text: 'You click through real, working software each week. No slides, no "it works on my machine".',
  },
  {
    icon: 'doc',
    title: 'A fixed quote, in writing',
    text: 'Scope, screens, price and dates on paper within 48 hours of our call. No hourly meter running in the background.',
  },
  {
    icon: 'fix',
    title: '30 days of free fixes',
    text: 'Anything that breaks in the first month after launch is on me.',
  },
]

// Real client words only. Add entries like the commented example and the section appears by itself.
// Never invent these: one made-up quote costs more trust than an empty wall.
export const testimonials = [
  // { quote: '…', name: 'Full name', role: 'Principal, XYZ School', project: 'vidyalay', link: 'https://…' },
]
