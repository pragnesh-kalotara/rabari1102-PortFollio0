import { useId } from 'react'
import { profile } from '../../data/site'
import { sceneFigures } from '../../data/cinema'
import { FIGURE_SIZES, figureImage } from '../../lib/images'

// The main character of every scene. If profile.photo points at a cut-out of you (a PNG with a
// transparent background, in /public), that is used; until then a drawn silhouette stands in,
// lit from behind by the scene's own colour (--rim).
// `drawn` names the place it stands in, if that is not its own scene (see FIGURE_SIZES).
export default function Figure({ className = '', facing = 'away', scene, drawn = scene, priority = false }) {
  const id = useId().replace(/:/g, '')
  const styled = scene && sceneFigures[scene]
  const src = styled || profile.cutout
  if (src) {
    // A designed figure for this scene if there is one (already graded, so only the rim light is
    // added); otherwise the plain photo, graded here with a shade and a rim-light layer that are
    // clipped to the cut-out's own outline and take their colour from the scene's --rim.
    // Responsive copies with their true size, so the browser reserves the space and fetches only
    // what it draws. The opening figure is the one picture needed at first paint; the rest wait
    // until the page has settled (see Home.jsx).
    const img = figureImage(src)
    const hero = priority
    return (
      <span className={`cine-figure is-photo ${styled ? 'is-styled' : ''} ${className}`} style={{ '--cut': `url("${img?.small || src}")` }} aria-hidden="true">
        <span className="cine-figure__art">
          <img
            src={src}
            srcSet={img?.srcSet}
            sizes={img ? FIGURE_SIZES[drawn] : undefined}
            width={img?.width}
            height={img?.height}
            alt=""
            draggable="false"
            decoding="async"
            loading={hero ? 'eager' : 'lazy'}
            // lower-case: passed straight through as the HTML attribute by React 18
            fetchpriority={hero ? 'high' : undefined}
          />
        </span>
        <i className="cine-figure__shade" />
        <i className="cine-figure__light" />
      </span>
    )
  }
  return (
    <svg className={`cine-figure ${className}`} viewBox="0 0 200 520" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#15110f" />
          <stop offset="0.55" stopColor="#0a0808" />
          <stop offset="1" stopColor="#0d0909" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--rim, #e83220)" stopOpacity="0.95" />
          <stop offset="0.12" stopColor="var(--rim, #e83220)" stopOpacity="0" />
          <stop offset="0.88" stopColor="var(--rim, #e83220)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--rim, #e83220)" stopOpacity="0.95" />
        </linearGradient>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>
      <g className="cine-figure__body" fill={`url(#${id}-body)`}>
        {/* hair and head */}
        <path d="M73 46c0-22 12-36 28-36 17 0 29 13 28 35-1 10-3 19-7 26-4 9-11 15-21 15s-17-6-21-15c-4-7-7-15-7-25z" />
        {/* neck */}
        <path d="M89 82h22l3 22H86z" />
        {/* coat, arms and legs */}
        <path
          d={
            facing === 'away'
              ? 'M58 108c12-8 27-11 42-11s30 3 42 11c9 6 13 16 15 28 4 30 5 62 4 94l-2 66c0 6-3 9-8 9-4 0-7-3-7-8l-2-60-1 34-4 39-6 150c0 8 4 15 11 21l-36 2-6-172-4-14-4 14-6 172-36-2c7-6 11-13 11-21l-6-150-4-39-1-34-2 60c0 5-3 8-7 8-5 0-8-3-8-9l-2-66c-1-32 0-64 4-94 2-12 6-22 15-28z'
              : 'M58 108c12-8 27-11 42-11s30 3 42 11c9 6 13 16 15 28 3 24 4 50 2 76l-6 52c-1 6-5 8-9 6l-3-48-2 64-4 31-6 150c0 8 4 15 11 21l-36 2-6-172-4-14-4 14-6 172-36-2c7-6 11-13 11-21l-6-150-4-31-2-64-3 48c-4 2-8 0-9-6l-6-52c-2-26-1-52 2-76 2-12 6-22 15-28z'
          }
        />
      </g>
      {/* the same outline, lit only at its edges */}
      <g className="cine-figure__rim" filter={`url(#${id}-soft)`} fill={`url(#${id}-rim)`}>
        <path d="M73 46c0-22 12-36 28-36 17 0 29 13 28 35-1 10-3 19-7 26-4 9-11 15-21 15s-17-6-21-15c-4-7-7-15-7-25z" />
        <path d="M58 108c12-8 27-11 42-11s30 3 42 11c9 6 13 16 15 28 4 30 5 62 4 94l-2 66c0 6-3 9-8 9-4 0-7-3-7-8l-2-60-1 34-4 39-6 150c0 8 4 15 11 21l-36 2-6-172-4-14-4 14-6 172-36-2c7-6 11-13 11-21l-6-150-4-39-1-34-2 60c0 5-3 8-7 8-5 0-8-3-8-9l-2-66c-1-32 0-64 4-94 2-12 6-22 15-28z" />
      </g>
    </svg>
  )
}
