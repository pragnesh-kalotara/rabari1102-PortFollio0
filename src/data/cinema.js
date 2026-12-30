// Words and choices for the cinematic home page. Facts come from the other data files,
// so the scenes never say anything the rest of the site does not back up.
import { experience } from './experience.js'
import { featuredIds, projects } from './projects.js'
import { profile } from './site.js'

export const wordmark = 'PRAGNESH'

// The figure in each scene: a designed, poster-style image of you (transparent WebP in /public/cine).
// Replace any file with a new pose and keep the name; leave a scene out to fall back to profile.cutout.
export const sceneFigures = {
  hero: '/cine/hero.webp',
  universe: '/cine/universe.webp',
  journey: '/cine/journey.webp',
  projects: '/cine/projects.webp',
  finale: '/cine/finale.webp',
}

export const heroCopy = {
  welcome: 'Welcome to my world',
  chipA: 'Full-stack Pragnesh',
  chipB: 'Team lead',
  roles: ['Builder', 'Engineer', 'Team lead'],
  // What a client reads first, next to the button: who I am, what I build and for whom.
  statement: {
    lead: `I’m ${profile.name}, a ${profile.role.toLowerCase()} in ${profile.town}.`,
    text: 'I can build any software, mobile app or website your business needs — restaurants, clinics, schools and pharmacies are examples from my portfolio, not limits. You work directly with me from the first call to launch.',
  },
}

// Scene two: the toolbox. Being here is not an offer: no project uses WordPress, WooCommerce,
// Flutter or React Native, and the service pages say that I do not quote for them (`limits`, landing.js).
// `mark` is the short monogram drawn on the tile, `hue` its glow.
// The first fourteen float as big tiles (on a phone, the first twelve); every name in `toolbelt`
// runs along the floor of the scene, A to Z. Logos come from data/logos.js by name.
export const universeTools = [
  { name: 'NestJS', hue: '#e0234e' },
  { name: 'Python', hue: '#4b8bbe' },
  { name: 'React', hue: '#58c4dc' },
  { name: 'Java', hue: '#f89820' },
  { name: 'Node.js', hue: '#5fa04e' },
  { name: 'Three.js', hue: '#efede6' },
  { name: 'Blender', hue: '#e87d0d' },
  { name: 'Electron', hue: '#9feaf9' },
  { name: 'Next.js', hue: '#efede6' },
  { name: 'WordPress', hue: '#3c9fd6' },
  { name: 'PostgreSQL', hue: '#699eca' },
  { name: 'AWS', hue: '#ff9900' },
  { name: 'TypeScript', hue: '#3178c6' },
  { name: 'Kotlin', hue: '#a97bff' },
]

export const toolbelt = [
  'Android', 'AWS', 'Blender', 'Claude Code', 'Cloudflare', 'CSS', 'Django', 'Docker', 'Electron', 'Express',
  'FastAPI', 'Figma', 'Firebase', 'Flutter', 'Git', 'GitHub Actions', 'Google Cloud', 'Google Gemini', 'GraphQL',
  'GSAP', 'HTML5', 'Java', 'JavaScript', 'Jest', 'Jetpack Compose', 'Kotlin', 'Kubernetes', 'LangChain', 'Laravel',
  'Linux', 'MongoDB', 'MQTT', 'MySQL', 'NestJS', 'Next.js', 'NGINX', 'Node.js', 'PHP', 'PostgreSQL', 'Postman',
  'Prisma', 'Python', 'Razorpay', 'React', 'React Native', 'Redis', 'Redux', 'Sass', 'Socket.io',
  'Spring Boot', 'SQLite', 'Stripe', 'Supabase', 'Swagger', 'Tailwind CSS', 'Three.js', 'TypeScript', 'Vercel',
  'Vite', 'WebGL', 'WooCommerce', 'WordPress',
]

// Scene three: one stop per role, oldest first, then what comes next.
const yearOf = (period) => (period.match(/\d{4}/g) || []).pop()
const stops = [...experience].reverse().map((job) => ({
  year: yearOf(job.period),
  current: job.current,
  company: job.company,
  role: job.role,
  period: job.period.replace(/\s*[–-]\s*/, ' – '),
  location: job.location,
  points: job.highlights.slice(0, 2),
  tech: job.technologies.slice(0, 5),
}))
// Rapidise ran from 2023 into 2025; label it by the year in the middle so no two stops share a year.
if (stops[1]?.year === '2025' && stops[2]?.year === '2025') stops[1].year = '2024'
// Two roles in the same year (a move mid-year): the current one is labelled "Now".
for (let i = 1; i < stops.length; i++) if (stops[i].current && stops[i].year === stops[i - 1].year) stops[i].year = 'Now'

export const journey = [
  ...stops,
  {
    year: 'Next',
    company: 'Freelance, alongside the day job',
    role: 'Products for my own clients',
    period: 'Taking new projects',
    location: 'Ahmedabad · Remote',
    points: [
      'Web apps, Android apps, desktop software and the backends behind them, built end to end by one accountable person.',
      'Fixed quote in writing, a live link every week, and the code in your GitHub from day one.',
    ],
    tech: ['NestJS', 'Next.js', 'Kotlin', 'PostgreSQL', 'Electron'],
  },
]

// Scene four: twelve projects, the featured four first, then a spread across client products,
// websites and team work. Any id that is not in projects.js is skipped; the rest of the list fills up.
const stagePicks = ['aapnu-kathiyawad', 'velocity', 'genzkrp', 'aurra-green', 'bazaartop', 'allmarc', 'besecure', 'kirana-desk']
const stageIds = [...new Set([...featuredIds, ...stagePicks, ...projects.map((p) => p.id)])]
export const stageProjects = stageIds
  .map((id) => projects.find((p) => p.id === id))
  .filter(Boolean)
  .slice(0, 12)

export const finaleCopy = {
  topLeft: ['Ideas', 'Systems', 'Products', 'Real impact'],
  quote: ['Good', 'code', 'ships', 'quietly.'],
  bottomLeft: ['A', 'builder’s', 'world'],
  topRight: ['Same', 'curiosity', 'a sharper', 'tomorrow'],
  bottomRight: ['Design', 'Build', 'Ship', 'Repeat'],
}
