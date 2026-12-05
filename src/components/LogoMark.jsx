import { useId } from 'react'

// The PK monogram: a heavy slanted P in warm ivory (currentColor), laid over a K cut from one
// red-to-ember diagonal and a lower leg. A spark of light runs along the seam where the two meet.
// Drawn as a vector so it stays crisp at any size and sits on the dark site without a box.
export const LOGO_VIEWBOX = '190 290 910 560'

export default function LogoMark({ className = '', title }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox={LOGO_VIEWBOX} role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false">
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={`${id}k`} x1="0.85" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#ff6a00" />
          <stop offset="0.38" stopColor="#e83220" />
          <stop offset="1" stopColor="#7a120c" />
        </linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#e83220" />
          <stop offset="1" stopColor="#5e0c08" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ff6a00" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffd08a" />
          <stop offset="1" stopColor="#ff6a00" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d="M315 840H475L1090 298H885ZM800 572L668 655L835 838H1057Z" />
        </clipPath>
      </defs>
      {/* K: the lower leg, then the long diagonal */}
      <path fill={`url(#${id}l)`} d="M800 572L668 655L835 838H1057Z" />
      <path fill={`url(#${id}k)`} d="M315 840H475L1090 298H885Z" />
      {/* the shadow the P casts on the K */}
      <g clipPath={`url(#${id}c)`}>
        <path
          fill="#420e0a"
          opacity="0.8"
          transform="translate(12 16)"
          d="M275 298H548C646 298 712 372 712 466C712 562 640 635 545 635H365V840H203V635L318 515H540C566 515 580 497 580 474C580 450 566 432 540 432H203Z"
        />
      </g>
      {/* the spark along the seam */}
      <path fill={`url(#${id}s)`} d="M628 662L806 500L812 508L650 656Z" />
      {/* P */}
      <path
        fill="currentColor"
        d="M275 298H548C646 298 712 372 712 466C712 562 640 635 545 635H365V840H203V635L318 515H540C566 515 580 497 580 474C580 450 566 432 540 432H203Z"
      />
    </svg>
  )
}
