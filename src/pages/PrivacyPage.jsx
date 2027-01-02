import { Link } from 'react-router-dom'
import PageHead from '../components/ui/PageHead'
import { PRIVACY_EMAIL, profile } from '../data/site'
import { EMAIL_FORM } from '../lib/brief'
import { ANALYTICS } from '../lib/track'

// Describes what the site actually does. Update it whenever analytics or a new form is added.
export default function PrivacyPage() {
  return (
    <main id="main">
      <PageHead
        crumbs={[{ to: '/', label: 'Home' }, { label: 'Privacy' }]}
        label="Privacy policy · last updated 2 January 2027"
        title={'Your data, *briefly.*'}
        intro="This site collects as little as possible. Here is exactly what, why and how to have it removed."
      />
      <section className="section prose-section">
        <div className="container prose">
          <h2>Who is responsible</h2>
          <p>
            {profile.name}, an independent software developer in {profile.city}. Contact: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
          </p>
          <h2>What is collected</h2>
          <ul>
            <li>
              <strong>The contact form.</strong> Only what you type: your name, how to reach you, the kind of project, timeline and message.{' '}
              {EMAIL_FORM
                ? 'Pressing send delivers it to my inbox by email through the form service Web3Forms.'
                : 'The form itself sends nothing, and this site never receives it. “Continue to WhatsApp” opens WhatsApp with your message as a draft, “Email instead” does the same in your own email app, and “Copy brief” puts it on your clipboard. It reaches me only when you press Send there.'}
            </li>
            <li>
              <strong>WhatsApp and the link that opens it.</strong> WhatsApp is a separate service run by Meta. When you continue with a draft, your message is
              part of the link that opens WhatsApp. If you would rather keep it out of the link, “Copy and open WhatsApp” opens an empty chat for you to paste
              it into. A long message always goes that way.
            </li>
            <li>
              <strong>Email, phone and WhatsApp.</strong> If you contact me directly, I receive what you send through that service.
            </li>
            <li>
              <strong>Small notes in your browser.</strong> After the home page’s opening titles have played once, your browser remembers that for the rest of
              the visit (session storage), so they are not shown again. That note is gone when you close the tab. If your device has animations switched off and
              you choose here whether to play them, your answer is kept until you clear it (local storage). Neither ever leaves your device.
            </li>
          </ul>
          {ANALYTICS ? (
            <p>
              <strong>Visit statistics.</strong> This site uses Vercel Web Analytics, which counts page views and a few anonymous actions (for example “opened a
              case study” or “started the contact form”) without cookies and without identifying you. With each count it records the page you arrived on, never
              your name, email, phone number or what you type. Vercel’s own page counts also note the site that linked here, the country, the browser and the
              kind of device. For the length of your visit, your browser keeps that first page in session storage. There are no advertising cookies or tracking
              pixels.
            </p>
          ) : (
            <p>
              There are no advertising cookies, no tracking pixels and no analytics on this site today. If privacy-friendly analytics is added, this page will
              say so before it goes live.
            </p>
          )}
          <h2>Why, and for how long</h2>
          <p>
            Your enquiry is used only to reply to you and, if we work together, to run the project. It is not sold, shared for marketing or added to a mailing
            list. It is kept only as long as needed for that, and you can ask for it to be deleted at any time.
          </p>
          <h2>Business contacts I approach first</h2>
          <p>
            Sometimes I research a company from its own public website and write to a business email address it publishes (for example a partnerships or hello
            inbox) to offer development services. I record the company name, the published address, the page I found it on, the date, and why I thought the
            offer was relevant.
          </p>
          <p>
            I do this to offer services to businesses that may need them (legitimate interests). I do not buy lists, guess addresses, or add anyone to a mailing
            list. I keep the record only while the approach is live, plus a minimal suppression note if you object, so I do not contact you again.
          </p>
          <p>
            You can object to marketing at any time — reply 'stop' and I will end all marketing to you and suppress the address. You can also ask what I hold
            about you, or ask for it to be corrected or deleted, by emailing <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
          </p>
          <h2>Services involved</h2>
          <p>
            The site is hosted on a server at Hostinger.{' '}
            {EMAIL_FORM
              ? 'Form emails pass through Web3Forms; messages you send on WhatsApp pass through WhatsApp (Meta).'
              : 'Messages you send on WhatsApp pass through WhatsApp (Meta); emails through your own email provider.'}{' '}
            Each processes data under its own privacy policy.
          </p>
          <h2>Your rights</h2>
          <p>
            You can ask what I hold about you, ask for it to be corrected or deleted, or withdraw consent at any time, by emailing{' '}
            <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. I will act on the request and confirm by email.
          </p>
          <p>
            <Link to="/contact">Back to contact</Link>
          </p>
        </div>
      </section>
    </main>
  )
}
