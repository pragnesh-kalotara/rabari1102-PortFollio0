// The small index of landing pages that the always-loaded parts of the site need (footer,
// home page links, case-study links, page-change curtain). The full page content lives in
// landing.js and is only downloaded when a landing page is opened.
//
// `about` is the first sentence of the page's intro, for the list on /services.
//
// Keep this in step with landing.js; tests/unit/landing.test.mjs fails if the two disagree.
export const landingLinks = [
  { section: 'services', slug: 'website-development', crumb: 'Website development', label: 'Service · Websites', projects: ['president-hotel', 'krishna-stone', 'allmarc'],
    about: 'A small company site, a product catalogue and a booking system are three different jobs, and all three get called “a website”.' },
  { section: 'services', slug: '3d-website-development', crumb: '3D websites', label: 'Service · 3D websites', projects: ['allmarc', 'aurra-green', 'president-hotel'],
    about: 'A 3D model a buyer can turn around says more than ten photos.' },
  { section: 'services', slug: 'frontend-development', crumb: 'Frontend development', label: 'Service · Frontend', projects: ['allmarc', 'aurra-green', 'vidyalay', 'besecure'],
    about: 'React and Next.js interfaces for products that already have a backend, or are getting one: admin dashboards, customer portals, fast static sites and interactive 3D.' },
  { section: 'services', slug: 'web-application-development', crumb: 'Web app development', label: 'Service · Web apps', projects: ['vidyalay', 'aarav-hospital', 'tripkoz', 'besecure'],
    about: 'Dashboards, portals, booking systems and internal tools: the software a school, clinic or operations team opens every morning.' },
  { section: 'services', slug: 'saas-development', crumb: 'SaaS development', label: 'Service · SaaS', projects: ['tripkoz', 'bazaartop', 'genzkrp', 'besecure'],
    about: 'MVP development for startups, and multi-tenant SaaS with organisations, plans, subscriptions and billing, plus the admin you need to run it.' },
  { section: 'services', slug: 'mobile-app-development', crumb: 'Mobile app development', label: 'Service · Mobile apps', projects: ['tripkoz', 'vidyalay'],
    about: 'Apps for drivers, parents, field staff and customers, with live location, push notifications and the backend that feeds them.' },
  { section: 'services', slug: 'android-app-development', crumb: 'Android app development', label: 'Service · Android apps', projects: ['tripkoz', 'vidyalay'],
    about: 'For apps that need the phone itself: GPS, maps, push notifications and quick screens for people working on the move.' },
  { section: 'services', slug: 'desktop-software-development', crumb: 'Desktop software', label: 'Service · Desktop software', projects: ['pharmadesk', 'genzkrp', 'telep-ai'],
    about: 'Windows apps for counters, clinics and back offices: billing, stock, reports and automation.' },
  { section: 'services', slug: 'custom-software-development', crumb: 'Custom software', label: 'Service · Custom software', projects: ['vidyalay', 'pharmadesk', 'aarav-hospital', 'genzkrp'],
    about: 'When ready-made software forces you to change your process, custom software changes to fit it.' },
  { section: 'services', slug: 'api-development', crumb: 'API & backend', label: 'Service · Backend & APIs', projects: ['tripkoz', 'bazaartop', 'kirana-desk', 'experiments', 'besecure', 'telep-eco'],
    about: 'APIs, access control, background jobs, and the links between your software and everyone else’s: payments, WhatsApp, voice calls and devices.' },
  { section: 'services', slug: 'ai-development', crumb: 'AI & automation', label: 'Service · AI & automation', projects: ['genzkrp', 'kirana-desk', 'experiments', 'velocity', 'telep-ai'],
    about: 'Most of the value is in the boring part: the clicks and copy-paste your staff repeat hundreds of times a day.' },
  { section: 'services', slug: 'ecommerce-website-development', crumb: 'E-commerce websites', label: 'Service · E-commerce', projects: ['ganga-dairy', 'bazaartop'],
    about: 'For brands that sell through marketplaces, Instagram or WhatsApp and want a store of their own: products, cart, checkout, order tracking and a back office for stock, without handing a cut of every order to a marketplace.' },
  { section: 'services', slug: 'appointment-booking-system-development', crumb: 'Booking systems', label: 'Service · Booking systems', projects: ['vedhasaya', 'experiments', 'aarav-hospital'],
    about: 'For clinics, doctors, consultants, salons, coaches and co-working spaces that take bookings by phone and keep the diary on paper.' },
  { section: 'services', slug: 'multilingual-website-development', crumb: 'Multilingual websites', label: 'Service · Multilingual', projects: ['vadwala-dham', 'vidyalay'],
    about: 'For temples, trusts, schools and businesses whose readers prefer Gujarati, Hindi or another language, with English alongside, and every language editable by your own team.' },
  { section: 'solutions', slug: 'hospital-management-software', crumb: 'Hospital software', label: 'Solution · Healthcare', projects: ['aarav-hospital', 'vedhasaya', 'hms-enterprise'],
    about: 'Reception, doctor screens, prescriptions, beds and follow-ups in one fast app that non-technical staff can use on a busy morning.' },
  { section: 'solutions', slug: 'pharmacy-management-software', crumb: 'Pharmacy software', label: 'Solution · Pharmacy', projects: ['pharmadesk'],
    about: 'Fast GST billing at the counter, batch-wise stock, expiry alerts before stock goes bad and the registers the drug inspector asks for, in a Windows app for the counter PC.' },
  { section: 'solutions', slug: 'school-management-software', crumb: 'School software', label: 'Solution · Education', projects: ['vidyalay', 'tripkoz'],
    about: 'Admissions, attendance, fees, exams, timetable, library, transport and parent communication, with one login for the whole school and an app for teachers and parents that is in development.' },
  { section: 'solutions', slug: 'school-bus-tracking-software', crumb: 'Bus & fleet tracking', label: 'Solution · Transport', projects: ['tripkoz', 'telep-eco'],
    about: 'Transport software for schools and fleets: route and stop planning for the office, a checklist and passenger list for the driver, and a live map with arrival times and boarding alerts for parents.' },
  { section: 'solutions', slug: 'restaurant-pos-software', crumb: 'Restaurant POS', label: 'Solution · Restaurants', projects: ['aapnu-kathiyawad'],
    about: 'Table billing, kitchen tickets, QR ordering and GST bills in one browser app that runs on the phones, tablets and PCs already in the restaurant.' },
  { section: 'solutions', slug: 'real-estate-website-development', crumb: 'Real-estate websites', label: 'Solution · Real estate', projects: ['aurra-green', 'allmarc'],
    about: 'For builders and property developers launching a residential project, in Gujarat or abroad, who want buyers to walk through a home online before they visit.' },
  { section: 'hire', slug: 'freelance-developer-ahmedabad', crumb: 'Freelance developer in Ahmedabad', label: 'Hire · Ahmedabad & Gujarat', projects: ['vedhasaya', 'aurra-green', 'president-hotel', 'krishna-stone', 'pharmadesk', 'aarav-hospital'],
    about: 'Work directly with a freelance full stack developer in Ahmedabad: one accountable person for businesses here, in Gandhinagar and in the rest of Gujarat.' },
  { section: 'hire', slug: 'remote-developer-india', crumb: 'Remote developer from India', label: 'Hire · International', projects: ['tripkoz', 'bazaartop', 'kirana-desk', 'besecure'],
    about: 'For founders and businesses in the UK, Europe, the US, the Middle East and Australia who want senior full-stack work from one person they can talk to directly.' },
]

// Set to true in the same commit that publishes the first article (a test checks it).
export const blogLive = false

export const landingPath = (l) => `/${l.section}/${l.slug}`
export const landingsIn = (section) => landingLinks.filter((l) => l.section === section)
export const landingsForProject = (id) => landingLinks.filter((l) => l.projects.includes(id))
// On a case study a link may use its own words instead of the page's short name.
const caseWords = {
  'aapnu-kathiyawad': { 'restaurant-pos-software': 'Restaurant POS software developer in Ahmedabad' },
  pharmadesk: { 'pharmacy-management-software': 'Pharmacy billing software for Gujarat medical stores' },
  vedhasaya: { 'appointment-booking-system-development': 'Clinic booking system developer in India' },
  'aarav-hospital': { 'appointment-booking-system-development': 'Clinic booking system developer in India' },
  vidyalay: { 'school-management-software': 'School management software developer in India' },
  tripkoz: {
    'school-management-software': 'School management software developer in India',
    'android-app-development': 'Android app developer in Ahmedabad',
  },
}
export const caseLinkText = (id, l) => caseWords[id]?.[l.slug] || l.crumb
export const findLink = (path) => landingLinks.find((l) => landingPath(l) === path)

// The service on /services that each landing page expands on (by services.js id).
export const serviceLanding = {
  web: '/services/web-application-development',
  mobile: '/services/mobile-app-development',
  desktop: '/services/desktop-software-development',
  website: '/services/website-development',
  backend: '/services/api-development',
  ai: '/services/ai-development',
}
