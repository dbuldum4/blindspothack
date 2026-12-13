import { useRef, useState, useEffect } from 'react'
import { ArrowRight, FileText, ScanLine, ShieldCheck, Upload, LoaderCircle } from 'lucide-react'
import { detect, locationLabel, directory as schools, search, type School } from './records.ts'
import Status from './Status'

const sortedSchools = [...schools].sort((a, b) => a.name.localeCompare(b.name))

function schoolOption(s: School) {
  return (
    <option key={s.id} value={s.id}>
      {s.name} — {locationLabel(s)} · {s.change}
    </option>
  )
}

function sample() {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 660
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#fffdf3'
  ctx.fillRect(0, 0, 1200, 660)
  ctx.strokeStyle = '#275849'
  ctx.lineWidth = 3
  ctx.strokeRect(28, 28, 1144, 604)
  ctx.fillStyle = '#193f36'
  ctx.textAlign = 'center'
  ctx.font = 'bold 62px Georgia,serif'
  ctx.fillText('ITT Technical Institute', 600, 150)
  ctx.font = '38px sans-serif'
  ctx.fillText('Knoxville, Tennessee', 600, 220)
  ctx.fillRect(135, 262, 930, 2)
  ctx.font = 'bold 42px sans-serif'
  ctx.fillText('Academic Records Office', 600, 350)
  ctx.font = '38px sans-serif'
  ctx.fillText('Last year attended: 2000', 600, 433)
  ctx.font = '28px sans-serif'
  ctx.fillText('SAMPLE DOCUMENT   /   FOR DEMONSTRATION ONLY', 600, 568)
  return canvas
}

const OCR_TIMEOUT_MS = 30_000

async function readCanvas(
  canvas: HTMLCanvasElement,
  progress: (message: string) => void,
  signal: AbortSignal,
) {
  const { createWorker, OEM } = await import('tesseract.js')
  if (signal.aborted) throw new Error('aborted')
  const root = location.origin + '/ocr'
  let worker: Awaited<ReturnType<typeof createWorker>> | null = null
  let timer: number | undefined
  let fail!: (err: unknown) => void
  const cancel = new Promise<never>((_, reject) => {
    fail = reject
    signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true })
    timer = window.setTimeout(() => reject(new Error('timeout')), OCR_TIMEOUT_MS)
  })
  const creating = createWorker('eng', OEM.LSTM_ONLY, {
    workerPath: root + '/worker.min.js',
    corePath: root + '/tesseract-core-lstm.wasm.js',
    langPath: root,
    logger: (e) => {
      if (!signal.aborted && e.status === 'recognizing text')
        progress('Reading text · ' + Math.floor(e.progress * 100) + '%')
    },
    errorHandler: (err) => fail(err instanceof Error ? err : new Error(String(err))),
  })
  creating.then(
    (w) => {
      if (signal.aborted) w.terminate().catch(() => {})
      else worker = w
    },
    () => {},
  )
  try {
    worker = await Promise.race([creating, cancel])
    const result = await Promise.race([worker.recognize(canvas), cancel])
    return result.data.text
  } finally {
    clearTimeout(timer)
    const w = worker
    worker = null
    if (w) await w.terminate().catch(() => {})
    else
      creating.then(
        (late) => late.terminate().catch(() => {}),
        () => {},
      )
  }
}
async function loadPage(file: File) {
  const canvas = document.createElement('canvas')
  if (file.size > 15 * 1024 * 1024) throw Error('too large')
  if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
    const pdf = await import('pdfjs-dist/legacy/build/pdf.mjs')
    const worker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')
    pdf.GlobalWorkerOptions.workerSrc = worker.default
    const task = pdf.getDocument({ data: await file.arrayBuffer(), useSystemFonts: true })
    try {
      const page = await (await task.promise).getPage(1)
      const text = (await page.getTextContent()).items
        .map((item) => ('str' in item ? item.str : ''))
        .join(' ')
      const box = page.getViewport({ scale: 1 })
      const viewport = page.getViewport({ scale: 1800 / Math.max(box.width, box.height) })
      canvas.width = viewport.width
      canvas.height = viewport.height
      await page.render({ canvas, viewport }).promise
      return { canvas, text: detect(text).candidates.length > 0 ? text : '' }
    } finally {
      await task.destroy()
    }
  }
  const img = await createImageBitmap(file)
  const scale = Math.min(1, 2200 / Math.max(img.width, img.height))
  canvas.width = img.width * scale
  canvas.height = img.height * scale
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = 'white'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  img.close()
  return { canvas, text: '' }
}

export default function Scan({ close }: { close: () => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, status] = useState('')
  const [preview, setPreview] = useState('')
  const [err, error] = useState('')
  const [done, setDone] = useState(false)
  const [year, setYear] = useState('')
  const [school, setSchool] = useState('')
  const [query, setQuery] = useState('')
  const [candidates, setCandidates] = useState<School[]>([])
  const [campus, setCampus] = useState('')
  const selected = schools.find((s) => s.id === school)
  const controller = useRef<AbortController | null>(null)
  useEffect(
    () => () => {
      controller.current?.abort()
    },
    [],
  )
  async function scan(file?: File) {
    if (busy) return
    controller.current?.abort()
    const ctrl = new AbortController()
    controller.current = ctrl
    error('')
    status('Preparing document…')
    setPreview('')
    try {
      const { canvas, text } = file ? await loadPage(file) : { canvas: sample(), text: '' }
      if (ctrl.signal.aborted) return
      setPreview(canvas.toDataURL('image/jpeg', 0.65))
      const recognized =
        text ||
        (status('Loading local text recognition…'), await readCanvas(canvas, status, ctrl.signal))
      if (ctrl.signal.aborted) return
      const result = detect(recognized)
      setQuery('')
      setYear(result.year)
      setCandidates(result.candidates)
      setSchool(result.school?.id || '')
      setCampus(result.campus)
      setDone(true)
    } catch {
      if (ctrl.signal.aborted) return
      setPreview('')
      error(
        file && file.size > 15 * 1024 * 1024
          ? 'Please choose a file smaller than 15 MB.'
          : 'Unable to read the file. Try a clear photo or an unlocked PDF.',
      )
    } finally {
      if (!ctrl.signal.aborted) status('')
    }
  }
  return (
    <div className={done ? 'scanDone' : undefined}>
      <ScanLine />
      <h2 id="modalTitle">{done ? 'Check the match' : 'Scan a document'}</h2>
      {!done && !busy && (
        <>
          <p>
            Choose a photo of a school document or the first page of a PDF. We’ll look for a school name
            and year.
          </p>
          <input
            hidden
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) scan(file)
              e.target.value = ''
            }}
          />
          <button
            className="drop"
            onClick={() => input.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              if (e.dataTransfer.files[0]) scan(e.dataTransfer.files[0])
            }}
          >
            <Upload />
            <strong>Choose a file or drop it here</strong>
            <small>JPG, PNG, WebP or PDF · Up to 15 MB</small>
          </button>
          {err && <p role="alert">{err}</p>}
          <button className="sample" onClick={() => scan()}>
            <FileText size={19} />
            Try a sample document
            <ArrowRight size={17} />
          </button>
        </>
      )}
      {preview && <img className="preview" alt="Document preview" src={preview} />}
      {busy && (
        <div className="sample" role="status">
          <LoaderCircle className="spin" />
          {busy}
        </div>
      )}
      {done && (
        <>
          <p>
            {selected
              ? 'Confirm the school and last year attended. A printed date may refer to another year.'
              : candidates.length > 1
                ? 'Several schools matched. Choose the one you attended from the suggestions at the top of the list.'
                : 'No clear match. Choose your school below or try another page.'}
          </p>
          <label>
            Find another school
            <input
              type="search"
              placeholder="Search by name or city"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setSchool('')
                setCampus('')
              }}
            />
          </label>
          <label>
            School {selected && <Status s={selected} />}
            <select
              value={school}
              onChange={(e) => {
                setSchool(e.target.value)
                setCampus('')
              }}
            >
              <option value="">Select a school</option>
              {candidates.length > 0 && (
                <optgroup label="Document matches">{candidates.map(schoolOption)}</optgroup>
              )}
              <optgroup label="Directory · first 50 matches">
                {(query ? search(query) : sortedSchools)
                  .filter((s) => !candidates.includes(s))
                  .slice(0, 50)
                  .map(schoolOption)}
              </optgroup>
            </select>
          </label>
          <div className={selected?.campuses ? 'scanRow' : undefined}>
            {selected?.campuses && (
              <label>
                Campus
                <select value={campus} onChange={(e) => setCampus(e.target.value)}>
                  <option value="">Select your campus</option>
                  {selected.campuses.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            )}
            <label>
              Last year attended
              <input
                value={year}
                maxLength={4}
                inputMode="numeric"
                placeholder="YYYY"
                onChange={(e) => setYear(e.target.value.replace(/\D/g, ''))}
              />
            </label>
          </div>
          <div className="tools">
            <button
              className="primary"
              disabled={!selected || Boolean(selected.campuses && !campus)}
              onClick={() => {
                location.hash = '#/school/' + school + '?' + new URLSearchParams({ year, campus })
                close()
              }}
            >
              View guidance <ArrowRight size={17} />
            </button>
            <button
              onClick={() => {
                setDone(false)
                setPreview('')
              }}
            >
              Scan again
            </button>
          </div>
        </>
      )}
      <small className="safe">
        <ShieldCheck size={18} />
        Scans stay on this device. We don’t save your file.
      </small>
    </div>
  )
}
