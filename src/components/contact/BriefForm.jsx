import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Copy, Send } from 'lucide-react'
import Magnetic from '../fx/Magnetic'
import { WhatsappIcon } from '../ui/Icons'
import { caseAction, getProject } from '../../data/projects'
import { profile } from '../../data/site'
import {
  EMAIL_FORM,
  FORM_KEY,
  LIMITS,
  TIMELINES,
  TYPES,
  briefText,
  chatLink,
  fitsInLink,
  mailLink,
  onPendingBrief,
  takePendingBrief,
  validateBrief,
} from '../../lib/brief'
import { copyText } from '../../lib/copy'
import { useHydrated, useMediaQuery } from '../../lib/hooks'
import { track } from '../../lib/track'

const EMPTY = { name: '', reach: '', type: '', timeline: '', message: '' }

function Chips({ id, label, options, value, onPick }) {
  return (
    <div className="field needs-form">
      <span className="mono" id={id}>
        {label} <i>optional</i>
      </span>
      <div className="choice-row" role="group" aria-labelledby={id}>
        {options.map((o) => (
          <button
            type="button"
            key={o}
            className={`choice is-sm ${value === o ? 'is-on' : ''}`}
            onClick={() => onPick(value === o ? '' : o)}
            aria-pressed={value === o}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

// The project brief. It is written here and handed over as one plain message: to WhatsApp or an
// email app as a draft, or to the clipboard. This site never receives it, and nothing here says
// that a message was sent unless a form service has confirmed it.
//
// Two things keep a brief out of the address bar. method="dialog" gives the browser nowhere to
// submit the form to, and every field stays switched off until React has attached the handlers
// (useHydrated), so an early click or a failed script can only leave the direct links in the first
// lines of the form, which work without any of this.
export default function BriefForm() {
  const ready = useHydrated()
  const touch = useMediaQuery('(hover: none) and (pointer: coarse)')
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  // null | invalid | draft | pasted | copied | mail | mail-pasted | manual | sending | ok | err
  const [status, setStatus] = useState(null)
  const [trap, setTrap] = useState('') // honeypot: real people never see or fill this
  // Where the enquiry started ("Discuss your project" on a service page), if anywhere.
  const [origin, setOrigin] = useState({ about: '', from: undefined })
  const started = useRef(false)
  const busy = useRef(false)
  const formRef = useRef(null)
  const statusRef = useRef(null)

  // What just happened is said below the buttons; on a small screen that may be out of sight.
  // (When something is missing, the visitor is taken to the field instead.)
  useEffect(() => {
    if (status && status !== 'invalid') statusRef.current?.scrollIntoView({ block: 'nearest' })
  }, [status])

  // A note sent over from a service page lands here, whichever page it was started on.
  useEffect(() => {
    const apply = () => {
      const b = takePendingBrief()
      if (!b) return
      setForm((f) => ({ ...f, type: b.type ?? f.type, message: b.brief ?? f.message }))
      // A case study sends its id and nothing else; an id that is not in projects.js says nothing.
      const project = b.project && getProject(b.project)
      const about = project ? caseAction(project).about : b.about
      if (about) setOrigin({ about, from: b.from })
    }
    apply()
    return onPendingBrief(apply)
  }, [])

  const text = briefText(form, origin.about)
  const inLink = fitsInLink(chatLink(text), touch)
  const event = (name) => track(name, { from: origin.from })

  // contact_started fires once, on the first thing typed or picked, never with what was typed.
  const set = (k) => (e) => {
    if (!started.current) {
      started.current = true
      event('contact_started')
    }
    const v = e?.target ? e.target.value : e
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  // Shows what is missing and takes the visitor straight to the first of it.
  const refuse = (found) => {
    setErrors(found)
    setStatus('invalid')
    formRef.current?.querySelector(`#brief-${Object.keys(found)[0]}`)?.focus()
  }
  const complete = () => {
    const found = validateBrief(form)
    if (Object.keys(found).length) {
      refuse(found)
      return false
    }
    setErrors({})
    return !trap // a bot filled the hidden field: stop without a word
  }

  const openChat = (message) => window.open(chatLink(message), '_blank', 'noopener')

  // Copies the brief and says so, then opens the place to paste it, if there is one.
  const copyThen = (said, open) =>
    copyText(text, (copied) => {
      setStatus(copied ? said : 'manual')
      if (!copied) return
      event('brief_copied')
      open?.()
    })

  // Copying alone needs something to copy and nothing else: where it goes is the visitor's choice.
  const copyBrief = () => (form.message.trim() ? copyThen('copied') : refuse({ message: validateBrief(form).message }))
  // An empty chat opens, so the words stay out of the link.
  const copyAndOpen = () => complete() && copyThen('pasted', () => openChat())

  // The link itself is a plain, addressed email that works without any script. With a brief
  // written, the same click carries it along; one that is too long is copied to paste instead.
  const emailBrief = (e) => {
    if (!text) return
    e.preventDefault()
    const whole = mailLink(text)
    if (!fitsInLink(whole, touch)) return copyThen('mail-pasted', () => window.open(mailLink(), '_self'))
    window.open(whole, '_self')
    setStatus('mail')
  }

  const submit = (e) => {
    e.preventDefault()
    if (busy.current) return // a second click while the first is still in flight
    if (!EMAIL_FORM && !inLink) return copyAndOpen()
    if (!complete()) return
    if (EMAIL_FORM) return send()
    openChat(text)
    event('whatsapp_draft_opened')
    setStatus('draft')
  }

  // Only with VITE_WEB3FORMS_KEY set at build time: the brief goes to my inbox by a form service.
  const send = async () => {
    busy.current = true
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: `New project enquiry: ${form.type || 'General'}`,
          from_name: form.name.trim(),
          botcheck: '',
          name: form.name.trim(),
          reach: form.reach.trim(),
          type: form.type,
          service: origin.about,
          timeline: form.timeline,
          message: form.message.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error('rejected')
      event('contact_success')
      setStatus('ok')
      setForm(EMPTY)
    } catch {
      setStatus('err')
    } finally {
      busy.current = false
    }
  }

  // The fields have an id and no name, so even a browser that ignored everything above would have
  // nothing to put into a URL.
  const field = (key) => ({
    id: `brief-${key}`,
    value: form[key],
    onChange: set(key),
    maxLength: LIMITS[key],
    required: true,
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `err-${key}` : undefined,
  })
  const error = (key) =>
    errors[key] && (
      <span className="field-error" id={`err-${key}`}>
        {errors[key]}
      </span>
    )

  const again = (
    <button type="button" className="text-button" onClick={() => openChat(status === 'draft' ? text : '')}>
      Nothing opened? Try again
    </button>
  )
  const messages = {
    invalid: 'Please check the highlighted fields above.',
    draft: <>WhatsApp is opening with your brief as a draft. It reaches me only when you press Send there. {again}</>,
    pasted: <>Your brief is copied and WhatsApp is opening. Paste it into the chat, then press Send. {again}</>,
    copied: 'Your brief is copied. Paste it into WhatsApp, an email or anywhere you like.',
    mail: `Your email app is opening with the brief written out. If nothing opens, copy the brief and send it to ${profile.email}.`,
    'mail-pasted': `This brief is too long for an email link, so it is copied. Paste it into the email to ${profile.email}.`,
    manual: 'Your browser did not allow copying. The brief is below: select it and copy it yourself.',
    ok: 'Thank you, your brief has been sent. I will reply to the contact you gave.',
    err: 'That did not go through. Please use WhatsApp or email instead, both are on this page.',
  }

  return (
    <form ref={formRef} method="dialog" onSubmit={submit} noValidate aria-label="Project brief" data-ready={ready || undefined}>
      {/* Two texts in one place, so the form does not move when it becomes ready. */}
      <div className="brief-state">
        <p className="is-ready">
          {EMAIL_FORM
            ? 'A few lines are enough. I read every brief myself.'
            : 'A few lines are enough. Nothing leaves this page until you choose WhatsApp or email.'}
        </p>
        <p className="is-waiting">
          This form has not loaded. Reach me on{' '}
          <a href={chatLink()} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          , by <a href={profile.phoneHref}>phone</a> or by <a href={mailLink()}>email</a>.
        </p>
      </div>

      <fieldset className="brief-fields" disabled={!ready}>
        {origin.about && (
          <p className="form-service">
            <span className="mono">Enquiring about</span> <strong>{origin.about}</strong>{' '}
            <button type="button" className="tlink" onClick={() => setOrigin({ about: '', from: undefined })}>
              Remove
            </button>
          </p>
        )}
        <div className="field-row needs-form">
          <label className="field">
            <span className="mono">Your name</span>
            <input {...field('name')} autoComplete="name" placeholder="Priya Shah" />
            {error('name')}
          </label>
          <label className="field">
            <span className="mono">Email or WhatsApp number</span>
            <input {...field('reach')} autoComplete="email" inputMode="email" placeholder="you@company.com" />
            {error('reach')}
          </label>
        </div>

        <Chips id="lbl-type" label="What is it?" options={TYPES} value={form.type} onPick={set('type')} />
        <Chips id="lbl-timeline" label="When do you need it?" options={TIMELINES} value={form.timeline} onPick={set('timeline')} />

        <label className="field needs-form">
          <span className="mono">The idea, in your own words</span>
          <textarea
            {...field('message')}
            rows={5}
            placeholder="We run 3 clinics and want patients to book appointments online and get reminders on WhatsApp…"
          />
          {error('message')}
        </label>

        {/* Honeypot. Hidden from people and from assistive technology; bots fill it in. */}
        <div className="hp" aria-hidden="true">
          <label>
            Leave this empty
            <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
          </label>
        </div>

        <div className="brief-send">
          <div className="brief-actions">
            <Magnetic strength={0.2}>
              <button type="submit" className="btn btn-primary btn-lg needs-form" disabled={status === 'sending'} aria-describedby="brief-next brief-handoff">
                {EMAIL_FORM ? (
                  <>
                    {status === 'sending' ? 'Sending…' : 'Send my brief'} <Send size={17} />
                  </>
                ) : (
                  <>
                    <WhatsappIcon width={18} height={18} /> Continue to WhatsApp
                  </>
                )}
              </button>
            </Magnetic>
            <a className="btn btn-ghost btn-lg" href={mailLink()} onClick={emailBrief}>
              Email instead
            </a>
          </div>
          <p className="brief-next needs-form" id="brief-next">
            {EMAIL_FORM
              ? 'Your brief goes to my inbox through the form service Web3Forms.'
              : inLink
                ? 'Your message opens as a draft. Press Send in WhatsApp to deliver it.'
                : 'This brief is too long for a link, so it is copied for you. Paste it into the chat and press Send in WhatsApp to deliver it.'}
          </p>
        </div>

        <div className="brief-paste needs-form" role="group" aria-label="Copy the brief and paste it yourself">
          <p id="brief-handoff">
            WhatsApp is a separate service, run by Meta, and a draft reaches it inside a link. To keep your words out of the link, copy the brief and paste it
            into the chat yourself.
          </p>
          <div className="choice-row">
            <button type="button" className="choice is-sm" onClick={copyBrief}>
              <Copy size={14} aria-hidden="true" /> Copy brief
            </button>
            <button type="button" className="choice is-sm" onClick={copyAndOpen}>
              Copy and open WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="brief-status" ref={statusRef}>
          <div role="status" aria-live="polite">
            <AnimatePresence>
              {messages[status] && (
                <motion.p className={`form-status is-${status}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {messages[status]}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          {status === 'manual' && (
            <textarea className="brief-manual" readOnly rows={6} value={text} aria-label="Your brief, to copy" autoFocus onFocus={(e) => e.target.select()} />
          )}
        </div>

        <p className="form-note">
          Your details are used only to reply to this enquiry. Nothing is added to a mailing list. <Link to="/privacy">Read the privacy notice</Link>
        </p>
      </fieldset>
    </form>
  )
}
