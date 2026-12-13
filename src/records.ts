import ipeds from './ipeds.json' with { type: 'json' }
import massachusetts from './massachusetts.json' with { type: 'json' }
import operating from './operating.json' with { type: 'json' }

type Federal = {
  uid: string
  name: string
  state: string
  city: string
  year: number
  end?: number
  names?: [number, string][]
  match?: string
  keywords?: string[]
  domain?: string
  point?: [number, number]
}
export type School = {
  federal?: Federal
  directoryOnly?: boolean
  id: string
  name: string
  city: string
  state: string
  change: string
  end?: number
  aliases?: string[]
  holder: string
  source: string
  diploma?: string
  verification?: string
  action?: string
  note?: string
  unavailable?: boolean
  campuses?: string[]
  history?: [string, string][]
}

export const docs = [
  'Transcript',
  'Replacement diploma',
  'Enrollment or degree verification',
  'Course catalog',
  'Syllabus',
] as const
export type Doc = (typeof docs)[number]
export const ny = 'https://www.nysed.gov/college-transcripts'
export const ma = 'https://www.mass.edu/forstufam/diplomas/closedinst.asp'
export const pa =
  'https://www.pa.gov/agencies/education/programs-and-services/instruction/postsecondary-and-adult-education/closed-institutions'
export const tn =
  'https://www.tn.gov/thec/for-institutions/postsecondary-state-authorization/academic-transcripts.html'
export const ittTN =
  'https://www.tn.gov/thec/for-institutions/postsecondary-state-authorization/institution-closure-information/information-on-the-closing-of-itt-technical-institute.html'
const pace = 'https://www.pace.edu/registrar/faq'
export const ittMA = 'https://www.mass.edu/forstufam/diplomas/closed/itt.html'
export const parchment = 'https://www.parchment.com/students/order-status/'
export const states: Record<string, string> = {
  AL: 'Alabama',
  AK: 'Alaska',
  AZ: 'Arizona',
  AR: 'Arkansas',
  CA: 'California',
  CO: 'Colorado',
  CT: 'Connecticut',
  DE: 'Delaware',
  DC: 'District of Columbia',
  FL: 'Florida',
  GA: 'Georgia',
  HI: 'Hawaii',
  ID: 'Idaho',
  IL: 'Illinois',
  IN: 'Indiana',
  IA: 'Iowa',
  KS: 'Kansas',
  KY: 'Kentucky',
  LA: 'Louisiana',
  ME: 'Maine',
  MD: 'Maryland',
  MA: 'Massachusetts',
  MI: 'Michigan',
  MN: 'Minnesota',
  MS: 'Mississippi',
  MO: 'Missouri',
  MT: 'Montana',
  NE: 'Nebraska',
  NV: 'Nevada',
  NH: 'New Hampshire',
  NJ: 'New Jersey',
  NM: 'New Mexico',
  NY: 'New York',
  NC: 'North Carolina',
  ND: 'North Dakota',
  OH: 'Ohio',
  OK: 'Oklahoma',
  OR: 'Oregon',
  PA: 'Pennsylvania',
  RI: 'Rhode Island',
  SC: 'South Carolina',
  SD: 'South Dakota',
  TN: 'Tennessee',
  TX: 'Texas',
  UT: 'Utah',
  VT: 'Vermont',
  VA: 'Virginia',
  WA: 'Washington',
  WV: 'West Virginia',
  WI: 'Wisconsin',
  WY: 'Wyoming',
}
export const operatingCount = operating.length
const paceNote =
  'Pace uses the National Student Clearinghouse. Older records may need a manual lookup. See the registrar’s FAQ if your first search fails.'
export const schools: School[] = [
  {
    id: 'uarts',
    name: 'University of the Arts',
    city: 'Philadelphia',
    state: 'PA',
    change: 'Closed',
    end: 2024,
    aliases: ['UArts', 'U Arts', 'University of the Arts Philadelphia'],
    holder: 'Moore College of Art & Design',
    source: pa,
    action: 'https://moore.edu/academics/uarts-transcript-services/',
    history: [
      ['June 2024', 'University of the Arts closed.'],
      ['April 2025', 'Moore College took over transcript requests.'],
    ],
    note: 'Order through Parchment using the UArts link on Moore College’s page. Moore received transcripts only.',
  },
  {
    id: 'itt',
    name: 'ITT Technical Institute',
    city: 'Multiple campuses',
    state: 'TN',
    change: 'Closed',
    end: 2016,
    aliases: ['ITT Tech', 'ITT', 'ITT Technical Institutes'],
    holder: 'Parchment',
    source: ittTN,
    action: parchment,
    campuses: ['Tennessee', 'Massachusetts', 'Other state'],
    history: [['September 2016', 'ITT announced the closure of its campuses.']],
  },
  {
    id: 'briarcliff',
    name: 'Briarcliff College',
    city: 'Briarcliff Manor',
    state: 'NY',
    change: 'Closed',
    end: 1977,
    holder: 'Pace University',
    source: ny,
    action: pace,
    note: paceNote,
  },
  {
    id: 'briarcliffe',
    name: 'Briarcliffe College',
    city: 'Bethpage, Bohemia & Lynbrook',
    state: 'NY',
    change: 'Closed',
    end: 2018,
    aliases: ['Briarcliffe College Patchogue'],
    holder: 'Parchment',
    source: ny,
    campuses: ['Bethpage', 'Bohemia (formerly Patchogue)', 'Lynbrook'],
    action: parchment,
    note: 'Search for Briarcliffe College in Parchment. The New York directory also lists a dedicated ordering link.',
  },
  {
    id: 'saint-rose',
    name: 'The College of Saint Rose',
    city: 'Albany',
    state: 'NY',
    change: 'Closed',
    end: 2024,
    aliases: ['College of St Rose', 'Saint Rose College'],
    holder: 'University at Albany',
    source: ny,
    action: 'https://www.albany.edu/saint-rose',
  },
  {
    id: 'alliance',
    name: 'Alliance University',
    aliases: ['Nyack College'],
    city: 'New York',
    state: 'NY',
    change: 'Closed',
    end: 2023,
    holder: 'Houghton University',
    source: ny,
    action: 'https://www.houghton.edu/current-students/registrar/transcripts/',
    note: 'Find the Alliance University / Nyack College section to order through Parchment.',
  },
  {
    id: 'bennett',
    name: 'Bennett College',
    city: 'Millbrook',
    state: 'NY',
    change: 'Closed',
    end: 1977,
    holder: 'Pace University',
    source: ny,
    action: pace,
    note: paceNote,
  },
  {
    id: 'cazenovia',
    name: 'Cazenovia College',
    city: 'Cazenovia',
    state: 'NY',
    change: 'Closed',
    end: 2023,
    holder: 'Le Moyne College',
    source: ny,
    note: 'Find Cazenovia College in the state directory for the link to Le Moyne’s registrar.',
  },
  {
    id: 'white-plains',
    name: 'College of White Plains',
    city: 'White Plains',
    state: 'NY',
    change: 'Merged',
    end: 1975,
    holder: 'Pace University',
    aliases: ['Good Counsel College'],
    source: ny,
    action: pace,
    note: paceNote,
  },
  {
    id: 'asa',
    name: 'ASA College',
    city: 'New York campuses',
    state: 'NY',
    change: 'Closed',
    holder: 'Verif-y',
    source: ny,
    action: 'https://transcripts.verif-y.com/',
    note: 'For New York campuses only. Use the Florida link in the state directory for Florida records.',
  },
  {
    id: 'hiwassee',
    name: 'Hiwassee College',
    city: 'Tennessee',
    state: 'TN',
    change: 'Closed',
    holder: 'Tennessee Wesleyan University',
    source: tn,
  },
  {
    id: 'lambuth',
    name: 'Lambuth University',
    city: 'Tennessee',
    state: 'TN',
    change: 'Closed',
    holder: 'University of Memphis',
    source: tn,
  },
  {
    id: 'memphis',
    name: 'Memphis College of Art',
    city: 'Memphis',
    state: 'TN',
    change: 'Closed',
    holder: 'Parchment',
    source: tn,
  },
  {
    id: 'temple',
    name: 'Tennessee Temple University',
    city: 'Tennessee',
    state: 'TN',
    change: 'Closed',
    holder: 'Carolina University',
    source: tn,
  },
  ...massachusetts.map(({ file, ...entry }) => ({
    ...entry,
    id: file.split('.')[0],
    state: 'MA',
    source: 'https://www.mass.edu/forstufam/diplomas/closed/' + file,
  })),
  ...operating.map((entry) => ({
    ...entry,
    change: 'Operating',
    holder: entry.name,
  })),
]

const matchesHolder = (holder: string, name: string) =>
  holder === name || holder.startsWith(name + ' ')

// A current registrar may also handle records under another institution’s name.
export function relatedSchools(s: School) {
  if (s.unavailable) return []
  return schools.filter((other) =>
    other.unavailable
      ? false
      : s.change === 'Operating'
        ? other.change !== 'Operating' && matchesHolder(other.holder, s.name)
        : other.change === 'Operating' && matchesHolder(s.holder, other.name),
  )
}

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f'‘’ʻ.]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    // Expand "St"/"Mt" only before another word, so the state codes MT and a
    // trailing street suffix ("Main St") stay as written.
    .replace(/\bst (?=[a-z])/g, 'saint ')
    .replace(/\bmt (?=[a-z])/g, 'mount ')
export const locationLabel = (s: School) =>
  s.id === 'itt'
    ? 'Multiple campuses, US'
    : s.city === states[s.state] && s.state !== 'NY'
      ? s.city
      : s.city + ', ' + s.state

// Allow a one-letter error or a swapped pair of letters without silently choosing
// between similar schools. Short words must match exactly.
function close(word: string, other: string) {
  if (Math.min(word.length, other.length) < 5 || Math.abs(word.length - other.length) > 1)
    return false
  if (word.length > other.length) [word, other] = [other, word]
  let i = 0
  while (i < word.length && word[i] === other[i]) i++
  if (word.length < other.length) return word.slice(i) === other.slice(i + 1)
  return (
    word.slice(i + 1) === other.slice(i + 1) ||
    (word[i] === other[i + 1] && word[i + 1] === other[i] && word.slice(i + 2) === other.slice(i + 2))
  )
}
const ittRegions: Record<string, string[]> = {
  Tennessee: [
    'tn',
    'tennessee',
    'knoxville',
    'nashville',
    'cordova',
    'memphis',
    'chattanooga',
    'johnson city',
  ],
  Massachusetts: ['ma', 'massachusetts', 'norwood', 'wilmington'],
}
const ittAmbiguousCities = new Set(['cordova', 'norwood', 'wilmington'])
const ittCampuses = (ipeds as unknown as Federal[]).filter((e) =>
  e.name.startsWith('ITT Technical Institute-'),
)
// States with at least one ITT campus in IPEDS.
export const ittStates = new Set(ittCampuses.map((e) => e.state))
const ittStateCode: Record<string, string> = { Tennessee: 'TN', Massachusetts: 'MA' }
const ambiguousStateCodes = new Set([
  'AL',
  'CO',
  'CT',
  'DC',
  'HI',
  'ID',
  'IN',
  'LA',
  'MA',
  'MD',
  'ME',
  'MS',
  'MT',
  'NE',
  'OK',
  'OR',
  'PA',
])
const stateNamePatterns = Object.entries(states).map(([code, name]) => ({
  code,
  norm: ' ' + normalize(name) + ' ',
}))
function stripDegreeInitials(text: string) {
  return text
    .replace(/(?<![A-Za-z])M\.A\.?(?![A-Za-z])/gi, ' ')
    .replace(/(?<![A-Za-z])[A-Za-z]\.(?:[A-Za-z]\.)+/g, ' ')
}
function explicitStates(text: string) {
  const found = new Set<string>()
  const stripped = stripDegreeInitials(text)
  const clean = ' ' + normalize(stripped) + ' '
  for (const { code, norm } of stateNamePatterns) {
    if (clean.includes(norm)) found.add(code)
  }
  const allCaps = stripped === stripped.toUpperCase()
  for (const m of stripped.matchAll(/(?<![A-Za-z.])([A-Za-z]{2})(?![A-Za-z.])/g)) {
    const raw = m[1]
    const code = raw.toUpperCase()
    if (!states[code]) continue
    const before = stripped.slice(Math.max(0, m.index! - 6), m.index!)
    const after = stripped.slice(m.index! + 2, m.index! + 12)
    const isDegree = /^\s+(?:degree|program|in\b|candidate)/i.test(after)
    const inAddress =
      raw === code && ((/,\s*$/.test(before) && !isDegree) || /^\s+\d{5}\b/.test(after))
    if (
      inAddress ||
      (raw === code && !ambiguousStateCodes.has(code) && (!allCaps || code !== 'OH'))
    ) {
      found.add(code)
    }
  }
  return found
}
export function matchCampus(s: School, text: string) {
  const clean = ' ' + normalize(stripDegreeInitials(text)) + ' '
  if (s.id === 'itt') {
    const mentioned = explicitStates(text)
    const matched = s.campuses?.filter((c) => {
      const regionCode = ittStateCode[c]
      const words = ittRegions[c] || []
      return words.some((word) => {
        const w = normalize(word)
        if (!clean.includes(' ' + w + ' ')) return false
        // "MA" is also a degree ("MA Degree"), so only count it as a written state.
        if (w === 'ma' && !mentioned.has('MA')) return false
        if (ittAmbiguousCities.has(w)) {
          if (w === 'cordova' && clean.includes(' rancho cordova ')) return false
          if (mentioned.size > 0 && !mentioned.has(regionCode)) return false
        }
        return true
      })
    })
    if (matched?.length) return matched.length === 1 ? matched[0] : ''
    // Every other ITT state routes the same way, so an explicit state is enough.
    const others = [...mentioned].filter((c) => c !== 'TN' && c !== 'MA')
    return others.length && others.length === mentioned.size && others.some((c) => ittStates.has(c))
      ? 'Other state'
      : ''
  }
  const matched = s.campuses?.filter((c) => {
    const words = c.split(/ \(formerly |\)/).filter(Boolean)
    return words.some((word) => clean.includes(' ' + normalize(word) + ' '))
  })
  return matched?.length === 1 ? matched[0] : ''
}

export const ipedsSource = (year: number) =>
  'https://nces.ed.gov/ipeds/datacenter/DataFiles.aspx?gotoReportId=7&year=' + year
const byName = (name: string, state: string) =>
  state + normalize(name).replace(/^the /, '').replaceAll(' ', '')
const curated = new Map(schools.map((s) => [byName(s.name, s.state), s]))
export const directory = [...schools]
export const closures: { school: School; entry: Federal }[] = []
for (const entry of ipeds as unknown as Federal[]) {
  const { uid, name, state, city, end, year } = entry
  const itt = name.startsWith('ITT Technical Institute-')
  let school = itt
    ? schools.find((s) => s.id === 'itt')
    : entry.match
      ? schools.find((s) => s.id === entry.match)
      : curated.get(byName(name, state))
  if (!school) {
    school = {
      id: 'nces-' + uid,
      name,
      city,
      state,
      end,
      change: end ? 'Closed' : 'IPEDS 2024',
      directoryOnly: true,
      holder: '',
      source: end ? ipedsSource(year) : 'https://nces.ed.gov/collegenavigator/?id=' + uid,
      aliases: entry.names?.slice(0, -1).map(([, n]) => n),
    }
    directory.push(school)
  }
  if (!itt) {
    school.federal = entry
    if (entry.end && !school.end && ['Listed', 'Closed'].includes(school.change)) {
      school.change = 'Closed'
      school.end = entry.end
    }
  }
  if (end && entry.point) closures.push({ school, entry })
}
export const statuses = [...new Set(directory.map((s) => s.change))].sort()
export const az = [...directory].sort((a, b) => a.name.localeCompare(b.name))
const junkKeywords = new Set([
  'inc',
  'llc',
  'corp',
  'ltd',
  'co',
  'n a',
  'na',
  'none',
  'dba',
  'd b a',
])
const ittRegionWords = Object.values(ittRegions).flat().map(normalize)
const index = az.map((s) => {
  const names = [
    ...new Set(
      [s.name, ...(s.aliases || []), s.federal?.name, ...(s.federal?.names?.map((n) => n[1]) || [])]
        .filter(Boolean)
        .map((n) => normalize(n!)),
    ),
  ]
  const keywords = (s.federal?.keywords || [])
    .map(normalize)
    .filter((k) => k && !junkKeywords.has(k))
  const locations = [
    s.city,
    states[s.state],
    ...(s.id === 'itt' ? Object.values(ittRegions).flat() : s.campuses || []),
  ].map(normalize)
  // Normalize each part separately so a state code never joins the next word
  // (for example "MT" + "Montana" becoming "mount montana").
  const words = [
    ...new Set([
      ...[...names, ...locations, ...keywords].join(' ').split(' ').filter(Boolean),
      s.state.toLowerCase(),
    ]),
  ]
  // ITT's other campuses are searchable alongside the school name ("ITT Tucson"),
  // but rank below schools actually located in that city.
  const campusWords =
    s.id === 'itt'
      ? [
          ...new Set(
            ittCampuses
              .flatMap((e) => [normalize(e.city), normalize(states[e.state]), e.state.toLowerCase()])
              .join(' ')
              .split(' '),
          ),
        ]
      : []
  return { s, names, words, keywords, campusWords }
})
export function search(term: string) {
  if (!term.trim()) return az
  const rawState = term.trim().toUpperCase()
  const isStateCode = /^[A-Z]{2}$/.test(rawState) && Boolean(states[rawState])
  const q = normalize(term)
  if (!q) return []
  const tokens = q.split(' ')
  const ranked = []
  for (const { s, names, words, keywords, campusWords } of index) {
    let score = 0
    if (names.includes(q)) score = 9
    else if (
      isStateCode &&
      (s.state === rawState || (s.id === 'itt' && (rawState === 'TN' || rawState === 'MA')))
    )
      score = 8.6
    else if (keywords.includes(q)) score = 7.5
    else if (names.some((n) => n.startsWith(q + ' '))) score = 7
    else if (names.some((n) => n.includes(' ' + q + ' ') || n.endsWith(' ' + q))) score = 6.5
    else if (names.some((n) => n.startsWith(q))) score = 6
    else if (s.id === 'itt' && ittRegionWords.includes(q)) score = 5.8
    else if (names.some((n) => n.includes(' ' + q))) score = 5.5
    else if (tokens.every((t) => words.some((w) => w.startsWith(t)))) score = 4
    else if (tokens.every((t) => words.some((w) => w.startsWith(t) || close(t, w)))) score = 2
    else if (
      campusWords.length &&
      tokens.every((t) => words.some((w) => w.startsWith(t)) || campusWords.some((w) => w.startsWith(t)))
    )
      score = 1.5
    else if (q.length >= 4 && names.some((n) => n.includes(q))) score = 1
    if (score)
      ranked.push({ s, score: score - (s.directoryOnly ? 1.5 : s.change === 'Operating' ? 0.25 : 0) })
  }
  return ranked.sort((a, b) => b.score - a.score).map((r) => r.s)
}

// Prefer the longest full name at each position. IPEDS keywords can include common
// words or marketing terms, so scans only use official names and curated aliases.
type Branch = { next: Map<string, Branch>; schools: School[] }
let trie: Branch | undefined
// Built on the first scan so page load doesn't pay for it.
function nameTrie() {
  if (trie) return trie
  const root: Branch = { next: new Map(), schools: [] }
  for (const { s, names } of index)
    for (const name of names) {
      if (name.length < 3) continue
      let node = root
      for (const word of name.split(' ')) {
        if (!node.next.has(word)) node.next.set(word, { next: new Map(), schools: [] })
        node = node.next.get(word)!
      }
      node.schools.push(s)
    }
  return (trie = root)
}
const coursePrefixes = new Set([
  'ACCT',
  'ANTH',
  'ARCH',
  'ART',
  'ASTR',
  'BIO',
  'BIOL',
  'BUS',
  'BUSI',
  'CHEM',
  'CHM',
  'CIS',
  'COMM',
  'COMP',
  'CS',
  'CSC',
  'CSCI',
  'DES',
  'ECE',
  'ECO',
  'ECON',
  'ED',
  'EDU',
  'EDUC',
  'EE',
  'ENG',
  'ENGL',
  'ENGR',
  'ENV',
  'FIN',
  'FREN',
  'GEOG',
  'GEOL',
  'GERM',
  'HIS',
  'HIST',
  'HUM',
  'IS',
  'IT',
  'LAW',
  'MAT',
  'MATH',
  'ME',
  'MED',
  'MGT',
  'MIS',
  'MKT',
  'MTH',
  'MUS',
  'NUR',
  'NURS',
  'PHIL',
  'PHY',
  'PHYS',
  'POL',
  'POLI',
  'POLS',
  'PSY',
  'PSYC',
  'REL',
  'SOC',
  'SOCI',
  'SPAN',
  'STAT',
  'THEO',
])
const monthOrTerm = new Set([
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'SEPT',
  'OCT',
  'NOV',
  'DEC',
  'FALL',
  'SPR',
  'SUM',
  'WIN',
])
const noisePrefix =
  /(?:\b(?:acct|account|id|student\s*id|order|invoice|inv|ref|reference|receipt|case|conf|confirmation|ext|extension|course|crn|sec|section|catalog|dept|box|p\.?\s*o\.?\s*box|suite|ste|apt|room|rm|unit|zip|tel|phone|fax|no|num|number)\b\s*[:.#-]*\s*|#\s*)$/i
const yearCueBefore = /\b(?:last\s+year(?:\s+attended)?|attended|graduated|class\s+of)\b/i
const yearCueAfter = /\b(?:graduate|graduated)\b/i
// Dates that describe the document or the student, not attendance.
const otherDateCue =
  /(?:\b(?:printed|print\s+date|date\s+printed|date\s+issued|issue\s+date|issued\s+on|copyright|dob|date\s+of\s+birth|birth\s*date|born)\b|©)[^A-Za-z]*$/i

function isStreetNumber(afterLine: string) {
  const m = afterLine.match(
    /^\s+(?:[NSEW]\.?\s+)?(?:[A-Za-z0-9'.-]+\s+){1,3}(st|street|ave|avenue|rd|road|blvd|boulevard|dr|drive|ln|lane|ct|court|way|pl|place|pkwy|parkway|hwy|highway|cir|circle|ter|terrace|trl|trail|pike|plaza|sq|square|loop|rte|route|tpke|turnpike)\.?(?=$|[\s,;:])/i,
  )
  if (!m) return false
  const suffix = m[1].toLowerCase()
  const rest = afterLine.slice(m[0].length)
  if (
    suffix === 'st' &&
    /^\s+[A-Z][a-z]+/.test(rest) &&
    !/^\s+(?:Suite|Ste|Apt|Unit|Floor|Fl|Room|Rm|Box|Bldg|Building)\b/i.test(rest) &&
    // "1950 Main St. Philadelphia, PA" is still an address.
    !/^\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?,?\s+[A-Z]{2}\b/.test(rest)
  ) {
    return false
  }
  return true
}

function extractYear(text: string, s: School | undefined) {
  const currentYear = new Date().getFullYear()
  // Cap at the school's closure year, not a single campus's, so a late year on an
  // early-closing campus still reaches guide() and shows its closure warning.
  const closedEnd = s && s.change === 'Closed' ? s.end : undefined
  const maxYear = closedEnd ? Math.min(currentYear, closedEnd) : currentYear
  const valid: { year: string; preferred: boolean }[] = []

  for (const m of text.matchAll(/\b((?:18|19|20)\d\d)\b/g)) {
    const year = m[1]
    if (Number(year) > maxYear) continue
    const start = m.index!
    const end = start + 4
    const lineStart = text.lastIndexOf('\n', start - 1) + 1
    const lineEndIdx = text.indexOf('\n', end)
    const lineEnd = lineEndIdx === -1 ? text.length : lineEndIdx
    const beforeLine = text.slice(lineStart, start)
    const afterLine = text.slice(end, lineEnd)

    // Phone numbers (e.g. 555-2000, (865) 555-2000, 865.555.2000, 1800-555-1234)
    if (/(?:\(\d{3}\)\s*|\b\d{3}[-.\s])\d{3}[-.\s]+$/.test(beforeLine)) continue
    if (/\b\d{3}[-.]$/.test(beforeLine)) continue
    if (/^[-.]\d{3}[-.]\d{4}\b/.test(afterLine)) continue

    // Hyphenated IDs / ZIP+4 / non-year codes (preserving year ranges 1989-1999 and ISO dates 2000-05-15)
    const prevDigits = beforeLine.match(/\b(\d+)-$/)
    if (prevDigits && !/^(?:18|19|20)\d\d$/.test(prevDigits[1])) continue
    const nextDigits = afterLine.match(/^-(\d+)\b/)
    if (nextDigits && nextDigits[1].length >= 3 && !/^(?:18|19|20)\d\d$/.test(nextDigits[1]))
      continue
    const prevAlpha = beforeLine.match(/\b([A-Za-z]{2,5})-$/)
    if (prevAlpha && !monthOrTerm.has(prevAlpha[1].toUpperCase())) continue

    // Account, ID, box, room, course, or phone labels
    if (noisePrefix.test(beforeLine)) continue

    // Course codes like "CS 2010", "MATH 1950", or "DEPT 2001 - Intro..."
    const deptMatch = beforeLine.match(/\b([A-Z]{2,4})\s+$/)
    if (deptMatch) {
      const dept = deptMatch[1]
      if (
        coursePrefixes.has(dept) ||
        (/^\s*(?:[-–—:]|\b(?:intro|introduction|principles|fundamentals|advanced|seminar|lab|credits?|cr\.?|hrs?|hours?|grade)\b)/i.test(
          afterLine,
        ) &&
          !states[dept])
      ) {
        continue
      }
    }

    // Street addresses like "1950 Main St" or "2001 N. Oak Ave"
    if (isStreetNumber(afterLine)) continue

    // Printed, issued, copyright and birth dates
    if (otherDateCue.test(beforeLine.slice(-30))) continue

    // In an attendance range like "Attended 2016-2020", keep only the last year.
    // An unlabeled range stays ambiguous.
    if (
      yearCueBefore.test(beforeLine.slice(-40)) &&
      /^\s*(?:[-–—]|to|through|thru)\s*(?:18|19|20)\d\d\b/i.test(afterLine)
    )
      continue

    const preferred =
      yearCueBefore.test(beforeLine.slice(-40)) || yearCueAfter.test(afterLine.slice(0, 25))
    valid.push({ year, preferred })
  }

  const preferredYears = [...new Set(valid.filter((v) => v.preferred).map((v) => v.year))]
  if (preferredYears.length === 1) return preferredYears[0]
  if (preferredYears.length > 1) return ''
  const allYears = [...new Set(valid.map((v) => v.year))]
  return allYears.length === 1 ? allYears[0] : ''
}

export function detect(text: string) {
  const words = normalize(text).split(' ')
  const found = new Set<School>()
  const root = nameTrie()
  for (let i = 0; i < words.length; i++) {
    let node: Branch | undefined = root
    let longest: School[] = []
    for (let j = i; node && j < words.length; j++) {
      node = node.next.get(words[j])
      if (node?.schools.length) {
        longest = node.schools
        i = j
      }
    }
    longest.forEach((s) => found.add(s))
  }
  const candidates = [...found]
  const s = candidates.length === 1 ? candidates[0] : undefined
  const campus = s ? matchCampus(s, text) : ''
  const year = extractYear(text, s)
  return { school: s, candidates, year, campus }
}

export const campusEnd = (s: School, campus: string) =>
  s.id === 'briarcliffe' && campus === 'Lynbrook' ? 1998 : s.end
export const campusSource = (s: School, campus: string) =>
  s.id === 'itt'
    ? campus === 'Massachusetts'
      ? ittMA
      : campus === 'Other state'
        ? parchment
        : s.source
    : s.source

export type Guidance = { title: string; text: string; action: string; url: string; confirmed: boolean }
export function guide(s: School, campus: string, year: string, doc: Doc): Guidance {
  const src = campusSource(s, campus)
  const unsure = (title: string, text: string, url = src): Guidance => ({
    title,
    text,
    url,
    action: 'Check official guidance',
    confirmed: false,
  })
  const provider = (
    title: string,
    text: string,
    url: string,
    action = 'View request instructions',
  ): Guidance => ({ title, text, url, action, confirmed: true })
  const y = Number(year)
  const end = campusEnd(s, campus)
  if (year && (!/^\d{4}$/.test(year) || y < 1600 || y > new Date().getFullYear()))
    return unsure('Check the year', 'Use a four-digit year for when you finished or left the school.')
  if (s.change === 'Operating') {
    if (doc === docs[0])
      return provider(
        'Registrar’s office',
        s.note ||
          'Follow the school’s transcript instructions for current or former students. Check which campus and program the order covers before paying.',
        s.source,
        'Open transcript instructions',
      )
    const url = doc === docs[1] ? s.diploma : doc === docs[2] ? s.verification : undefined
    if (url)
      return provider(
        'Registrar’s office',
        'Check the school’s requirements for ' +
          doc.toLowerCase() +
          ' requests, including any program restrictions.',
        url,
      )
    return {
      ...unsure(
        'Check with the registrar',
        'We haven’t confirmed how to request this document. Use the contact details on the school’s transcript page to ask who can help.',
      ),
      action: 'Open transcript page',
    }
  }
  if (end && y > end && s.change === 'Closed')
    return unsure(
      'Check your school or year',
      'This campus closed in ' +
        end +
        '. Choose the last year you attended, or check for a school with a similar name.',
    )
  if (s.directoryOnly) {
    const text = s.end
      ? 'IPEDS reports a closure in ' +
        s.end +
        '. We have no confirmed records holder. Ask the state licensing agency in ' +
        states[s.state] +
        ' who received records for this campus. Include the school name, city and last year attended.'
      : 'This college appears in the 2024 federal directory. Confirm its current status and look for the registrar on its official website. We have no confirmed request instructions for this school.'
    return {
      ...unsure(
        s.end ? 'Find the state records contact' : 'Start with College Navigator',
        text,
        s.end ? 'https://www.ed.gov/about/contact-us/state-contacts' : s.source,
      ),
      action: s.end ? 'Find state contacts' : 'Open federal listing',
    }
  }
  if (s.unavailable)
    return unsure(
      'Records not available',
      s.note ||
        'The official state listing reports that records for this school have been destroyed and are not available.',
      s.source,
    )
  if (s.id === 'uarts' && doc !== docs[0])
    return unsure(
      'Moore holds transcripts only',
      'Moore did not receive other UArts records for release. Check Pennsylvania’s closed school guidance before placing an order.',
    )
  if (s.id === 'saint-rose' && doc !== docs[4])
    return provider(
      s.holder,
      'Follow the instructions for ' +
        doc.toLowerCase() +
        ' requests on the College of Saint Rose records page.',
      s.action!,
    )
  if (s.campuses && !s.campuses.includes(campus))
    return unsure('Select your campus', 'The correct records office can depend on where you studied.')
  if (s.id === 'itt') {
    const unconfirmed = (url: string) =>
      unsure(
        'Availability unconfirmed',
        'We have no verified route for this document. Ask the listed transcript contact whether they hold a copy before paying a fee.',
        url,
      )
    if (campus === 'Other state')
      return doc === docs[0]
        ? unsure(
            'Confirm your state’s instructions',
            'Look for ITT Technical Institute in Parchment and verify the states and years covered by the listing.',
            parchment,
          )
        : unconfirmed(parchment)
    if (campus === 'Massachusetts')
      return doc === docs[0]
        ? provider(
            'Parchment',
            'Massachusetts directs former ITT students to Parchment regardless of year. See the state listing for details.',
            ittMA,
          )
        : unconfirmed(ittMA)
    if (!y)
      return unsure(
        'Enter your last year',
        'Tennessee routes ITT records differently before and after the start of 2001.',
      )
    if (y < 2001)
      return doc === docs[0]
        ? provider(
            'Tennessee Higher Education Commission',
            'Tennessee holds ITT records for students who finished or withdrew before 2001. The $10 processing fee is nonrefundable even if a record is missing.',
            tn,
          )
        : unconfirmed(tn)
    return doc === docs[0]
      ? provider(
          'Parchment',
          'For 2001 and later, Tennessee directs you to Parchment. Search for ITT Technical Institute and choose the 2001–2016 listing.',
          parchment,
          'Open Parchment',
        )
      : unconfirmed(parchment)
  }
  if (doc !== docs[0] && !(s.id === 'alliance' && doc === docs[1]))
    return unsure(
      'Availability unconfirmed',
      'We have no verified route for this document. Ask the listed transcript contact whether they hold a copy before paying a fee.',
      s.action || s.source,
    )
  if (s.id === 'newenglandinstituteofart') {
    if (!y)
      return unsure(
        'Enter your last year',
        'The state lists a separate contact for graduates before 1997.',
      )
    if (y < 1997)
      return provider(
        'Massachusetts Department of Higher Education',
        'Use the pre-1997 graduate instructions on the state page, including for predecessor schools.',
        s.source,
      )
  }
  return provider(
    s.holder,
    s.note ||
      'Use the official listing for ' +
        s.name +
        ' to find the transcript contact and confirm the ordering process.',
    s.action || s.source,
    s.action ? 'View request instructions' : 'View official listing',
  )
}
