import { lazy, Suspense, useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  Download as DownloadIcon,
  Flag,
  GitFork,
  MapPinned,
  ShieldCheck,
} from 'lucide-react'
import {
  type School,
  type Doc,
  type Guidance,
  campusEnd,
  campusSource,
  directory,
  ittMA,
  ma,
  relatedSchools,
  locationLabel,
  guide,
  docs,
  search,
  schools,
} from './records'
import { documentNames, spanishCampus, spanishLocation, spanishStatus } from './spanish'
import Status from './Status'
import { labels, type Check } from './checks'
import snapshot from './links.json'

const ClosureMap = lazy(() => import('./Map'))
const checks = snapshot as Record<string, Check>
const date = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
const tabs = [
  { key: 'map', label: 'Closure map', icon: MapPinned },
  { key: 'paths', label: 'Records paths', icon: GitFork },
  { key: 'links', label: 'Link monitor', icon: ShieldCheck },
]

export function Explore({ path, params }: { path: string; params: URLSearchParams }) {
  return (
    <section className="wrap subpage explore">
      <div className="tabs">
        {tabs.map(({ key, label, icon: Icon }) => (
          <a href={'#/' + key} key={key} aria-current={path === key ? 'page' : undefined}>
            <Icon size={18} />
            {label}
          </a>
        ))}
      </div>
      {path === 'map' ? (
        <Suspense fallback={<p>Loading map…</p>}>
          <ClosureMap params={params} />
        </Suspense>
      ) : path === 'paths' ? (
        <Paths params={params} />
      ) : (
        <Monitor params={params} />
      )}
    </section>
  )
}

type Selection = { s: School; doc: Doc; campus: string; year: string }
function Node({ s }: { s: School }) {
  return (
    <a href={'#/school/' + s.id} className="pathNode">
      <span>
        {s.name}
        <small>{locationLabel(s)}</small>
      </span>
      <Status s={s} />
      <ChevronRight size={15} />
    </a>
  )
}
function Arrow({ text }: { text: string }) {
  return (
    <div className="connector">
      <ArrowDown size={17} />
      {text}
    </div>
  )
}
export function RecordPath({ s, doc, campus, year }: Selection) {
  const related = relatedSchools(s)
  const operating = s.change === 'Operating'
  const names = s.federal?.names
  const result = guide(s, campus, year, doc)
  const details = s.aliases?.filter((a) => !names?.some((n) => n[1] === a))
  const end = campusEnd(s, campus)
  return (
    <div className="history">
      <h2>
        {operating ? 'About this listing' : s.directoryOnly ? 'Federal listing' : 'Records history'}
      </h2>
      {Boolean(details?.length) && <p>Also listed as {details?.join(', ')}</p>}
      {operating && (
        <p>For current and former students of {s.name}. Choose the name on your school records.</p>
      )}
      {names && (
        <div className="nameChain">
          {names.map(([when, name], i) => (
            <div key={when}>
              {i > 0 && <Arrow text="Listed under a new name" />}
              <div className="past">
                <small>IPEDS · {when}</small>
                {name}
              </div>
            </div>
          ))}
          <small>Years show the first appearance of each name in the files we used.</small>
        </div>
      )}
      {!operating && !s.directoryOnly && (
        <div className="origin">
          <div className="past">
            <small>
              {s.change} {end} {campus && ' · ' + campus}
            </small>
            {s.name}
          </div>
          {s.history?.map(([when, text]) => (
            <p key={when}>
              <strong>{when}</strong> · {text}
            </p>
          ))}
          <Arrow text={result.confirmed ? doc + ' requests' : 'Next step'} />
          <div className="receiver">
            {result.title}
            <small>
              {result.confirmed
                ? 'Records contact'
                : s.unavailable && result.title === 'Records not available'
                  ? 'Official state notice'
                  : 'Check details before ordering'}
            </small>
          </div>
        </div>
      )}
      {s.directoryOnly && (
        <p className="federalText">
          {s.end
            ? 'IPEDS recorded a closure in ' + s.end + '. This may refer to just one campus.'
            : 'The 2024 directory does not establish whether the school is operating today.'}{' '}
          Check the city and school name carefully.
          {s.federal?.domain && ' Website listed in IPEDS · ' + s.federal.domain}
        </p>
      )}
      {related.length > 0 && (
        <div className="related">
          <h3>
            {operating ? 'Other schools with records here' : 'Did you attend this college instead?'}
          </h3>
          <div className="branches">
            {related.map((other) => (
              <Node key={other.id} s={other} />
            ))}
          </div>
          {operating && (
            <>
              <Arrow text="Transcript records held by" />
              <div className="receiver">{s.name}</div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

function Paths({ params }: { params: URLSearchParams }) {
  const [q, setQ] = useState('')
  const requestedId = params.get('id')
  const selected = requestedId
    ? directory.find((s) => s.id === requestedId)
    : schools.find((s) => s.id === 'us-pace')!
  const candidates = q
    ? search(q)
        .filter((s) => !s.directoryOnly || s.federal?.names)
        .slice(0, 10)
    : ['us-pace', 'alliance', 'uarts', 'us-umassd', 'us-bu', 'nces-128896'].map((id) =>
        directory.find((s) => s.id === id)!,
      )
  const page = selected ? '#/school/' + selected.id : '#/directory'
  return (
    <>
      <h1>Follow the records</h1>
      <p>See how school names changed and where students can request records today.</p>
      <div className="pathsGrid">
        <div>
          <label>
            Find a school or former name
            <input
              type="search"
              value={q}
              placeholder="Try Nyack College"
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
          <div className="pathChoices">
            {candidates.map((s) => (
              <a
                key={s.id}
                href={'#/paths?id=' + s.id}
                aria-current={s === selected ? 'page' : undefined}
              >
                {s.name}
                <ChevronRight size={17} />
              </a>
            ))}
            {!candidates.length && (
              <p>
                No history found.{' '}
                <a className="link" href={'#/directory?q=' + encodeURIComponent(q)}>
                  Search all schools
                </a>
              </p>
            )}
          </div>
        </div>
        <div className="panel pathView">
          {selected ? (
            <>
              <div className="sectionbar">
                <a href={page}>
                  {selected.name} <ArrowUpRight size={17} />
                </a>
                <Status s={selected} />
              </div>
              <RecordPath s={selected} campus={selected.campuses?.[0] || ''} year="" doc={docs[0]} />
              <a href={page} className="primary">
                View guidance <ChevronRight size={16} />
              </a>
              <a
                className="sourceLine"
                href={selected.source}
                target="_blank"
                rel="noreferrer"
              >
                Official source <span aria-hidden="true">↗</span>
              </a>
            </>
          ) : (
            <div className="empty">
              <h2>School not found</h2>
              <p>
                We couldn’t find a school with that address. Choose a listing on the left or search the
                directory.
              </p>
              <a className="link" href="#/directory">
                Browse the school directory <ChevronRight size={16} />
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
const extraLinks: Record<string, { name: string; href: string }> = {
  [ma]: { name: 'Massachusetts closed institution directory', href: '#/directory?state=MA' },
  [ittMA]: {
    name: 'ITT Technical Institute (Massachusetts)',
    href: '#/school/itt?campus=Massachusetts',
  },
}
const latestCheck = Object.values(checks).reduce(
  (latest, c) => (c.checked > latest ? c.checked : latest),
  '',
)
const list = Object.entries(checks)
  .map(([url, c]) => {
    const associated = schools.filter((s) =>
      [s.source, s.action, s.verification, s.diploma].includes(url),
    )
    const extra = extraLinks[url]
    return { url, c, associated, extra }
  })
  .sort((a, b) => Number(a.c.status === 'ok') - Number(b.c.status === 'ok'))
export function Health({ url }: { url: string }) {
  const c = checks[url]
  return c ? (
    <div className="health">
      <a href={'#/links?q=' + encodeURIComponent(url)}>
        <ShieldCheck size={16} /> {labels[c.status]} · {date(c.checked)} <ChevronRight size={15} />
      </a>
      {c.webReview && <small>Separate web review found transcript instructions.</small>}
    </div>
  ) : null
}
function Monitor({ params }: { params: URLSearchParams }) {
  const [q, setQ] = useState(params.get('q') || '')
  const [filter, setFilter] = useState('')
  const filtered = list.filter(
    ({ url, c, associated, extra }) =>
      (!filter || c.status === filter) &&
      [url, extra?.name || '', ...associated.map((s) => s.name)]
        .join(' ')
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  )
  const [limit, setLimit] = useState(20)
  return (
    <>
      <h1>Link monitor</h1>
      <p>
        Snapshot from {date(latestCheck)} · {list.length} official links. A successful response
        doesn’t guarantee access to a record. Inconclusive checks include timeouts and blocked requests.
      </p>
      <div className="checkFilters">
        {[['', 'All links'], ...Object.entries(labels)].map(([key, label]) => (
          <button
            key={key}
            aria-pressed={key === filter}
            onClick={() => {
              setFilter(key)
              setLimit(20)
            }}
          >
            {label} <b>{list.filter(({ c }) => !key || c.status === key).length}</b>
          </button>
        ))}
      </div>
      <label>
        Search schools or URLs
        <input
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setLimit(20)
            const term = e.target.value.trim()
            history.replaceState(
              {},
              '',
              '#/links' + (term ? '?' + new URLSearchParams({ q: term }) : ''),
            )
          }}
          placeholder="School name or web address"
        />
      </label>
      <div className="panel watch">
        {filtered.slice(0, limit).map(({ url, c, associated, extra }) => (
          <div key={url}>
            <div>
              <div className="checkNames">
                {associated.map((s) => (
                  <a key={s.id} href={'#/school/' + s.id}>
                    {s.name}
                  </a>
                ))}
                {extra && <a href={extra.href}>{extra.name}</a>}
              </div>
              <a className="sourceLine" href={url} target="_blank" rel="noreferrer">
                {url} <span aria-hidden="true">↗</span>
              </a>
              {c.destination && <small>Redirects to {c.destination}</small>}
              {c.webReview && (
                <small>
                  Transcript instructions found in a separate web review on {date(c.checked)}.
                </small>
              )}
            </div>
            <div>
              <span className={'status check-' + c.status}>{labels[c.status]}</span>
              <small>{c.code ? 'HTTP ' + c.code : 'No response'}</small>
              <small>
                {c.lastSuccess ? 'Last success · ' + date(c.lastSuccess) : 'No successful check logged'}
              </small>
            </div>
          </div>
        ))}
        {!filtered.length && <p>No links match these filters.</p>}
      </div>
      {limit < filtered.length && (
        <button className="outlined more" onClick={() => setLimit(limit + 20)}>
          Show more links
        </button>
      )}
    </>
  )
}

function save(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = name + '.txt'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
export function Download({
  s,
  campus,
  year,
  doc,
  result,
  source,
  draft,
  es,
}: Selection & { result: Guidance; source?: string; draft: string; es: boolean }) {
  const end = campusEnd(s, campus)
  const officialSource = source || (s.change === 'Operating' ? result.url : campusSource(s, campus))
  const sections = [
    [es ? 'Last Registrar  /  Guía de solicitud' : 'Last Registrar  /  Records request guide'],
    [
      s.name,
      es ? spanishLocation(s) : locationLabel(s),
      (es ? spanishStatus(s.change) : s.change) + (end ? ' ' + end : ''),
      campus && (es ? spanishCampus(campus) : campus),
      year && (es ? 'Último año de asistencia: ' : 'Last attended: ') + year,
      es ? documentNames[docs.indexOf(doc)] : doc,
    ].filter(Boolean),
    [
      result.confirmed
        ? es
          ? 'Dónde solicitar'
          : 'Where to request'
        : es
          ? 'Sin confirmar'
          : 'Needs confirmation',
      result.title,
      result.text,
      result.url,
    ],
    [es ? 'Fuente oficial' : 'Official source', officialSource],
    [
      es
        ? 'Confirma los costos y la disponibilidad antes de hacer el pedido. No envíes identificadores personales por correo.'
        : 'Confirm availability and fees before ordering. Avoid sending personal identifiers by email.',
    ],
    [draft],
  ]
  const content = sections.map((sec) => sec.join('\n')).join('\n\n')
  return (
    <button onClick={() => save(s.id + '-guide', content)}>
      <DownloadIcon size={17} />
      {es ? 'Descargar guía' : 'Download guide'}
    </button>
  )
}
export function Correction({ school, query }: { school?: School; query?: string }) {
  const [note, setNote] = useState('')
  const [name, setName] = useState(query || '')
  const [edited, setEdited] = useState(false)
  const [savedReport, setSavedReport] = useState(false)
  useEffect(() => {
    if (!edited) setName(query || '')
  }, [query, edited])
  return (
    <details className="correction">
      <summary>
        <Flag size={15} /> {school ? 'Report a problem' : 'Suggest a missing school'}
      </summary>
      <p>
        Prepare a report to share with the directory team. This prototype saves a file on your device.
        Nothing is sent. Leave out student details.
      </p>
      {!school && (
        <label>
          School and city
          <input
            value={name}
            placeholder="School name and location"
            onChange={(e) => {
              setEdited(true)
              setName(e.target.value)
            }}
          />
        </label>
      )}
      <label>
        What should change?
        <textarea
          maxLength={1000}
          value={note}
          onChange={(e) => {
            setNote(e.target.value)
            setSavedReport(false)
          }}
          placeholder="Describe the issue and include an official source if available."
        />
      </label>
      <button
        className="outlined"
        disabled={!note.trim() || (!school && !name.trim())}
        onClick={() => {
          save(
            'directory-report',
            [school?.name || name.trim(), school?.id, school?.source, note.trim()]
              .filter(Boolean)
              .join('\n'),
          )
          setSavedReport(true)
        }}
      >
        Download report
      </button>
      <small role="status">{savedReport ? 'Report saved to your downloads.' : ''}</small>
    </details>
  )
}
