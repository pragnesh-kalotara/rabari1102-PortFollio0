import Reveal from './ui/Reveal'
import BriefForm from './contact/BriefForm'
import Channels from './contact/Channels'

// The contact section: the project brief on the left, every direct way to reach me on the right.
// "Jump to brief" links go to #brief.
export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <span className="contact-glow" aria-hidden="true" />
      <div className="container">
        <div className="contact-grid">
          <Reveal className="brief" id="brief" delay={0.05}>
            <BriefForm />
          </Reveal>
          <Channels />
        </div>
      </div>
    </section>
  )
}
