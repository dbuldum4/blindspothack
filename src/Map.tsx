import { useMemo, useRef, useState } from 'react'
import { geoAlbersUsa, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import atlas from 'us-atlas/states-10m.json'
import { closures, states, ipedsSource, normalize } from './records'
import { ChevronRight, RotateCcw } from 'lucide-react'

const topology = atlas as unknown as Topology<{ states: GeometryCollection<{ name: string }> }>
const us = feature(topology, topology.objects.states)
const projection = geoAlbersUsa().fitExtent(
  [
    [10, 10],
    [890, 560],
  ],
  us,
)
const path = geoPath(projection)
const regions = us.features
  .map((f) => ({
    code: Object.keys(states).find((k) => states[k] === f.properties.name),
    d: path(f) || '',
  }))
  .filter((f) => f.code)
const points = closures
  .map(({ school, entry }) => {
    const campus =
      entry.state === 'TN' ? 'Tennessee' : entry.state === 'MA' ? 'Massachusetts' : 'Other state'
    const href =
      '#/school/' + school.id + (school.id === 'itt' ? '?campus=' + encodeURIComponent(campus) : '')
    return {
      href,
      entry,
      text: normalize(entry.name + ' ' + entry.city),
      coord: projection(entry.point!),
      curated: !school.directoryOnly && (school.id !== 'itt' || campus !== 'Other state'),
    }
  })
  .sort(
    (a, b) =>
      Number(b.curated) - Number(a.curated) ||
      b.entry.end! - a.entry.end! ||
      a.entry.name.localeCompare(b.entry.name),
  )
const validYears = new Set(Array.from({ length: 10 }, (_, i) => String(2024 - i)))
const validState = (raw: string | null) => {
  const code = (raw || '').trim().toUpperCase()
  return states[code] ? code : ''
}
const validYear = (raw: string | null) => {
  const y = (raw || '').trim()
  return validYears.has(y) ? y : ''
}
export default function ClosureMap({ params }: { params: URLSearchParams }) {
  const [state, setState] = useState(() => validState(params.get('state')))
  const [year, setYear] = useState(() => validYear(params.get('year')))
  const [q, setQ] = useState(params.get('q') || '')
  const [hover, setHover] = useState('')
  const list = useRef<HTMLDivElement>(null)
  function update(region: string, date: string, term: string) {
    const next = new URLSearchParams()
    if (region) next.set('state', region)
    if (date) next.set('year', date)
    if (term) next.set('q', term)
    setState(region)
    setYear(date)
    setQ(term)
    setHover('')
    history.replaceState({}, '', '#/map' + (next.size ? '?' + next : ''))
    list.current?.scrollTo(0, 0)
  }
  const term = normalize(q)
  const matches = useMemo(
    () =>
      points.filter(
        ({ entry: e, text }) =>
          (!year || String(e.end) === year) &&
          (!term || text.includes(term)) &&
          (!state || e.state === state),
      ),
    [year, term, state],
  )
  const chosen = matches.find((p) => p.entry.uid === hover)
  const [x, y] = chosen?.coord || []
  return (
    <>
      <h1>Where campuses closed</h1>
      <p>
        Select a state or school to explore {points.length} reported campus closures from 2015 to 2024.
      </p>
      <div className="mapTools">
        <label>
          School name or city
          <input
            type="search"
            placeholder="Try Philadelphia"
            value={q}
            onChange={(e) => update(state, year, e.target.value)}
          />
        </label>
        <label>
          State
          <select value={state} onChange={(e) => update(e.target.value, year, q)}>
            <option value="">All states</option>
            {Object.entries(states).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Closure year
          <select value={year} onChange={(e) => update(state, e.target.value, q)}>
            <option value="">All years</option>
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i}>{2024 - i}</option>
            ))}
          </select>
        </label>
        <button onClick={() => update('', '', '')}>
          <RotateCcw size={16} /> Reset
        </button>
      </div>
      <div className="panel atlas">
        <div className="cartography">
          <div className="mapLegend">
            <span>Records guide</span>
            <span>Contact unconfirmed</span>
          </div>
          <div className="plot">
            <svg
              viewBox="0 0 900 570"
              aria-label="Campus locations by state. All schools are also listed alongside the map."
            >
              {regions.map(({ code, d }) => (
                <path
                  className={state === code ? 'chosen' : ''}
                  key={code}
                  d={d}
                  onClick={() => update(state === code ? '' : code!, year, q)}
                >
                  <title>{states[code!]}</title>
                </path>
              ))}
              {[...matches].reverse().map(
                ({ entry: e, coord, curated, href }) =>
                  coord && (
                    <a
                      key={e.uid}
                      href={href}
                      tabIndex={-1}
                      aria-label={e.name}
                      onMouseEnter={() => setHover(e.uid)}
                      onMouseLeave={() => setHover('')}
                    >
                      <circle
                        className={curated ? 'located' : ''}
                        cx={coord[0]}
                        cy={coord[1]}
                        r={curated ? 6 : 4.4}
                      />
                    </a>
                  ),
              )}
              {chosen?.coord && <circle className="focusPoint" cx={x} cy={y} r="11" />}
            </svg>
            {chosen?.coord && (
              <div
                className={'tip' + (y! < 95 ? ' below' : '')}
                style={{ left: Math.min(78, Math.max(22, x! / 9)) + '%', top: y! / 5.7 + '%' }}
              >
                {chosen.entry.name} · {chosen.entry.end}
              </div>
            )}
          </div>
          <small>One dot per campus. Nearby dots may overlap. Use the list to reach every match.</small>
        </div>
        <div className="mapSide">
          <h2 aria-live="polite">
            {matches.length} {matches.length === 1 ? 'campus' : 'campuses'}
          </h2>
          <div className="mapList" ref={list}>
            {matches.map(({ entry: e, href, curated }) => (
              <a
                key={e.uid}
                href={href}
                className={hover === e.uid ? 'current' : ''}
                onMouseEnter={() => setHover(e.uid)}
                onMouseLeave={() => setHover('')}
                onFocus={() => setHover(e.uid)}
                onBlur={() => setHover('')}
              >
                <span>
                  {e.name}
                  <small>
                    {e.city}, {e.state} · {e.end}
                  </small>
                  {curated && <b>Records guide</b>}
                </span>
                <ChevronRight size={16} />
              </a>
            ))}
            {!matches.length && <p>No reported closures match. Try another year or state.</p>}
          </div>
        </div>
      </div>
      <p className="mapNote">
        Source —{' '}
        <a href={ipedsSource(2024)} target="_blank" rel="noreferrer">
          NCES IPEDS directory files
        </a>{' '}
        from 2015 through 2024. Includes postsecondary schools and training programs with a dated closure
        in the files. Reporting can lag, and a campus closure may leave other locations open. Dates can
        differ from announcements. State boundaries from the U.S. Census Bureau via US Atlas.
      </p>
    </>
  )
}
