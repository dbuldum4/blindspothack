import test from 'node:test'
import assert from 'node:assert/strict'
import {
  search,
  detect,
  schools,
  guide,
  docs,
  states,
  relatedSchools,
  operatingCount,
  tn,
  ittMA,
  ittTN,
  parchment,
  campusEnd,
  campusSource,
  locationLabel,
} from '../src/records.ts'

const find = (id) => schools.find((s) => s.id === id)
test('Every school has a unique ID, source, covered state, and findable name', () => {
  assert.equal(schools.length, new Set(schools.map((s) => s.id)).size)
  for (const s of schools) {
    assert.ok(search(s.name).includes(s))
    assert.ok(states[s.state])
    assert.equal(new URL(s.source).protocol, 'https:')
    assert.ok(guide(s, s.campuses?.[0] || '', '', docs[0]).url)
  }
})
test('Similar schools stay distinct and aliases work', () => {
  assert.equal(search('Briarcliff College')[0].holder, 'Pace University')
  assert.equal(search('Briarcliffe College')[0].holder, 'Parchment')
  assert.equal(search('nyack')[0].id, 'alliance')
  assert.equal(search('UArts')[0].id, 'uarts')
  assert.equal(search('philadelpia')[0].id, 'uarts')
  assert.equal(search('Not a known institution').length, 0)
  assert.equal(search('!!!').length, 0)
  assert.equal(search('🎓').length, 0)
  assert.ok(search('').length > 6000)
  assert.ok(!search('ITT').slice(0, 5).some((s) => s.name.includes('Pittsburgh')))
  assert.ok(!search('UF').some((s) => s.name.includes('Tufts')))
  assert.ok(!search('OSU').some((s) => s.name.includes('Cosumnes')))
  assert.ok(!search('Art').slice(0, 5).some((s) => s.name.includes('Sacred Heart')))
  assert.ok(search('PA').slice(0, 5).every((s) => s.state === 'PA'))
  assert.ok(search('CA').slice(0, 5).every((s) => s.state === 'CA'))
  assert.ok(search('MT').slice(0, 5).every((s) => s.state === 'MT'))
  assert.equal(search('Moore College of Art and Design')[0].id, 'us-moore')
  assert.equal(search('Moore College of Art & Design')[0].id, 'us-moore')
  assert.equal(search('St. Rose')[0].id, 'saint-rose')
  assert.equal(search('Mt. Ida')[0].id, 'mountida')
  assert.equal(search('Young Men‘s Christian Association')[0].id, 'ymcac')
})
test('ITT year and campus conditions, including missing and invalid years', () => {
  const itt = find('itt')
  const route = (year, state = 'Tennessee', doc = docs[0]) => guide(itt, state, year, doc)
  assert.match(route('2000').title, /Commission/)
  assert.equal(route('2001').title, 'Parchment')
  assert.equal(route('2000', 'Massachusetts').title, 'Parchment')
  assert.equal(route('2010', 'Other state').confirmed, false)
  for (const y of ['', '0', '204', '2017', '-1', '200A']) assert.equal(route(y).confirmed, false)
  for (const doc of docs.slice(1)) {
    assert.deepEqual([route('2000', 'Tennessee', doc).confirmed, route('2000', 'Tennessee', doc).url], [false, tn])
    assert.deepEqual([route('2001', 'Tennessee', doc).confirmed, route('2001', 'Tennessee', doc).url], [false, parchment])
    assert.deepEqual([route('2000', 'Massachusetts', doc).confirmed, route('2000', 'Massachusetts', doc).url], [false, ittMA])
    assert.deepEqual([route('', 'Tennessee', doc).confirmed, route('', 'Tennessee', doc).url], [false, ittTN])
    assert.deepEqual([route('2010', 'Other state', doc).confirmed, route('2010', 'Other state', doc).url], [false, parchment])
  }
  assert.equal(campusSource(itt, 'Massachusetts'), ittMA)
  assert.equal(campusSource(itt, 'Other state'), parchment)
  assert.equal(campusSource(itt, 'Tennessee'), ittTN)
  assert.equal(campusEnd(find('briarcliffe'), 'Lynbrook'), 1998)
  assert.equal(detect('Briarcliffe College, Lynbrook, New York, 2004').year, '2004')
  assert.equal(campusEnd(find('briarcliffe'), 'Bethpage'), 2018)
})
test('Restrict records and locations to verified combinations', () => {
  assert.equal(guide(find('uarts'), '', '2015', docs[0]).confirmed, true)
  assert.equal(guide(find('uarts'), '', '2015', docs[4]).confirmed, false)
  assert.equal(guide(find('saint-rose'), '', '2015', docs[1]).confirmed, true)
  assert.equal(guide(find('briarcliffe'), 'Lynbrook', '2010', docs[0]).confirmed, false)
  assert.equal(
    guide(find('briarcliffe'), 'Bohemia (formerly Patchogue)', '2010', docs[0]).confirmed,
    true,
  )
  assert.equal(guide(find('newenglandinstituteofart'), '', '1997', docs[0]).title, 'Parchment')
  assert.match(guide(find('newenglandinstituteofart'), '', '1996', docs[0]).title, /Massachusetts/)
  const vesper = find('vesper')
  for (const doc of docs) {
    const r = guide(vesper, '', '1980', doc)
    assert.equal(r.confirmed, false)
    assert.match(r.title, /not available/i)
    assert.match(r.text, /destroyed/i)
    assert.equal(r.url, vesper.source)
  }
  assert.equal(find('wang').end, 1988)
  assert.equal(find('portia').change, 'Renamed')
  assert.equal(find('bennett').city, 'Millbrook')
  assert.equal(find('episcopaldivinity').holder, 'Episcopal Divinity School')
  assert.equal(guide(find('episcopaldivinity'), '', '2010', docs[0]).url, 'https://eds.edu/about/alums')
})
test('Scans recognize aliases and avoid guessing across years or unknown schools', () => {
  const scan = detect('ITT Technical Institute\n Knoxville, Tennessee 2000')
  assert.deepEqual([scan.school.id, scan.campus, scan.year], ['itt', 'Tennessee', '2000'])
  assert.equal(detect('University of the Arts 1989-1999').year, '')
  assert.equal(detect('2021 Nyack College').school.id, 'alliance')
  assert.equal(detect('1999 Unknown School').school, undefined)
  assert.equal(
    detect(
      'ITT Technical Institute\nKnoxville, Tennessee\nAcademic Records Office\nLast year attended: 2000\nSAMPLE DOCUMENT / FOR DEMONSTRATION ONLY',
    ).year,
    '2000',
  )
  assert.equal(
    detect(
      'ITT Technical Institute\nFounded 1969\n1950 Main St\n(865) 555-2004\nAccount #1998\nCS 2010\nGraduated: 2000\nPrinted 2024',
    ).year,
    '2000',
  )
  assert.equal(detect('ITT Technical Institute\nKnoxville, TN\nPrinted 2024').year, '')
  assert.equal(detect('Massachusetts Institute of Technology\nExpires 2099\n2021').year, '2021')
  assert.equal(detect('ITT Technical Institute\nFounded 1969\nClass of 2004').year, '2004')
})
test('Campus aliases resolve when a document gives only the city', () => {
  assert.equal(detect('ITT Technical Institute, Norwood').campus, 'Massachusetts')
  assert.equal(detect('ITT Technical Institute, Chattanooga').campus, 'Tennessee')
  assert.equal(detect('ITT Technical Institute, Johnson City').campus, 'Tennessee')
  // A written state outside Tennessee and Massachusetts selects "Other state".
  assert.equal(detect('ITT Technical Institute, Rancho Cordova, CA').campus, 'Other state')
  assert.equal(detect('ITT Technical Institute, Norwood, OH').campus, 'Other state')
  assert.equal(detect('ITT Technical Institute, Norwood, Ohio').campus, 'Other state')
  assert.equal(detect('ITT Technical Institute-Tucson, AZ 2012').campus, 'Other state')
  assert.equal(detect('ITT Technical Institute, Wilmington, North Carolina').campus, 'Other state')
  // No ITT campus in Delaware, and "MA" after a degree is not a state.
  assert.equal(detect('ITT Technical Institute, Wilmington, DE').campus, '')
  assert.equal(detect('ITT Technical Institute, B.S. in Electronics, MA Degree').campus, '')
  assert.equal(detect('ITT Technical Institute, Jane Doe, M.A.').campus, '')
  assert.equal(detect('ITT Technical Institute, Norwood, MA').campus, 'Massachusetts')
  assert.equal(detect('ITT Technical Institute, Cordova, TN').campus, 'Tennessee')
  assert.equal(detect('Briarcliffe College, Patchogue').campus, 'Bohemia (formerly Patchogue)')
  assert.deepEqual(
    search('Knoxville')
      .slice(0, 2)
      .map((s) => s.id),
    ['us-utk', 'itt'],
  )
  assert.equal(detect('ITT Tech Massachusetts Tennessee').campus, '')
})
test('Operating listings cover all 50 states and DC and direct students to the college', () => {
  const active = schools.filter((s) => s.change === 'Operating')
  assert.equal(active.length, operatingCount)
  assert.equal(Object.keys(states).length, 51)
  assert.deepEqual(new Set(active.map((s) => s.state)), new Set(Object.keys(states)))
  for (const s of active) {
    assert.equal(s.end, undefined)
    assert.equal(search(s.name)[0], s)
    assert.equal(detect(s.name).school, s)
    const route = guide(s, '', '', docs[0])
    assert.equal(route.confirmed, true)
    assert.equal(route.url, s.source)
    assert.match(new URL(route.url).hostname, /\.edu$/)
    for (const [doc, url] of [[docs[1], s.diploma], [docs[2], s.verification], [docs[3]], [docs[4]]]) {
      const record = guide(s, '', '2020', doc)
      assert.equal(record.confirmed, Boolean(url))
      assert.equal(record.url, url || s.source)
    }
  }
  assert.equal(guide(find('us-mit'), '', '2199', docs[0]).confirmed, false)
})
test('Separate the registrar’s own instructions from records it holds for another school', () => {
  const current = find('us-moore')
  const closed = find('uarts')
  assert.deepEqual(relatedSchools(closed), [current])
  assert.deepEqual(relatedSchools(current), [closed])
  assert.notEqual(guide(current, '', '', docs[0]).url, guide(closed, '', '', docs[0]).url)
  assert.equal(relatedSchools(find('us-pace')).length, 3)
  assert.ok(relatedSchools(find('us-bu')).some((s) => s.id === 'nefmc'))
  assert.ok(relatedSchools(find('nefmc')).some((s) => s.id === 'us-bu'))
  assert.equal(locationLabel(find('us-nyu')), 'New York, NY')
  assert.equal(locationLabel(find('alliance')), 'New York, NY')
  assert.equal(locationLabel(find('bennett')), 'Millbrook, NY')
  assert.equal(locationLabel(find('hiwassee')), 'Tennessee')
  const scan = detect(current.name + ' — ' + closed.name)
  assert.equal(scan.school, undefined)
  assert.deepEqual(scan.candidates, [current, closed])
  assert.equal(detect('Andover School of Business').candidates.length, 2)
})
test('Operating aliases and overlapping names keep the right status', () => {
  assert.equal(search('MIT')[0].change, 'Operating')
  assert.equal(search('Hawaii at Manoa')[0].id, 'us-hawaii')
  assert.equal(detect('NYU transcript 2021').school.id, 'us-nyu')
  assert.equal(detect('Penn State').school.id, 'us-psu')
  assert.equal(detect('Temple University').school.id, 'us-temple')
  assert.equal(detect('Tennessee Temple University').school.id, 'temple')
  assert.equal(detect('Tennessee Temple University and Temple University').school, undefined)
})
test('State codes and short words do not leak into unrelated searches', () => {
  // "MT" is Montana, not "Mount".
  assert.ok(!search('Mount').slice(0, 10).some((s) => s.state === 'MT' && !/mount/i.test(s.name)))
  assert.ok(!search('Mount').slice(0, 3).some((s) => s.name.includes('Michigan Tech')))
  assert.equal(search('Mt Ida')[0].name, 'Mount Ida College')
  // A five-letter query doesn't fuzzy-match every four-letter word.
  assert.deepEqual(
    search('uarts').map((s) => s.id),
    ['uarts'],
  )
  // Swapped letters still find the school.
  assert.equal(search('Haravrd')[0].id, 'us-harvard')
  // ITT campuses outside Tennessee and Massachusetts are searchable.
  assert.equal(search('ITT Tucson')[0].id, 'itt')
  assert.equal(search('ITT Technical Institute-Tucson')[0].id, 'itt')
  assert.ok(!search('ITT').some((s) => s.id === 'nces-151485'))
})
test('Year detection handles ranges, printed dates, birth dates, and addresses', () => {
  const year = (text) => detect('University of the Arts\n' + text).year
  assert.equal(year('Attended: 2018-2022'), '2022')
  assert.equal(year('Attended 1998–2000'), '2000')
  assert.equal(year('Date of Birth: 05/12/1998\n2020'), '2020')
  assert.equal(year('Copyright 2023\n2019'), '2019')
  assert.equal(year('1950 Main St. Philadelphia, PA\n2019'), '2019')
  assert.equal(year('Graduated: May 2020\nPrinted: 2024'), '2020')
})
