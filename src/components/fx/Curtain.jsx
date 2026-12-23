// The cut between pages: a shutter, like a film gate closing and opening.
//   cover   six red shutters rise from the bottom one after another (left to right) and close
//           over the old page; the slate along the top says where you are going and which scene
//           that is, a big outlined scene number ghosts in, and the destination's name rises
//           letter by letter in huge black type while a bar runs along the bottom. If the new
//           page's file is still on its way, the shutter holds and the bar pulses until it lands.
//   reveal  a beat later, with the new page already in place underneath, the name lifts away
//           and the shutters open upward in the same order, uncovering the new page.
// App.jsx decides when; this only draws it. Pure CSS animation, restarted per phase (App keys
// the component on the phase). phase: 'cover' | 'reveal'.
export const COVER_MS = 760
export const REVEAL_MS = 900

const SHUTTERS = 6

export default function Curtain({ phase, label, scene }) {
  // Long project names shrink to fit one line; short page names stay huge.
  const len = Math.max(4, label.length)
  return (
    <div className={`curtain is-${phase}`} aria-hidden="true" style={{ '--len': len }}>
      <div className="curtain__shutters">
        {Array.from({ length: SHUTTERS }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>
      <div className="curtain__card">
        <p className="curtain__slate">
          <span>Pragnesh Kalotara</span>
          <span>{scene}</span>
        </p>
        {scene.startsWith('Scene') && (
          <span className="curtain__ghost">{scene.slice(6, 8)}</span>
        )}
        <p className="curtain__name">
          {[...label].map((ch, i) => (
            <span key={i} style={{ '--i': i }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </p>
        <span className="curtain__bar" />
      </div>
    </div>
  )
}
