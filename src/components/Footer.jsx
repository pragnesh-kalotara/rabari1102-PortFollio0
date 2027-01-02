import { Link, useLocation } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Kinetic from './fx/Kinetic'
import { MotionSwitch } from './fx/MotionOffer'
import { WhatsappIcon } from './ui/Icons'
import { emailFor, profile } from '../data/site'
import { useClock, useToday } from '../lib/hooks'
import { blogLive, landingPath, landingsIn } from '../data/landing-links'

// A plain index of every service, industry and hiring page, so each is linked from every page
// (no orphans) with its own descriptive anchor text.
const index = [
  { title: 'Services', links: landingsIn('services').map((l) => ({ to: landingPath(l), label: l.crumb })) },
  {
    title: 'Industries',
    links: [...landingsIn('solutions').map((l) => ({ to: landingPath(l), label: l.crumb })), { to: '/solutions', label: 'All industries' }],
  },
  {
    title: 'Hire & info',
    links: [
      ...landingsIn('hire').map((l) => ({ to: landingPath(l), label: l.crumb })),
      { to: '/faq', label: 'FAQ' },
      ...(blogLive ? [{ to: '/blog', label: 'Blog' }] : []),
      { to: '/privacy', label: 'Privacy policy' },
    ],
  },
]

const cols = [
  {
    title: 'Site',
    links: [
      { to: '/work', label: 'Work' },
      { to: '/services', label: 'Services' },
      { to: '/technologies', label: 'Technologies' },
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Check me',
    links: [
      { href: profile.linkedin, label: 'LinkedIn' },
      { href: profile.github, label: 'GitHub' },
    ],
  },
  {
    title: 'Reach me',
    links: [
      { href: `https://wa.me/${profile.whatsapp}`, label: 'WhatsApp' },
      { href: profile.phoneHref, label: profile.phone, same: true },
      { email: true, label: 'Email', same: true },
    ],
  },
]

// The last page of the edition: one more invitation in the biggest type on the site, the email
// address as a link you cannot miss, then the links and the small print. (The giant name
// wordmark belongs to the home page's opening only; the inner pages do not repeat it.)
export default function Footer() {
  const clock = useClock(profile.timezone)
  const today = useToday()
  // The home page and /contact already end on the contact form, so the invitation is not repeated.
  const { pathname } = useLocation()
  const email = emailFor(pathname)
  const invite = pathname !== '/' && pathname !== '/contact'
  return (
    <footer className="footer">
      <div className="container">
        {invite && (
          <div className="footer-cta">
            <p className="section-label mono">
              <span className="sl-rule" aria-hidden="true" />
              Next step
            </p>
            <Kinetic as="h2" text={'Have a product in mind?\n*Let’s* *build* *it.*'} className="footer-title" />
            <div className="footer-reach">
              <a href={`mailto:${email}`} className="footer-mail" data-cursor="Write">
                {email}
                <ArrowUpRight size={34} strokeWidth={1.2} aria-hidden="true" />
              </a>
              <div className="footer-btns">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  Send a brief <ArrowUpRight size={18} />
                </Link>
                <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-ghost btn-lg">
                  <WhatsappIcon width={18} height={18} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="footer-mid">
          <p className="footer-line">One senior engineer in {profile.city.split(',')[0]}. Fixed quotes, weekly demos, and the code is yours.</p>
          <nav className="footer-cols" aria-label="Footer">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="mono">{c.title}</p>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        <Link to={l.to}>{l.label}</Link>
                      ) : (
                        <a href={l.email ? `mailto:${email}` : l.href} {...(l.same ? {} : { target: '_blank', rel: 'noreferrer' })}>
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <nav className="footer-index" aria-label="All services and industries">
          {index.map((c) => (
            <div key={c.title}>
              <p className="mono">{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="container footer-bottom mono">
        <span>
          © {today.slice(0, 4)} {profile.name}
        </span>
        <span>
          {profile.city}
          {clock && ` · ${clock.time} IST`}
        </span>
        <MotionSwitch className="footer-up" />
        <button className="footer-up" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  )
}
