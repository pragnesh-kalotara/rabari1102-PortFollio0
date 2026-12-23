// The small index of landing pages that the always-loaded parts of the site need (footer,
// home page links, case-study links, page-change curtain). The full page content lives in
// landing.js and is only downloaded when a landing page is opened.
//
// Keep this in step with landing.js; tests/unit/landing.test.mjs fails if the two disagree.
export const landingLinks = [
  { section: 'services', slug: 'website-development', crumb: 'Website development', label: 'Service · Websites', projects: ['president-hotel', 'krishna-stone', 'allmarc'] },
  { section: 'services', slug: '3d-website-development', crumb: '3D websites', label: 'Service · 3D websites', projects: ['allmarc', 'aurra-green', 'president-hotel'] },
  { section: 'services', slug: 'frontend-development', crumb: 'Frontend development', label: 'Service · Frontend', projects: ['allmarc', 'aurra-green', 'vidyalay', 'besecure'] },
  { section: 'services', slug: 'web-application-development', crumb: 'Web app development', label: 'Service · Web apps', projects: ['vidyalay', 'aarav-hospital', 'tripkoz', 'besecure'] },
  { section: 'services', slug: 'saas-development', crumb: 'SaaS development', label: 'Service · SaaS', projects: ['tripkoz', 'bazaartop', 'genzkrp', 'besecure'] },
  { section: 'services', slug: 'mobile-app-development', crumb: 'Mobile app development', label: 'Service · Mobile apps', projects: ['tripkoz', 'vidyalay'] },
  { section: 'services', slug: 'android-app-development', crumb: 'Android app development', label: 'Service · Android apps', projects: ['tripkoz', 'vidyalay'] },
  { section: 'services', slug: 'desktop-software-development', crumb: 'Desktop software', label: 'Service · Desktop software', projects: ['pharmadesk', 'genzkrp', 'telep-ai'] },
  { section: 'services', slug: 'custom-software-development', crumb: 'Custom software', label: 'Service · Custom software', projects: ['vidyalay', 'pharmadesk', 'aarav-hospital', 'genzkrp'] },
  { section: 'services', slug: 'api-development', crumb: 'API & backend', label: 'Service · Backend & APIs', projects: ['tripkoz', 'bazaartop', 'experiments', 'besecure', 'qfact', 'telep-eco'] },
  { section: 'services', slug: 'ai-development', crumb: 'AI & automation', label: 'Service · AI & automation', projects: ['genzkrp', 'experiments', 'velocity', 'telep-ai'] },
  { section: 'services', slug: 'ecommerce-website-development', crumb: 'E-commerce websites', label: 'Service · E-commerce', projects: ['ganga-dairy', 'bazaartop'] },
  { section: 'services', slug: 'appointment-booking-system-development', crumb: 'Booking systems', label: 'Service · Booking systems', projects: ['vedhasaya', 'experiments', 'aarav-hospital'] },
  { section: 'services', slug: 'multilingual-website-development', crumb: 'Multilingual websites', label: 'Service · Multilingual', projects: ['vadwala-dham', 'vidyalay'] },
  { section: 'solutions', slug: 'hospital-management-software', crumb: 'Hospital software', label: 'Solution · Healthcare', projects: ['aarav-hospital', 'vedhasaya', 'hms-enterprise'] },
  { section: 'solutions', slug: 'pharmacy-management-software', crumb: 'Pharmacy software', label: 'Solution · Pharmacy', projects: ['pharmadesk'] },
  { section: 'solutions', slug: 'school-management-software', crumb: 'School software', label: 'Solution · Education', projects: ['vidyalay', 'tripkoz'] },
  { section: 'solutions', slug: 'school-bus-tracking-software', crumb: 'Bus & fleet tracking', label: 'Solution · Transport', projects: ['tripkoz', 'telep-eco'] },
  { section: 'solutions', slug: 'restaurant-pos-software', crumb: 'Restaurant POS', label: 'Solution · Restaurants', projects: ['aapnu-kathiyawad'] },
  { section: 'solutions', slug: 'real-estate-website-development', crumb: 'Real-estate websites', label: 'Solution · Real estate', projects: ['aurra-green', 'allmarc'] },
  { section: 'hire', slug: 'freelance-developer-ahmedabad', crumb: 'Freelance developer in Ahmedabad', label: 'Hire · Ahmedabad & Gujarat', projects: ['vedhasaya', 'aurra-green', 'president-hotel', 'krishna-stone', 'pharmadesk', 'aarav-hospital'] },
  { section: 'hire', slug: 'remote-developer-india', crumb: 'Remote developer from India', label: 'Hire · International', projects: ['tripkoz', 'bazaartop', 'besecure', 'qfact'] },
]

// Set to true in the same commit that publishes the first article (a test checks it).
export const blogLive = false

export const landingPath = (l) => `/${l.section}/${l.slug}`
export const landingsIn = (section) => landingLinks.filter((l) => l.section === section)
export const landingsForProject = (id) => landingLinks.filter((l) => l.projects.includes(id))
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
