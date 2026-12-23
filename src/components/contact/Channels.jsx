import { useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/Icons'
import { availabilityOn, profile } from '../../data/site'
import { copyText } from '../../lib/copy'
import { useClock, useToday } from '../../lib/hooks'

// Every way to reach me without the form. All of them are plain links, so they work in the
// prerendered page; copying the email address is an extra on top.
export default function Channels() {
  const clock = useClock(profile.timezone)
  const availability = availabilityOn(useToday())
  const [copied, setCopied] = useState(false)
  const address = useRef(null)

  const copyEmail = () =>
    copyText(profile.email, (done) => {
      // Where the browser refuses, the address is selected instead, ready to copy by hand.
      if (!done) return window.getSelection()?.selectAllChildren(address.current)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })

  return (
    <Reveal className="channels" delay={0.12}>
      {profile.photo && (
        <div className="me">
          <img src={profile.photo} alt={profile.name} width="64" height="64" loading="lazy" />
          <p>
            <strong>{profile.name}</strong>
            <span>The person who reads this, and replies.</span>
          </p>
        </div>
      )}
      <p className="local-time mono">
        <i className="signal-dot" />
        <span>{clock ? `${clock.time} in Ahmedabad right now (IST, UTC+5:30)` : 'Ahmedabad, India (IST, UTC+5:30)'}</span>
      </p>
      <div className="channel-with-copy">
        <a className="channel" href={`mailto:${profile.email}`} data-spot>
          <span className="channel-icon">
            <Mail size={19} />
          </span>
          <span className="channel-text">
            <small className="mono">Email</small>
            <span ref={address}>{profile.email}</span>
          </span>
        </a>
        <button type="button" className="channel-copy" onClick={copyEmail} aria-label="Copy the email address" title="Copy the email address">
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </button>
        <span className="sr-only" role="status">
          {copied && 'Email address copied'}
        </span>
      </div>
      <a className="channel" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" data-spot>
        <span className="channel-icon">
          <WhatsappIcon width={19} height={19} />
        </span>
        <span className="channel-text">
          <small className="mono">WhatsApp</small>
          {profile.phone}
        </span>
        <ArrowUpRight size={18} />
      </a>
      <a className="channel" href={profile.phoneHref} data-spot>
        <span className="channel-icon">
          <Phone size={19} />
        </span>
        <span className="channel-text">
          <small className="mono">Call</small>
          {profile.phone}
        </span>
        <ArrowUpRight size={18} />
      </a>
      <div className="channel-row">
        <a className="channel is-small" href={profile.linkedin} target="_blank" rel="noreferrer">
          <LinkedinIcon /> LinkedIn
        </a>
        <a className="channel is-small" href={profile.github} target="_blank" rel="noreferrer">
          <GithubIcon /> GitHub
        </a>
        <a className="channel is-small" href={profile.resume} target="_blank" rel="noreferrer">
          <FileText size={18} /> CV
        </a>
      </div>
      <p className="avail">{availability.text}.</p>
    </Reveal>
  )
}
