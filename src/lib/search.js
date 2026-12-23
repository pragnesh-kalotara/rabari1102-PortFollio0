// The matching behind the quick search (components/CommandPalette.jsx). Plain functions without React,
// tested in tests/unit/search.test.mjs.
//
// An entry has a `label` (its name), `called` (what people call it: roles, places, trades, tasks),
// `also` (what it is related to: the tools it is made with, the projects it points to) and `mentions`
// (names it only lists). They count in this order, and a whole phrase counts for more than a part.

// "clinics" finds "clinic" and "pharmacies" finds "pharmacy"; nodejs keeps its s.
const singular = (word) => (word.length < 4 ? word : word.replace(/ies$/, 'y').replace(/([^sju])s$/, '$1'))

// Capitals, accents, punctuation and spacing make no difference: "Node.js", "NODE JS" and "node-js"
// are the same word. Any alphabet works.
export function wordsOf(text) {
  return String(text)
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[\u0300-\u036f'’‘]/g, '') // accents of Latin letters, and apostrophes
    .replace(/c\+\+/g, 'cpp')
    .replace(/c#/g, 'csharp')
    .replace(/[\s._-]+js\b/g, 'js') // Node.js, Next.js and Three.js are one word each
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean)
    .map(singular)
}

// Words that say nothing about what is wanted…
const FILLER = new Set(
  wordsOf(
    'a an and any are as at be best build by can could do does find for from get good have how i if in is it looking make me much my near need of on or our please some someone that the there this to top want we what where which who will with you your',
  ),
)
// …and words that fit half of the site: "clinic software" is about the clinic.
const COMMON = new Set(
  wordsOf(
    'agency app application business coder company custom dev developer development digital engineer expert freelance freelancer hire hiring management online platform program programmer project remote service site software solution system tool web website',
  ),
)

const phrase = (words) => ({ words, joined: words.join('') })
const has = (p, word) => p.words.includes(word)
const starts = (p, word) => p.words.some((w) => w.startsWith(word))

// Is `asked` made of the first whole words of `p`? ("nodejs" is, for "Node.js developer".)
function opens(p, asked) {
  let read = ''
  for (const w of p.words) {
    read += w
    if (read.length >= asked.length) return read === asked
  }
  return false
}

// How well one phrase answers what was asked, from 0 to 1.
function fit(p, asked, isName) {
  if (p.joined === asked.joined) return 1
  if (opens(p, asked.joined)) return 0.9
  if (asked.words.every((w) => has(p, w))) return 0.8
  if (p.joined.startsWith(asked.joined)) return 0.75 // still typing: "pharm"
  if (asked.words.every((w) => starts(p, w))) return 0.7
  if (isName && asked.joined.length > 2 && p.joined.includes(asked.joined)) return 0.4 // "desk" in PharmaDesk
  return 0
}

const WEIGHT = { name: 3, called: 2.6, also: 1.2, mentions: 0.95 }
const best = (entry, asked) =>
  Math.max(
    WEIGHT.name * fit(entry.name, asked, true),
    ...entry.called.map((p) => WEIGHT.called * fit(p, asked)),
    ...entry.also.map((p) => WEIGHT.also * fit(p, asked)),
    ...entry.mentions.map((p) => WEIGHT.mentions * fit(p, asked)),
  )

// Reads the entries once, so that typing only compares.
export function prepare(entries) {
  const read = (list = []) => list.map((text) => phrase(wordsOf(text))).filter((p) => p.joined)
  return entries.map((entry) => ({
    entry,
    name: phrase(wordsOf(entry.label)),
    called: read(entry.called),
    also: read(entry.also),
    mentions: read(entry.mentions),
  }))
}

// → { asked, found, close }: `asked` is false when there is nothing to look for (only spaces or
// punctuation), `found` holds the entries that answer the whole question, best first, and `close`,
// filled only when nothing does, the ones that answer part of it.
export function search(prepared, text) {
  const all = wordsOf(text)
  if (!all.length) return { asked: false, found: [], close: [] }

  const whole = phrase(all)
  const useful = all.filter((w) => !FILLER.has(w))
  const single = useful.map((w) => ({ asked: phrase([w]), weight: COMMON.has(w) ? 0.35 : 1 }))
  const total = single.reduce((sum, w) => sum + w.weight, 0)
  const special = single.filter((w) => w.weight === 1)

  const found = []
  const close = []
  for (const item of prepared) {
    // The question as one phrase, or else word by word, wherever each word stands.
    let score = best(item, whole)
    if (single.length && all.length > 1) {
      const scores = new Map(single.map((w) => [w, best(item, w.asked)]))
      const sum = single.reduce((s, w) => s + w.weight * scores.get(w), 0)
      const needed = special.length ? special : single
      if (needed.every((w) => scores.get(w))) score = Math.max(score, (0.85 * sum) / total)
      // A single letter or digit that happens to fit says nothing.
      else if (!score && special.some((w) => scores.get(w) && w.asked.joined.length > 1)) close.push({ entry: item.entry, score: sum / total })
    }
    if (score) found.push({ entry: item.entry, score })
  }

  const byScore = (a, b) => b.score - a.score // equal scores keep the order of the list
  found.sort(byScore)
  close.sort(byScore)
  const top = found[0]?.score
  return {
    asked: true,
    // Far weaker matches are noise: "pos" is a point of sale, not the start of PostgreSQL.
    found: found.filter((r) => r.score > top * 0.38).map((r) => r.entry),
    close: found.length ? [] : close.slice(0, 3).map((r) => r.entry),
  }
}
