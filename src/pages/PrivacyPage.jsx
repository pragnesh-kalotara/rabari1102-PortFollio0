import { Link } from 'react-router-dom'
import PageHead from '../components/ui/PageHead'
import { profile } from '../data/site'

// Describes what the site actually does. Update it whenever analytics or a new form is added.
export default function PrivacyPage() {
  return (
    <main id="main">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Privacy' }]}
        label="Privacy policy · last updated 4 December 2026"
        title={'Your data, *briefly.*'}
        intro="This site collects as little as possible. Here is exactly what, why and how to have it removed."
      />
      <section className="section prose-section">
        <div className="container prose">
          <h2>Who is responsible</h2>
          <p>
            {profile.name}, an independent software developer in {profile.city}. Contact: <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
          <h2>What is collected</h2>
          <ul>
            <li>
              <strong>The contact form.</strong> Only what you type: your name, how to reach you, the kind of project, budget, timeline and message. It is sent
              either by email through the form service Web3Forms, or, if you choose WhatsApp, it opens WhatsApp with the message written out for you to send.
            </li>
            <li>
              <strong>Email, phone and WhatsApp.</strong> If you contact me directly, I receive what you send through that service.
            </li>
            <li>
              <strong>Your theme choice.</strong> Light or dark is remembered in your own browser (local storage). It never leaves your device.
            </li>
          </ul>
          <p>
            There are no advertising cookies, no tracking pixels and no analytics cookies on this site today. If privacy-friendly analytics is added, this page
            will say so before it goes live.
          </p>
          <h2>Why, and for how long</h2>
          <p>
            Your enquiry is used only to reply to you and, if we work together, to run the project. It is not sold, shared for marketing or added to a mailing
            list. It is kept only as long as needed for that, and you can ask for it to be deleted at any time.
          </p>
          <h2>Services involved</h2>
          <p>
            The site is hosted on Vercel. Form emails pass through Web3Forms; WhatsApp messages through WhatsApp (Meta). Each processes data under its own
            privacy policy.
          </p>
          <h2>Your rights</h2>
          <p>
            You can ask what I hold about you, ask for it to be corrected or deleted, or withdraw consent at any time, by emailing{' '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>. I will act on the request and confirm by email.
          </p>
          <p>
            <Link to="/contact">Back to contact</Link>
          </p>
        </div>
      </section>
    </main>
  )
}
