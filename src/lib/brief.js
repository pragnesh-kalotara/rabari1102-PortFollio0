import { profile } from '../data/site.js'

// Carries a short note from a service page or a case study to the contact form. It stays in this
// tab's memory and never goes into a URL. The form picks it up once, when it mounts or is on screen.
//   from     the path of the page it started on
//   type     the project type to preselect, from a service page (TYPES below)
//   about    the service it is about, from a service page
//   project  a project's id, from a case study: the form looks up what to call it
let pending = null
const listeners = new Set()

export function setPendingBrief(brief) {
  pending = brief
  listeners.forEach((fn) => fn())
}

export function takePendingBrief() {
  const b = pending
  pending = null
  return b
}

export function onPendingBrief(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

// ── Form rules, shared by the form and its unit tests ───────────────────────
export const TYPES = ['Website', 'Web app / SaaS', 'Mobile app', 'Desktop software', 'API / backend', 'AI feature', 'Not sure yet']
export const TIMELINES = ['As soon as possible', 'Within 1–3 months', '3 months or later', 'Just exploring']
export const LIMITS = { name: 80, reach: 120, message: 3000 }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// A phone / WhatsApp number: optional +, then 7 to 15 digits in any script, with the spaces, dots,
// dashes, slashes and brackets people write numbers with around the world.
const PHONE = /^\+?[\p{Nd}\s().\-\u2010-\u2015/]+$/u
// Numbers copied out of WhatsApp or a contacts app often carry invisible direction marks.
const tidy = (v) =>
  v
    .normalize('NFKC')
    .replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '')
    .trim()

export const isEmail = (v) => EMAIL.test(tidy(v))
export const isPhone = (v) => {
  const number = tidy(v)
  const digits = number.match(/\p{Nd}/gu)?.length ?? 0
  return PHONE.test(number) && digits >= 7 && digits <= 15
}

// Returns a map of field → message. An empty object means the form can be sent.
export function validateBrief(form) {
  const errors = {}
  const name = form.name.trim()
  const reach = form.reach.trim()
  const message = form.message.trim()

  if (!name) errors.name = 'Please tell me your name.'
  else if (name.length > LIMITS.name) errors.name = `Keep the name under ${LIMITS.name} characters.`

  if (!reach) errors.reach = 'I need an email address or a WhatsApp number to reply to.'
  else if (!isEmail(reach) && !isPhone(reach)) errors.reach = 'That does not look like an email address or a phone number.'

  if (!message) errors.message = 'A line or two about the idea is enough to start.'
  else if (message.length < 10) errors.message = 'Tell me a little more, a sentence is fine.'
  else if (message.length > LIMITS.message) errors.message = `Keep it under ${LIMITS.message} characters. We can cover the rest on a call.`

  return errors
}

// ── The brief as text, and where it can go ──────────────────────────────────
// One plain message, the same in WhatsApp, in an email and on the clipboard. Lines the visitor
// left empty are left out. `about` is the service or project page the enquiry started from.
export function briefText({ name = '', reach = '', type = '', timeline = '', message = '' }, about = '') {
  const facts = [
    name.trim() && `Hi Pragnesh, I'm ${name.trim()}.`,
    about && `About: ${about}`,
    type && `Project: ${type}`,
    timeline && `Timeline: ${timeline}`,
    reach.trim() && `Reach me at: ${reach.trim()}`,
  ]
  // Half of an emoji (a text cut off in the middle of one) cannot go into a link.
  return [facts.filter(Boolean).join('\n'), message.trim()]
    .filter(Boolean)
    .join('\n\n')
    .replace(/[\uD800-\uDFFF]/gu, '')
}

export const chatLink = (text = '') => `https://wa.me/${profile.whatsapp}${text && `?text=${encodeURIComponent(text)}`}`
export const mailLink = (text = '') =>
  `mailto:${profile.email}?subject=${encodeURIComponent('Project enquiry')}${text && `&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`}`

// A link that carries the message can only be so long. Chrome on Windows does not hand an app a
// link over 2,048 characters, and web servers commonly refuse one over 8,000; a phone passes it to
// the app directly. Letters outside the Latin alphabet count nine times each (a Gujarati sentence
// is a long link), so the limit is on the finished link. Longer briefs are copied and pasted.
export const LINK_LIMIT = { mouse: 2000, touch: 6000 }
export const fitsInLink = (link, touch) => link.length <= (touch ? LINK_LIMIT.touch : LINK_LIMIT.mouse)

// Whether this build sends the contact form by email (VITE_WEB3FORMS_KEY set at build time) or
// hands it to WhatsApp. Read by the privacy page so it always describes what the form really does.
export const FORM_KEY = import.meta.env?.VITE_WEB3FORMS_KEY
export const EMAIL_FORM = Boolean(FORM_KEY)
