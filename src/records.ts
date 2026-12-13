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

// A current registrar may also handle records under another institution’s name.
export function relatedSchools(s: School) {
  if (s.unavailable) return []
  return schools.filter((other) =>
    other.unavailable
      ? false
      : s.change === 'Operating'
        ? other.change !== 'Operating' && other.holder === s.name
        : other.change === 'Operating' && s.holder === other.name,
  )
}

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’ʻ.]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
export const locationLabel = (s: School) =>
  s.id === 'itt'
    ? 'Multiple campuses, US'
    : s.city === states[s.state]
      ? s.city
      : s.city + ', ' + s.state

// Allow a one-letter error without silently choosing between similar schools.
function close(word: string, other: string) {
  if (word.length < 5 || Math.abs(word.length - other.length) > 1) return false
  if (word.length > other.length) [word, other] = [other, word]
  let i = 0
  while (i < word.length && word[i] === other[i]) i++
  return word.slice(i + (word.length === other.length ? 1 : 0)) === other.slice(i + 1)
}
const ittRegions: Record<string, string[]> = {
  Tennessee: ['tn', 'tennessee', 'knoxville', 'nashville', 'cordova', 'memphis'],
  Massachusetts: ['ma', 'massachusetts', 'norwood', 'wilmington'],
}
export function matchCampus(s: School, text: string) {
  const clean = ' ' + normalize(text) + ' '
  const matched = s.campuses?.filter((c) => {
    const words = s.id === 'itt' ? ittRegions[c] || [] : c.split(/ \(formerly |\)/).filter(Boolean)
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
const az = [...directory].sort((a, b) => a.name.localeCompare(b.name))
const index = az.map((s) => {
  const names = [
    ...new Set(
      [s.name, ...(s.aliases || []), s.federal?.name, ...(s.federal?.names?.map((n) => n[1]) || [])]
        .filter(Boolean)
        .map((n) => normalize(n!)),
    ),
  ]
  const keywords = s.federal?.keywords?.map(normalize) || []
  const locations = [
    s.city,
    s.state,
    states[s.state],
    ...(s.id === 'itt' ? Object.values(ittRegions).flat() : s.campuses || []),
  ]
  const words = normalize([...names, ...locations, ...keywords].join(' ')).split(' ')
  return { s, names, words, keywords }
})
export function search(term: string) {
  const q = normalize(term)
  if (!q) return az
  const tokens = q.split(' ')
  const ranked = []
  for (const { s, names, words, keywords } of index) {
    let score = 0
    if (names.includes(q)) score = 9
    else if (s.id === 'itt' && Object.values(ittRegions).flat().includes(q)) score = 4.7
    else if (keywords.includes(q)) score = 7
    else if (names.some((n) => n.startsWith(q))) score = 6
    else if (names.some((n) => n.includes(q))) score = 5
    else if (tokens.every((t) => words.some((w) => w.startsWith(t)))) score = 3
    else if (tokens.every((t) => words.some((w) => w.startsWith(t) || close(t, w)))) score = 1
    if (score)
      ranked.push({ s, score: score - (s.directoryOnly ? 1.5 : s.change === 'Operating' ? 0.25 : 0) })
  }
  return ranked.sort((a, b) => b.score - a.score).map((r) => r.s)
}

// Prefer the longest full name at each position. IPEDS keywords can include common
// words or marketing terms, so scans only use official names and curated aliases.
type Branch = { next: Map<string, Branch>; schools: School[] }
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
export function detect(text: string) {
  const words = normalize(text).split(' ')
  const found = new Set<School>()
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
  const years = [...new Set(text.match(/\b(?:18|19|20)\d\d\b/g))]
  const s = candidates.length === 1 ? candidates[0] : undefined
  const campus = s ? matchCampus(s, text) : ''
  return { school: s, candidates, year: years.length === 1 ? years[0] : '', campus }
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
