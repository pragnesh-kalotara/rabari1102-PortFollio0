// The pictures shown when a link to the site is shared (WhatsApp, LinkedIn, X). The pages below
// have a card of their own in public/share; every other page uses /og.jpg.
//
// The cards are drawn from this list, in the site's own type, logo and figures, by
//     npm run share
// Run it after changing a line here and commit the pictures. The file name carries a fingerprint of
// the card's words, so a card can never lag behind them (tests/unit/share.test.mjs) and the apps
// that cached the old picture fetch the new one.
//
//   title   the headline; *asterisks* mark the red word
//   sub     a line under it, for a project whose headline is only its name
//   foot    the small line at the bottom
//   figure  a figure from /public/cine instead of the logo
export const shareCards = {
  '/': { name: 'home', title: 'Freelance *full-stack* developer in Ahmedabad', foot: 'Web · Android · Business software', figure: 'hero' },
  '/hire/freelance-developer-ahmedabad': {
    name: 'hire-ahmedabad',
    title: 'Hire a freelance developer in *Ahmedabad*',
    foot: 'Gujarati · Hindi · English',
    figure: 'finale',
  },
  '/services/website-development': { name: 'websites', title: 'A small site, a catalogue or a *booking* *system?*', foot: 'Business websites' },
  '/services/api-development': { name: 'apis', title: 'Node.js & NestJS *backends,* APIs and integrations', foot: 'Backend development' },
  '/services/appointment-booking-system-development': {
    name: 'booking',
    title: 'Appointment booking that follows your *real* schedule',
    foot: 'Holidays · Breaks · Two people at once',
  },
  '/services/desktop-software-development': {
    name: 'desktop',
    title: 'Windows software for counters and *back* *offices*',
    foot: 'Billing · Stock · Automation',
  },
  '/solutions/school-bus-tracking-software': { name: 'school-bus', title: 'School bus tracking: one app for *drivers* and parents', foot: 'See it in TripKoz' },
  '/solutions/pharmacy-management-software': { name: 'pharmacy', title: 'Pharmacy billing that *catches* expiry early', foot: 'See it in PharmaDesk' },
  '/work/tripkoz': {
    name: 'tripkoz',
    title: '*TripKoz*',
    sub: 'School bus and fleet tracking, with driver and guardian roles in one Android app',
    foot: 'Case study · Solo client project',
  },
  '/work/vedhasaya': {
    name: 'vedhasaya',
    title: '*Vedhasaya*',
    sub: 'Website and appointment booking for a pain and spine clinic in Ahmedabad',
    foot: 'Case study · Solo client project',
  },
  '/work/pharmadesk': {
    name: 'pharmadesk',
    title: '*PharmaDesk*',
    sub: 'GST billing, batch stock and expiry alerts for medical stores',
    foot: 'Case study · Solo client project',
  },
  '/work/kirana-desk': {
    name: 'kirana-desk',
    title: '*Kirana* Desk',
    sub: 'WhatsApp orders, packing and stock for neighbourhood grocery stores',
    foot: 'Case study · My own product',
  },
  '/work/president-hotel': {
    name: 'president-hotel',
    title: 'President *Hotel* & Resort',
    sub: 'One website for a hotel and a resort in Surendranagar',
    foot: 'Case study · Solo client project',
  },
  '/work/krishna-stone': {
    name: 'krishna-stone',
    title: 'Krishna *Stone* Suppliers',
    sub: 'A catalogue website for a stone supplier in Gujarat',
    foot: 'Case study · Solo client project',
  },
  '/work/aurra-green': {
    name: 'aurra-green',
    title: 'Aurra *Green*',
    sub: 'A 3D walkthrough of a tower of flats in Vasna, Ahmedabad',
    foot: 'Case study · Not launched yet',
  },
  '/work/experiments': {
    name: 'experiments',
    title: 'Experiments & *open* *source*',
    sub: 'DataPilot, TelemetryOS and VoxDesk, with public code',
    foot: 'My own builds',
  },
}

// Raise this when the drawing itself changes (scripts/gen-share.mjs).
const DESIGN = 1

// A short fingerprint of the words (FNV-1a). Not for security, only to notice a change.
export function shareFile(card) {
  let h = 0x811c9dc5
  for (const ch of JSON.stringify([DESIGN, card.title, card.sub, card.foot, card.figure])) h = Math.imul(h ^ ch.codePointAt(0), 0x01000193) >>> 0
  return `${card.name}-${h.toString(36)}.jpg`
}

const words = (title) => title.replaceAll('*', '')
const fallback = {
  path: '/og.jpg',
  alt: 'Pragnesh Kalotara, freelance full-stack developer in Ahmedabad: I turn ambitious ideas into real products.',
}

// { path, alt } of the picture for a page.
export function shareImage(path) {
  const card = shareCards[path]
  if (!card) return fallback
  return { path: `/share/${shareFile(card)}`, alt: `${words(card.title)}${card.sub ? `: ${card.sub}` : ''}. Pragnesh Kalotara, Ahmedabad.`.replace('?.', '?') }
}
