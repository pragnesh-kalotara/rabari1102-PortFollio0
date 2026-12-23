// The calendar day as the site sees it: always the day in India, where the work is done, whatever
// the time zone of the visitor or of the machine that builds the site.
//
// A page is written to HTML when the site is built and opened days or weeks later. React needs the
// first render in the browser to say exactly what that HTML says, so everything that depends on the
// date (availability, years of experience, the year in the footer) starts from BUILD_DAY, and
// useToday() in hooks.js then moves the parts that may change to the real day.

// India has one time zone, UTC+5:30, and no summer time.
const IST = 5.5 * 60 * 60 * 1000

// A moment as a day in India, 'YYYY-MM-DD'.
export const dayInIndia = (now = Date.now()) => new Date(now + IST).toISOString().slice(0, 10)

// Filled in by vite.config.js, the same in the pages and in the browser files. Node scripts and unit
// tests read the sources directly, so for them it is today.
/* global __BUILD_DAY__ */
export const BUILD_DAY = typeof __BUILD_DAY__ === 'string' ? __BUILD_DAY__ : dayInIndia()
