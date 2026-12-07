// Responsive sources for the site's pictures. The smaller copies are made by
// scripts/gen-images.py (keep the widths here in step with it) and sit next to each original as
// <name>-<width>w.webp, so the browser downloads the size it will actually show.

// Project screenshots: originals are 1280 x 800.
export const SHOT = { width: 1280, height: 800, widths: [480, 800] }

// Full-length figures in /public/cine, with the size of each original.
const FIGURE_WIDTHS = [180, 270, 360]
const FIGURES = {
  '/cine/hero.webp': [503, 1400],
  '/cine/universe.webp': [562, 1400],
  '/cine/journey.webp': [634, 1400],
  '/cine/projects.webp': [751, 1400],
  '/cine/finale.webp': [542, 1400],
}

const copy = (src, w) => src.replace(/\.webp$/, `-${w}w.webp`)

export function shotSrcSet(src) {
  if (!/^\/shots\/[^/]+\.webp$/.test(src)) return undefined
  return [...SHOT.widths.map((w) => `${copy(src, w)} ${w}w`), `${src} ${SHOT.width}w`].join(', ')
}

// { srcSet, width, height, small } for a figure, or null for one without copies.
export function figureImage(src) {
  const size = FIGURES[src]
  if (!size) return null
  return {
    srcSet: [...FIGURE_WIDTHS.map((w) => `${copy(src, w)} ${w}w`), `${src} ${size[0]}w`].join(', '),
    width: size[0],
    height: size[1],
    // The smallest copy: plenty for the soft rim-light mask drawn over the figure.
    small: copy(src, FIGURE_WIDTHS[0]),
  }
}

// How wide the opening figure is drawn (see .cine-hero__man: height min(66svh, 140vw) on a phone,
// min(80svh, 135vw) above 760px, at an aspect ratio of about 0.36). Shared by the <img> and the
// preload in index.html so both pick the same file.
export const HERO_FIGURE_SIZES = '(max-width: 760px) min(24vh, 51vw), min(29vh, 49vw)'
