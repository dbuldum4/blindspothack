import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  Copy,
  ExternalLink,
  FileText,
  GraduationCap,
  Landmark,
  MapPin,
  Menu,
  Printer,
  ScanLine,
  Search,
  ShieldCheck,
  X,
  Info,
  Inbox,
  Mail,
  ChevronRight,
} from 'lucide-react'
import {
  campusSource,
  docs,
  guide,
  matchCampus,
  normalize,
  locationLabel,
  ma,
  ny,
  pa,
  directory as allSchools,
  ipedsSource,
  ittStates,
  operatingCount,
  schools,
  search,
  states,
  statuses,
  tn,
  type School,
  type Doc,
} from './records.ts'
import { spanishCampus, spanishDraft, spanishGuide, documentNames } from './spanish'
import Scan from './Scan'
import { Explore, RecordPath, Health, Download, Correction } from './Explore'

import Status from './Status'
import './styles.css'
import './explore.css'

const schoolLink = (s: School, query = '') => {
  const campus = matchCampus(s, query)
  return '#/school/' + s.id + (campus ? '?' + new URLSearchParams({ campus }) : '')
}
function MatchLabel({ s, q }: { s: School; q: string }) {
  const nq = normalize(q)
  const alias = nq && s.aliases?.find((n) => normalize(n).includes(nq))
  return (
    <small>
      {locationLabel(s)}
      {s.directoryOnly && ' · Federal listing only'}
      {alias ? ' · ' + alias : ''}
    </small>
  )
}
const baseLink = '#/'
const bookmarkKey = 'last-registrar-schools'
const featured = schools.slice(0, 3)
function savedIds(): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(bookmarkKey) || '[]')
    return allSchools.filter((s) => Array.isArray(ids) && ids.includes(s.id)).map((s) => s.id)
  } catch {
    return []
  }
}
type Bookmarks = { saved: string[]; toggle: (s: School) => void }
function Mark({ s, b, label = false }: { s: School; b: Bookmarks; label?: boolean }) {
  const selected = b.saved.includes(s.id)
  return (
    <button
      className={'mark ' + (selected ? 'selected' : '') + (label ? ' outlined' : '')}
      aria-label={(selected ? 'Unsave ' : 'Save ') + s.name}
      aria-pressed={selected}
      onClick={() => b.toggle(s)}
    >
      <Bookmark size={18} fill={selected ? 'currentColor' : 'none'} />
      {label && (selected ? 'Saved' : 'Save school')}
    </button>
  )
}
function Logo() {
  return (
    <a href={baseLink} className="logo">
      <img src={import.meta.env.BASE_URL + 'mark.svg'} alt="" />
      Last Registrar
    </a>
  )
}
function Header({ path, count, help }: { path: string; count: number; help: () => void }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const shut = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && shut()
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('header')) shut()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', shut)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', shut)
      document.removeEventListener('click', onClick)
    }
  }, [open])
  return (
    <header>
      <div className="wrap headerin">
        <Logo />
        <button
          className="mobile icon"
          onClick={() => setOpen(!open)}
          aria-label="Navigation menu"
          aria-expanded={open}
          aria-controls="sitenav"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="sitenav" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          <a className={!path ? 'active' : ''} href={baseLink}>
            Find records
          </a>
          <a className={['directory', 'school'].includes(path) ? 'active' : ''} href="#/directory">
            School directory
          </a>
          <a className={['map', 'paths', 'links'].includes(path) ? 'active' : ''} href="#/map">
            Explore
          </a>
          <button onClick={help}>How it works</button>
          <a className={'saves ' + (path === 'saved' ? 'active' : '')} href="#/saved">
            <Bookmark size={18} /> Saved{count > 0 && <span>{count}</span>}
          </a>
        </nav>
      </div>
    </header>
  )
}

function SchoolRow({ s, b, q, state }: { s: School; b: Bookmarks; q: string; state: string }) {
  return (
    <div className="row">
      <a href={schoolLink(s, state + ' ' + q)}>
        <span className="schoolIcon">
          <Landmark size={21} />
        </span>
        <span className="rowname">
          {s.name}
          <MatchLabel s={s} q={q} />
        </span>
        <Status s={s} />
        <ChevronRight size={17} />
      </a>
      {b && <Mark s={s} b={b} />}
    </div>
  )
}

function Finder() {
  const [value, setValue] = useState('')
  const [focus, setFocus] = useState(false)
  const [index, setIndex] = useState(-1)
  const term = value.trim()
  const results = useMemo(() => (term ? search(term) : featured), [term])
  const visible = results.slice(0, 5)
  const directory = term ? '#/directory?q=' + encodeURIComponent(term) : '#/directory'
  return (
    <div
      className="finder"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false)
      }}
    >
      <form
        role="search"
        className="searchbar"
        onSubmit={(e) => {
          e.preventDefault()
          const choice = visible[index] || (results.length === 1 ? results[0] : null)
          window.location.hash = choice ? schoolLink(choice, value) : directory
        }}
      >
        <Search size={23} />
        <input
          type="text"
          placeholder="Enter a school name or city"
          value={value}
          autoComplete="off"
          role="combobox"
          aria-label="School name or city"
          aria-expanded={focus}
          aria-controls={focus ? 'matches' : undefined}
          aria-autocomplete="list"
          aria-activedescendant={focus && index >= 0 ? 'option-' + index : undefined}
          onFocus={() => setFocus(true)}
          onClick={() => setFocus(true)}
          onChange={(e) => {
            setValue(e.target.value)
            setIndex(-1)
            setFocus(true)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setFocus(false)
              setIndex(-1)
            }
            if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
              e.preventDefault()
              setFocus(true)
              setIndex(
                Math.min(visible.length - 1, Math.max(-1, index + (e.key === 'ArrowDown' ? 1 : -1))),
              )
            }
          }}
        />
        {value && (
          <button
            className="icon"
            type="button"
            aria-label="Clear search"
            onClick={(e) => {
              setValue('')
              setIndex(-1)
              e.currentTarget.form?.querySelector('input')?.focus()
            }}
          >
            <X size={18} />
          </button>
        )}
        <button className="primary" aria-label="Search">
          <span>Search</span>
          <ArrowRight size={19} />
        </button>
      </form>
      {focus && (
        <div className="suggestions" onMouseDown={(e) => e.preventDefault()}>
          <div className="eyebrow">{term ? 'Matching schools' : 'Featured schools'}</div>
          <div id="matches" role="listbox" aria-label="Matching schools">
            {visible.map((s, i) => (
              <a
                key={s.id}
                id={'option-' + i}
                role="option"
                aria-selected={index === i}
                href={schoolLink(s, value)}
              >
                <Landmark size={19} />
                <span>
                  {s.name}
                  <MatchLabel s={s} q={value} />
                </span>
                <Status s={s} />
                <ChevronRight size={16} />
              </a>
            ))}
          </div>
          {!results.length && <p>No matches in this directory. Try a former name or city.</p>}
          <a className="all" href={results.length ? directory : '#/directory'}>
            {term && results.length ? 'See all results' : 'Browse school directory'}{' '}
            <ArrowRight size={16} />
          </a>
        </div>
      )}
    </div>
  )
}

function Home({ b, scan }: { b: Bookmarks; scan: () => void }) {
  return (
    <>
      <section className="hero">
        <div className="heroBody">
          <h1>
            Find your academic <em>records</em>
          </h1>
          <p>
            Request transcripts and other records from{' '}
            <a href="#/directory?status=Operating">operating colleges</a>
            <br className="wide" /> and schools that closed, merged, or changed names.
          </p>
          <Finder />
          <button className="scanlink" onClick={scan}>
            <ScanLine size={19} />
            <span>Scan a document</span>
          </button>
        </div>
      </section>
      <section className="wrap features">
        <div className="sectionbar">
          <h2>Featured schools</h2>
          <a href="#/directory">
            View all schools <ArrowRight size={17} />
          </a>
        </div>
        <div className="cards">
          {featured.map((s, i) => (
            <article key={s.id}>
              <a href={schoolLink(s)}>
                <div className={'picture picture' + i}></div>
                <div className="cardbody">
                  <h3>{s.name}</h3>
                  <div className="meta">
                    <MapPin size={15} />
                    {locationLabel(s)}
                  </div>
                  <div className="cardbottom">
                    <Status s={s} />
                    <ArrowRight size={19} />
                  </div>
                </div>
              </a>
              <Mark s={s} b={b} />
            </article>
          ))}
        </div>
      </section>
      <div className="wrap discovery">
        <a href="#/map">
          <MapPin />
          Closure map
          <ArrowRight />
        </a>
        <a href="#/paths">
          <Landmark />
          Records paths
          <ArrowRight />
        </a>
        <a href="#/links">
          <ShieldCheck />
          Link monitor
          <ArrowRight />
        </a>
      </div>
    </>
  )
}
function Dropdown({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: [string, string][]
}) {
  return (
    <label>
      {label}
      <span className="select">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map(([v, l]) => (
            <option value={v} key={v}>
              {l}
            </option>
          ))}
        </select>
        <ChevronDown size={16} />
      </span>
    </label>
  )
}
function validState(raw: string | null) {
  const code = (raw || '').trim().toUpperCase()
  return states[code] ? code : ''
}
function Directory({
  b,
  params,
  onlySaved,
}: {
  b: Bookmarks
  params: URLSearchParams
  onlySaved: boolean
}) {
  const [q, setQ] = useState(params.get('q') || '')
  const [state, setState] = useState(() => validState(params.get('state')))
  const [status, setStatus] = useState(
    () =>
      statuses.find((v) => v.toLowerCase() === (params.get('status') || '').trim().toLowerCase()) ||
      '',
  )
  const [limit, setLimit] = useState(20)
  const matches = useMemo(() => search(q), [q])
  const all = matches.filter(
    (s) =>
      (!status || s.change === status) &&
      (!state || s.state === state || (s.id === 'itt' && ittStates.has(state))) &&
      (!onlySaved || b.saved.includes(s.id)),
  )
  function update(term: string, region: string, nextStatus = status) {
    setState(region)
    setStatus(nextStatus)
    setQ(term)
    setLimit(20)
    const p = new URLSearchParams()
    if (term) p.set('q', term)
    if (region) p.set('state', region)
    if (nextStatus) p.set('status', nextStatus)
    history.replaceState({}, '', location.hash.split('?')[0] + (p.size ? '?' + p : ''))
  }
  return (
    <section className="wrap subpage directory">
      <a className="back" href={baseLink}>
        <ArrowLeft size={16} /> Find records
      </a>
      <h1>{onlySaved ? 'Saved schools' : 'School directory'}</h1>
      <p>
        {onlySaved
          ? 'These bookmarks are stored in this browser.'
          : `Search ${allSchools.length.toLocaleString('en-US')} listings across all 50 states and DC. Federal listings alone don’t confirm current status or transcript access.`}
      </p>
      <div className="filters">
        <label>
          School name or city
          <span className="filterinput">
            <Search size={20} />
            <input
              type="search"
              value={q}
              onChange={(e) => update(e.target.value, state)}
              placeholder="Search the directory"
            />
          </span>
        </label>
        <Dropdown
          label="State"
          value={state}
          onChange={(s) => update(q, s)}
          options={[['', 'All states'], ...Object.entries(states)]}
        />
        <Dropdown
          label="School status"
          value={status}
          onChange={(value) => update(q, state, value)}
          options={[['', 'All statuses'], ...statuses.map((v): [string, string] => [v, v])]}
        />
      </div>
      <div className="sectionbar">
        <small aria-live="polite">
          {all.length.toLocaleString('en-US')} {all.length === 1 ? 'listing' : 'listings'}
        </small>
        {(q || state || status) && (
          <button className="link" onClick={() => update('', '', '')}>
            Clear filters
          </button>
        )}
      </div>
      <div className="panel">
        {all.slice(0, limit).map((s) => (
          <SchoolRow s={s} key={s.id} b={b} q={q} state={state} />
        ))}
        {!all.length && (
          <div className="empty">
            <Inbox />
            <h2>{onlySaved && !b.saved.length ? 'No saved schools yet' : 'No schools found'}</h2>
            {onlySaved && !b.saved.length ? (
              <>
                <p>Use the bookmark on a school to keep it here.</p>
                <a className="link" href="#/directory">
                  Browse the directory <ArrowRight size={16} />
                </a>
              </>
            ) : (
              <>
                <p>
                  Try a different spelling, former name, or campus city. Coverage is limited to selected
                  schools.
                </p>
                <Correction query={q} />
                <Out url="https://www.ed.gov/about/contact-us/faqs">
                  US Department of Education guidance
                </Out>
              </>
            )}
          </div>
        )}
      </div>
      {all.length > limit && (
        <button className="outlined more" onClick={() => setLimit(limit + 20)}>
          Show more schools <ChevronDown size={16} />
        </button>
      )}
    </section>
  )
}

function Out({
  url,
  children,
  primary = false,
}: {
  url: string
  children: ReactNode
  primary?: boolean
}) {
  return (
    <a className={primary ? 'primary' : 'link'} href={url} target="_blank" rel="noreferrer">
      {children}
      {primary ? <ArrowUpRight size={18} /> : <ExternalLink size={14} />}
    </a>
  )
}

function Record({
  s,
  b,
  params,
  openDraft,
}: {
  s: School
  b: Bookmarks
  params: URLSearchParams
  openDraft: (v: string, es: boolean) => void
}) {
  const [es, setEs] = useState(params.get('lang') === 'es')
  const [year, setYear] = useState((params.get('year') || '').replace(/\D/g, '').slice(0, 4))
  // Don't guess a campus: the records office can depend on it.
  const [campus, setCampus] = useState(s.campuses?.find((c) => c === params.get('campus')) || '')
  const [doc, setDoc] = useState<Doc>(docs.find((d) => d === params.get('record')) || docs[0])
  useEffect(() => {
    const details = new URLSearchParams()
    if (es) details.set('lang', 'es')
    if (campus) details.set('campus', campus)
    if (year) details.set('year', year)
    if (doc !== docs[0]) details.set('record', doc)
    const url = schoolLink(s) + (details.size ? '?' + details : '')
    if (url !== location.hash) history.replaceState({}, '', url)
  }, [s, campus, year, doc, es])
  const route = guide(s, campus, year, doc)
  const result = es ? spanishGuide(s, doc, route) : route
  const operating = s.change === 'Operating'

  const source = operating ? result.url : campusSource(s, campus)
  const altId = { briarcliff: 'briarcliffe', briarcliffe: 'briarcliff' }[s.id]
  const alt = altId ? schools.find((other) => other.id === altId) : undefined
  const draft = es
    ? spanishDraft(s, doc, campus, year)
    : `Subject: ${doc} request — ${s.name}

Dear Records Office,

I attended ${s.name} (${campus || locationLabel(s)})${year ? ' through ' + year : ''}. I am trying to obtain the following record: ${doc.toLowerCase()}.

Could you confirm whether your office holds this record and let me know how to request it securely? Please include any fees, processing times, and identification requirements. If another office holds the record, I would appreciate a referral.

Thank you,
[Your name]`
  return (
    <section className="wrap subpage record">
      <div className="sectionbar">
        <a className="back" href="#/directory">
          <ArrowLeft size={16} /> School directory
        </a>
        <Mark s={s} b={b} label />
      </div>
      <h1>{s.name}</h1>
      <div className="meta">
        <MapPin size={17} />
        {locationLabel(s)} <Status s={s} />
      </div>
      {alt && (
        <div className="alt">
          Looking for{' '}
          <a href={schoolLink(alt)}>
            {alt.name} in {alt.city}?
          </a>
        </div>
      )}
      <div className="details">
        <div>
          <div className="panel form" lang={es ? 'es' : 'en'}>
            <div className="sectionbar">
              <h2>{es ? 'Tus documentos' : 'Your records'}</h2>
              <button className="link" lang={es ? 'en' : 'es'} onClick={() => setEs(!es)}>
                {es ? 'English' : 'Español'}
              </button>
            </div>
            {s.campuses && (
              <Dropdown
                label={s.id === 'itt' ? (es ? 'Estado del campus' : 'Campus state') : 'Campus'}
                options={[
                  ['', es ? 'Elige tu campus' : 'Select your campus'],
                  ...s.campuses.map((c): [string, string] => [c, es ? spanishCampus(c) : c]),
                ]}
                value={campus}
                onChange={setCampus}
              />
            )}
            <label>
              {es ? 'Último año de asistencia' : 'Last year attended'}{' '}
              {s.id !== 'itt' && s.id !== 'newenglandinstituteofart' && (
                <small>{es ? '(opcional)' : '(optional)'}</small>
              )}
              <input
                inputMode="numeric"
                type="text"
                maxLength={4}
                placeholder={s.id === 'itt' ? (es ? 'p. ej., 2000' : 'e.g. 2000') : es ? 'AAAA' : 'YYYY'}
                value={year}
                onChange={(e) => setYear(e.target.value.replace(/\D/g, ''))}
              />
            </label>
            {s.id === 'itt' && campus === 'Tennessee' && (
              <div className="examples">
                {es ? 'Prueba un año' : 'Try a year'}{' '}
                {['2000', '2001'].map((y) => (
                  <button key={y} aria-pressed={year === y} onClick={() => setYear(y)}>
                    {y}
                  </button>
                ))}
              </div>
            )}
            <Dropdown
              label={es ? 'Tipo de documento' : 'Record type'}
              options={docs.map((d, i) => [d, es ? documentNames[i] : d])}
              value={doc}
              onChange={(v) => setDoc(v as Doc)}
            />
            <small className="safe">
              <ShieldCheck size={17} />
              {es ? 'No se necesitan datos personales.' : 'No student ID or personal details needed.'}
            </small>
          </div>
        </div>
        <div>
          <div
            lang={es ? 'es' : 'en'}
            className={'panel destination ' + (!result.confirmed ? 'unsure' : '')}
          >
            <div aria-live="polite">
              <div className="eyebrow">
                {result.confirmed ? (
                  <>
                    <Landmark size={17} />
                    {es ? 'Oficina responsable' : 'Records contact'}
                  </>
                ) : (
                  <>
                    <Info size={17} />
                    {s.unavailable && route.title === 'Records not available'
                      ? es
                        ? 'Aviso oficial'
                        : 'Official notice'
                      : es
                        ? 'Faltan datos'
                        : 'More information needed'}
                  </>
                )}
              </div>
              <h2>{result.title}</h2>
              <p>{result.text}</p>
            </div>
            <div className="tools">
              <Out url={result.url} primary>
                {result.action}
              </Out>
              <button onClick={() => openDraft(draft, es)}>
                <Mail size={17} />
                {es ? 'Redactar correo' : 'Draft an email'}
              </button>
              <Download {...{ s, doc, campus, year, result, source, draft, es }} />
              <button onClick={() => window.print()}>
                <Printer size={17} />
                {es ? 'Imprimir' : 'Print'}
              </button>
            </div>
          </div>
          <div className="panel timeline">
            <RecordPath {...{ s, doc, campus, year }} />
            <div className="sources">
              <h3>Official sources</h3>
              <small>
                {s.directoryOnly
                  ? 'Federal directory only · No confirmed records contact.'
                  : 'Check current fees and availability with the provider.'}
              </small>
              <br />
              <Out url={source}>{new URL(source).hostname.replace('www.', '')}</Out>
              {s.federal && source !== ipedsSource(s.federal.year) && (
                <Out url={ipedsSource(s.federal.year)}>
                  IPEDS {s.federal.year} · {s.federal.uid}
                </Out>
              )}
              {s.id === 'itt' && (
                <Out url="https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2016-12-27/important-information-colleges-and-counselors-regarding-supporting-itt-students">
                  US Department of Education
                </Out>
              )}
              {s.action && source !== s.action && !(s.id === 'itt' && result.title !== 'Parchment') && (
                <Out url={s.action}>{new URL(s.action).hostname.replace('www.', '')}</Out>
              )}
              {s.id === 'itt' && campus === 'Tennessee' && (
                <Out url={tn}>Tennessee fees and requests</Out>
              )}
              <Health url={result.url} />
              <Correction school={s} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Modal({ children, close }: { children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  // Only close on a click that starts and ends on the backdrop, so selecting
  // text in the draft and releasing outside doesn't discard it.
  const pressedBackdrop = useRef(false)
  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const dialog = ref.current!
    dialog.showModal()
    return () => {
      dialog.close()
      if (opener?.isConnected) opener.focus()
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="modalTitle"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onMouseDown={(e) => {
        pressedBackdrop.current = e.target === ref.current
      }}
      onClick={(e) => {
        if (e.target === ref.current && pressedBackdrop.current) close()
        pressedBackdrop.current = false
      }}
    >
      <div className="dialogbody">
        <button aria-label="Close" className="icon close" onClick={close}>
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  )
}
function Draft({ text, es }: { text: string; es: boolean }) {
  const [v, set] = useState(text)
  const [status, setStatus] = useState<'copy' | 'copied' | 'manual'>('copy')
  const area = useRef<HTMLTextAreaElement>(null)
  const labels = es
    ? {
        copy: 'Copiar borrador',
        copied: 'Copiado',
        manual: 'Selecciona y copia manualmente',
      }
    : {
        copy: 'Copy draft',
        copied: 'Copied',
        manual: 'Select and copy manually',
      }
  return (
    <div lang={es ? 'es' : 'en'}>
      <Mail />
      <h2 id="modalTitle">{es ? 'Redactar una consulta' : 'Draft an inquiry'}</h2>
      <p>
        {es
          ? 'Edita el mensaje y cópialo en tu aplicación de correo. Usa el contacto oficial indicado por la institución o el estado.'
          : 'Edit the message, then copy it into your email app. Use the official contact listed by the school or state.'}
      </p>
      <textarea
        ref={area}
        aria-label={es ? 'Borrador de correo' : 'Email draft'}
        value={v}
        onChange={(e) => {
          set(e.target.value)
          setStatus('copy')
        }}
      />
      <button
        className="primary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(v)
            setStatus('copied')
          } catch {
            area.current?.select()
            setStatus('manual')
          }
        }}
      >
        {status === 'copied' ? <Check size={17} /> : <Copy size={17} />}
        {labels[status]}
      </button>
    </div>
  )
}
function Help() {
  return (
    <>
      <CircleHelp />
      <h2 id="modalTitle">How it works</h2>
      <p>
        Last Registrar helps you find academic records at operating colleges and schools that closed,
        merged, or changed names.
      </p>
      {[
        [
          Search,
          'Find a school',
          'Search by name, former name, or city. A document scan can suggest a match using text recognition on this device.',
        ],
        [
          GraduationCap,
          'Check your details',
          'Confirm your campus, last year, and record type. A single year can change who handles your request.',
        ],
        [
          FileText,
          'Request your records',
          'Use the linked official guidance. Only the records provider can confirm availability, accept payments, or issue records.',
        ],
      ].map(([Icon, title, detail]) => (
        <div key={String(title)} className="helpstep">
          <Icon size={20} />
          <div>
            <strong>{String(title)}</strong>
            <p>{String(detail)}</p>
          </div>
        </div>
      ))}
      <div className="sources">
        <h3>Coverage · December 2026</h3>
        <p>
          The directory combines federal IPEDS data for 2015–2024 with selected historical listings from
          four states and {operatingCount} operating colleges across all 50 states and DC. Operating
          listings link to the school’s own instructions. Federal entries may be out of date. Coverage is
          partial and the artwork is illustrative.
        </p>
        <Out url={ipedsSource(2024)}>NCES IPEDS data</Out>
        {Object.entries({ Massachusetts: ma, 'New York': ny, Pennsylvania: pa, Tennessee: tn }).map(
          ([k, v]) => (
            <Out key={k} url={v}>
              {k}
            </Out>
          ),
        )}
      </div>
    </>
  )
}
function NotFound({ page = false }: { page?: boolean }) {
  return (
    <section className="wrap subpage directory">
      <a className="back" href="#/directory">
        <ArrowLeft size={16} /> School directory
      </a>
      <h1>{page ? 'Page not found' : 'School not found'}</h1>
      <div className="panel empty">
        <Inbox />
        <p>
          We couldn’t find {page ? 'that page' : 'a school with that address'}. Try searching the
          directory by name, former name, or city.
        </p>
        <a className="link" href="#/directory">
          Browse the school directory <ArrowRight size={16} />
        </a>
      </div>
    </section>
  )
}
function App() {
  const [nav, setNav] = useState(() => ({ hash: location.hash, seq: 0, focus: false }))
  const [dialog, setDialog] = useState('')
  const [draft, setDraft] = useState({ text: '', es: false })
  const [saved, setSaved] = useState(savedIds)
  const [message, setMessage] = useState('')
  const [route, query] = nav.hash.replace(/^#\/?/, '').split('?')
  const [path, id] = route.split('/')
  const school = path === 'school' ? allSchools.find((s) => s.id === id) : undefined
  const params = new URLSearchParams(query)
  const known = ['', 'directory', 'saved', 'school', 'map', 'paths', 'links'].includes(path)
  const mainRef = useRef<HTMLElement>(null)
  // Move focus to the new page so keyboard and screen reader users start at the top.
  useEffect(() => {
    if (nav.focus) mainRef.current?.focus({ preventScroll: true })
  }, [nav.seq, nav.focus])
  useEffect(() => {
    function change() {
      setNav((prev) => {
        const prevPath = prev.hash.replace(/^#\/?/, '').split('?')[0].split('/')[0]
        const nextPath = location.hash.replace(/^#\/?/, '').split('?')[0].split('/')[0]
        const newPage = !(prevPath === 'paths' && nextPath === 'paths')
        if (newPage) window.scrollTo(0, 0)
        return { hash: location.hash, seq: prev.seq + 1, focus: newPage }
      })
      setDialog('')
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    const titles: Record<string, string> = {
      map: 'Closure map',
      paths: 'Records paths',
      links: 'Link monitor',
      saved: 'Saved schools',
      directory: 'School directory',
    }
    const pageTitle =
      path === 'school'
        ? school?.name || 'School not found'
        : path
          ? titles[path] || 'Page not found'
          : 'Find your academic records'
    document.title = pageTitle + ' | Last Registrar'
  }, [path, school])
  useEffect(() => {
    const t = setTimeout(() => setMessage(''), 2800)
    return () => clearTimeout(t)
  }, [message])
  const b = {
    saved,
    toggle: (s: School) => {
      const has = saved.includes(s.id)
      const next = has ? saved.filter((id) => id !== s.id) : [...saved, s.id]
      setSaved(next)
      try {
        localStorage.setItem(bookmarkKey, JSON.stringify(next))
        setMessage(has ? 'Removed from saved schools' : 'School saved on this device')
      } catch {
        setMessage('Bookmarks available for this session only')
      }
    },
  }
  const help = () => setDialog('help')
  const mainKey = path === 'paths' ? 'paths' : `${path}/${id || ''}/${nav.seq}`
  return (
    <>
      <button className="skip" onClick={() => mainRef.current?.focus()}>
        Skip to content
      </button>
      <Header path={path} count={saved.length} help={help} />
      <main key={mainKey} ref={mainRef} tabIndex={-1}>
        {path === 'school' ? (
          school ? (
            <Record
              s={school}
              params={params}
              b={b}
              openDraft={(text, es) => {
                setDraft({ text, es })
                setDialog('draft')
              }}
            />
          ) : (
            <NotFound />
          )
        ) : ['map', 'paths', 'links'].includes(path) ? (
          <Explore path={path} params={params} />
        ) : !known ? (
          <NotFound page />
        ) : path ? (
          <Directory b={b} onlySaved={path === 'saved'} params={params} />
        ) : (
          <Home b={b} scan={() => setDialog('scan')} />
        )}
      </main>
      <footer className="wrap">
        <span>
          <BookOpen size={17} /> Independent academic records directory
        </span>
        <a href="#/links">Link monitor</a>
        <button onClick={help}>
          Sources & coverage <ArrowUpRight size={15} />
        </button>
      </footer>
      {dialog && (
        <Modal close={() => setDialog('')}>
          {dialog === 'scan' ? (
            <Scan close={() => setDialog('')} />
          ) : dialog === 'draft' ? (
            <Draft text={draft.text} es={draft.es} />
          ) : (
            <Help />
          )}
        </Modal>
      )}
      <div className="visuallyHidden" role="status">
        {message}
      </div>
      {message && (
        <div className="toast" aria-hidden="true">
          <Check size={17} />
          {message}
        </div>
      )}
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
