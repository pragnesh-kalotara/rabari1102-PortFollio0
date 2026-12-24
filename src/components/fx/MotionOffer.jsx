import { useEffect, useState } from 'react'
import { Pause, Play, X } from 'lucide-react'
import { deviceAsksForLess, isStill, motionAnswer, rememberMotion, setMotion } from '../../lib/motion'

// Shown only to visitors whose device has animations switched off, until they answer. Many do not
// know that it is, and would take the still pages for broken ones.
export default function MotionOffer() {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(isStill() && !motionAnswer()), [])
  if (!open) return null
  return (
    <aside className="motion-offer" aria-label="Animations" data-behind-menu>
      <p>Animations are off on this device.</p>
      <button type="button" className="motion-offer__play" onClick={() => setMotion(true)}>
        <Play size={14} fill="currentColor" aria-hidden="true" /> Play animations
      </button>
      <button
        type="button"
        className="motion-offer__close"
        aria-label="Keep animations off"
        onClick={() => {
          rememberMotion('off')
          setOpen(false)
        }}
      >
        <X size={16} aria-hidden="true" />
      </button>
    </aside>
  )
}

// The same choice in the footer, so that it can always be changed. Other visitors never see it.
export function MotionSwitch({ className }) {
  const [state, setState] = useState(null) // null | 'on' | 'off'
  useEffect(() => {
    if (deviceAsksForLess()) setState(isStill() ? 'off' : 'on')
  }, [])
  if (!state) return null
  return (
    <button type="button" className={className} onClick={() => setMotion(state === 'off')}>
      {state === 'off' ? 'Play animations' : 'Stop animations'}{' '}
      {state === 'off' ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
    </button>
  )
}
