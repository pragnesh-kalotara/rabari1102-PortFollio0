// Every technology of the portfolio, for /technologies.
//
// Where each one was used is not written here: it is read from the `stack` of the projects
// (projects.js) and the `technologies` of the jobs (experience.js). A tool added to a project shows up
// on the page by itself, once its name is known below. tests/unit/technologies.test.mjs fails when a
// project, a job or the home page names a tool that this file does not have.
//
//   name       as the page shows it
//   as         its other spellings in a `stack`; versions ("React 19") need no entry
//   logo       its name in logos.js, when that differs from `name`
//   projects   ids, only for something a project has but does not list in its stack
import { experience } from './experience.js'
import { projects } from './projects.js'

const groups = [
  {
    id: 'web',
    title: 'Web frontend',
    text: 'Websites, dashboards and admin panels, up to 3D scenes in the browser.',
    items: [
      { name: 'React', as: ['React.js'] },
      { name: 'Next.js' },
      { name: 'TypeScript' },
      { name: 'JavaScript', as: ['JavaScript (ES modules)', 'HTML / CSS / JavaScript'] },
      { name: 'HTML & CSS', as: ['HTML', 'CSS', 'HTML/CSS', 'HTML / CSS', 'HTML5'], logo: 'HTML5' },
      { name: 'Tailwind CSS', as: ['Tailwind'] },
      { name: 'Vite' },
      { name: 'Angular' },
      { name: 'TanStack Query' },
      { name: 'Redux Toolkit', as: ['Redux'], logo: 'Redux' },
      { name: 'React Router' },
      { name: 'React Hook Form' },
      { name: 'Radix UI' },
      { name: 'shadcn/ui' },
      { name: 'Material UI' },
      { name: 'PrimeReact' },
      { name: 'Framer Motion', as: ['Motion'] },
      { name: 'Three.js & WebGL', as: ['Three.js', 'WebGL'], logo: 'Three.js' },
      { name: 'GSAP' },
      { name: 'Lenis' },
      { name: 'D3' },
      { name: 'Leaflet' },
      { name: 'html2pdf' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    text: 'Native Android apps, with maps, live location and push notifications.',
    items: [
      { name: 'Android', projects: ['tripkoz', 'vidyalay'] },
      { name: 'Kotlin' },
      { name: 'Jetpack Compose' },
      { name: 'Kotlin Multiplatform', as: ['Kotlin Multiplatform (iOS, in progress)'], projects: ['tripkoz'], logo: 'Kotlin' },
      { name: 'Hilt' },
      { name: 'Retrofit' },
      { name: 'Google Maps SDK', as: ['Google Maps'] },
      { name: 'Firebase Cloud Messaging', as: ['FCM', 'Firebase', 'Firebase / FCM'], logo: 'Firebase' },
      { name: 'Gradle', as: ['15 Gradle modules'] },
      { name: 'Baseline Profiles' },
      { name: 'Maestro' },
    ],
  },
  {
    id: 'desktop',
    title: 'Desktop',
    text: 'Windows software for counters and back offices: billing, printing and Excel work.',
    items: [
      { name: 'Electron', as: ['Electron.js', 'electron-vite'] },
      { name: 'Java' },
      { name: 'Swing & FlatLaf', as: ['FlatLaf'] },
      { name: 'Apache POI' },
      { name: 'JNA' },
      { name: 'Auto-update', projects: ['pharmadesk', 'genzkrp'] },
      { name: 'ESC/POS printing' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & real-time',
    text: 'The core of my work: APIs, queues, live updates and device messages.',
    items: [
      { name: 'Node.js' },
      { name: 'NestJS' },
      { name: 'Express', as: ['Express.js'] },
      { name: 'Hono' },
      { name: 'Socket.io' },
      { name: 'WebSockets' },
      { name: 'BullMQ' },
      { name: 'MQTT', as: ['Socket.io / MQTT'] },
      { name: 'Kafka' },
      { name: 'Swagger & OpenAPI', as: ['Swagger', 'OpenAPI'], logo: 'Swagger' },
      { name: 'Zod' },
      { name: 'express-validator' },
      { name: 'Winston' },
      { name: 'Cheerio' },
      { name: 'sharp' },
    ],
  },
  {
    id: 'security',
    title: 'Sign-in & access',
    text: 'Who may come in, and what each role may see and do.',
    items: [
      { name: 'JWT', as: ['JWT (jose)'] },
      { name: 'OAuth 2.0' },
      { name: 'SAML 2.0' },
      { name: 'RBAC', projects: ['besecure'] },
      { name: 'Better Auth' },
    ],
  },
  {
    id: 'data',
    title: 'Databases & ORMs',
    text: 'PostgreSQL first, and something else when the data asks for it.',
    items: [
      { name: 'PostgreSQL', as: ['SQLite / PostgreSQL', 'SQLite or PostgreSQL'] },
      { name: 'MongoDB' },
      { name: 'MySQL' },
      { name: 'SQLite' },
      { name: 'Redis', as: ['Upstash Redis'] },
      { name: 'TimescaleDB' },
      { name: 'Neon' },
      { name: 'PGlite', as: ['PGlite for tests'] },
      { name: 'Prisma' },
      { name: 'Drizzle ORM', as: ['Drizzle'] },
      { name: 'TypeORM' },
      { name: 'Sequelize' },
      { name: 'Mongoose' },
    ],
  },
  {
    id: 'integrations',
    title: 'Payments & messaging',
    text: 'Online payments, WhatsApp, phone calls and chat tools.',
    items: [
      { name: 'Razorpay', as: ['Razorpay Route', 'Razorpay / Stripe'] },
      { name: 'WhatsApp Cloud API' },
      { name: 'Twilio', as: ['Twilio Voice'] },
      { name: 'Slack API' },
      { name: 'Microsoft Teams', as: ['MS Teams'] },
    ],
  },
  {
    id: 'ai',
    title: 'AI & video',
    text: 'Language models, speech and camera streams, as parts of a product.',
    items: [
      { name: 'OpenAI API', as: ['OpenAI'] },
      { name: 'Claude API', as: ['Claude', 'Claude SDK', 'Anthropic SDK'], logo: 'Claude Code' },
      { name: 'Google Gemini', as: ['Gemini'] },
      { name: 'ElevenLabs' },
      { name: 'Deepgram' },
      { name: 'OpenCV' },
      { name: 'GStreamer' },
      { name: 'RTSP' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & delivery',
    text: 'Where it runs, where its files live and how a new version gets there.',
    items: [
      { name: 'Docker', as: ['Docker Compose'] },
      { name: 'Vercel' },
      { name: 'Render' },
      { name: 'AWS S3', as: ['AWS'], logo: 'AWS' },
      { name: 'S3-compatible storage', as: ['S3 storage'] },
      { name: 'Cloudflare R2', as: ['Cloudflare'], logo: 'Cloudflare' },
      { name: 'Cloudinary' },
      { name: 'Vercel Blob', logo: 'Vercel' },
      { name: 'Caddy' },
      { name: 'GitHub Actions' },
      { name: 'Static sites', as: ['Static export', 'Static hosting', 'custom static generator'] },
      { name: 'npm workspaces' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    text: 'Automatic checks, so that a change does not break what already worked.',
    items: [{ name: 'Playwright' }, { name: 'Vitest' }, { name: 'Supertest' }, { name: 'MSW' }],
  },
]

// Tools without a project or a job on this site to show for them. The page says so, and says that the
// list is not an offer: see `limits` in landing.js. A tool moves up into `groups` with its first project.
export const alsoKnown = [
  { title: 'Web & stores', items: ['Sass', 'GraphQL', 'PHP', 'Laravel', 'WordPress', 'WooCommerce', 'Shopify'] },
  { title: 'Mobile', items: ['React Native', 'Flutter'] },
  { title: 'Backend & data', items: ['Python', 'Django', 'FastAPI', 'Spring Boot', 'Supabase', 'DynamoDB'] },
  { title: 'Cloud & servers', items: ['AWS Lambda', 'AWS SQS', 'AWS SES', 'Google Cloud', 'Kubernetes', 'NGINX', 'Linux'] },
  { title: 'Payments & messages', items: ['Stripe', 'Email & SMS'] },
  { title: 'AI', items: ['LangChain', 'RAG'] },
  { title: 'Everyday tools', items: ['Git', 'Postman', 'Jest', 'Figma', 'Blender'] },
  { title: 'AI in my workflow', items: ['Claude Code', 'Cursor', 'ChatGPT'] },
]

// "React 19" and "Three.js r160" are React and Three.js.
const bare = (name) => name.replace(/ r?\d+(\.\d+)*$/, '')

export const technologies = groups.map((g) => ({
  ...g,
  items: g.items.map(({ name, as = [], logo = name, projects: extra = [] }) => {
    const names = new Set([name, ...as].map(bare))
    const uses = (list) => list.some((t) => names.has(bare(t)))
    return {
      name,
      logo,
      projects: projects.filter((p) => extra.includes(p.id) || uses(Object.values(p.stack).flat())).map(({ id, title }) => ({ id, title })),
      jobs: experience.filter((e) => uses(e.technologies)).map((e) => e.company),
    }
  }),
}))

// Every name the page answers to, for the quick search and the tests.
export const technologyNames = [...groups.flatMap((g) => g.items.flatMap((t) => [t.name, ...(t.as || [])])), ...alsoKnown.flatMap((g) => g.items)]
export const isListed = (name) => technologyNames.some((n) => bare(n) === bare(name))
export const technologyCount = technologies.reduce((n, g) => n + g.items.length, 0)
