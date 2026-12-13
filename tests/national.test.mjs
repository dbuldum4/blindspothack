import test from 'node:test'
import assert from 'node:assert/strict'
import { search, detect, docs, guide, directory, closures, states, schools } from '../src/records.ts'
import {
  spanishGuide,
  spanishDraft,
  spanishCampus,
  spanishState,
  spanishStatus,
  spanishLocation,
} from '../src/spanish.ts'
import { labels } from '../src/checks.ts'
import checks from '../src/links.json' with { type: 'json' }

test('No duplicate directory IDs or duplicate IPEDS campuses', () => {
  assert.equal(new Set(directory.map((s) => s.id)).size, directory.length)
  const ids = directory.filter((s) => s.federal).map((s) => s.federal.uid)
  assert.equal(new Set(ids).size, ids.length)
  assert.equal(new Set(closures.map((c) => c.entry.uid)).size, closures.length)
  for (const { school, entry } of closures) {
    assert.ok(directory.includes(school))
    assert.ok(entry.end >= 2015 && entry.end <= 2024)
    assert.ok(entry.point.every(Number.isFinite))
    assert.ok(states[entry.state])
  }
})
test('Federal listings route to directory or agency guidance without asserting availability', () => {
  const additions = directory.filter((s) => s.directoryOnly)
  assert.ok(additions.length > 5000)
  assert.equal(new Set(additions.map((s) => s.state)).size, 51)
  for (const s of additions) {
    const result = guide(s, '', '', docs[0])
    assert.equal(result.confirmed, false)
    assert.equal(s.change, s.end ? 'Closed' : 'IPEDS 2024')
    assert.equal(new URL(result.url).hostname, s.end ? 'www.ed.gov' : 'nces.ed.gov')
  }
  assert.equal(search('TCU')[0].name, 'Texas Christian University')
  assert.equal(search('MIT')[0].id, 'us-mit')
  assert.equal(search('College of Saint Rose')[0].change, 'Closed')
  assert.equal(search('University of the Arts')[0].id, 'uarts')
  assert.ok(!search('Inc.').some((s) => s.federal?.uid === '172033'))
  assert.ok(!search('LLC').some((s) => s.federal?.uid === '430306'))
  assert.ok(!search('N/A').some((s) => s.federal?.uid === '444468'))
})
test('Old names preserve a single UNITID, and scans can find them', () => {
  const name = 'Connecticut Center for Massage Therapy-Newington'
  assert.equal(search(name)[0].federal.uid, '128896')
  assert.equal(detect(name).school.federal.uid, '128896')
  assert.deepEqual(search('Nyack College')[0].federal.names, [
    [2015, 'Nyack College'],
    [2022, 'Alliance University'],
  ])
})
test('Spanish keeps each official route and its level of certainty', () => {
  for (const s of [...schools, search('TCU')[0], search('Birmingham-Southern College')[0]]) {
    for (const doc of docs) {
      for (const campus of s.campuses || ['']) {
        for (const year of ['', '2000', '2001', '3000']) {
          const r = guide(s, campus, year, doc)
          const es = spanishGuide(s, doc, r)
          assert.equal(es.url, r.url)
          assert.equal(es.confirmed, r.confirmed)
          assert.ok(es.text && es.text !== r.text)
        }
      }
    }
  }
  assert.match(spanishDraft(search('ITT')[0], docs[0], 'Tennessee', '2000'), /hasta 2000/)
  assert.match(spanishDraft(search('ITT')[0], docs[0], 'Other state', '2010'), /Otro estado/)
  assert.match(
    spanishDraft(schools.find((s) => s.id === 'briarcliffe'), docs[0], 'Bohemia (formerly Patchogue)', '2010'),
    /Bohemia \(antes Patchogue\)/,
  )
  assert.equal(spanishCampus('Other state'), 'Otro estado')
  assert.equal(spanishCampus('Bohemia (formerly Patchogue)'), 'Bohemia (antes Patchogue)')
  assert.equal(spanishState('NY'), 'Nueva York')
  assert.equal(spanishState('PA'), 'Pensilvania')
  assert.equal(spanishState('DC'), 'Distrito de Columbia')
  assert.equal(spanishState('NC'), 'Carolina del Norte')
  assert.equal(spanishState('WV'), 'Virginia Occidental')
  assert.equal(spanishStatus('Closed'), 'Cerrada')
  assert.equal(spanishLocation(schools.find((s) => s.id === 'itt')), 'Varios campus, EE. UU.')
  const closedNy = directory.find((s) => s.directoryOnly && s.end && s.state === 'NY')
  assert.match(spanishGuide(closedNy, docs[0], guide(closedNy, '', '', docs[0])).text, /Nueva York/)
  const lynbrookLate = guide(schools.find((s) => s.id === 'briarcliffe'), 'Lynbrook', '2010', docs[0])
  assert.match(spanishGuide(schools.find((s) => s.id === 'briarcliffe'), docs[0], lynbrookLate).text, /1998/)
})
test('Dated link snapshot covers curated sources and distinguishes blocked requests', () => {
  for (const s of schools) assert.ok(checks[s.source], s.name)
  for (const c of Object.values(checks)) {
    assert.ok(labels[c.status])
    assert.ok(Number.isFinite(Date.parse(c.checked)))
    if ([0, 403, 406].includes(c.code)) assert.equal(c.status, 'unknown')
  }
})
