import { docs, locationLabel, states, type Doc, type Guidance, type School } from './records'

export const spanishStates: Record<string, string> = {
  DC: 'Distrito de Columbia',
  HI: 'Hawái',
  LA: 'Luisiana',
  MI: 'Míchigan',
  MO: 'Misuri',
  MS: 'Misisipi',
  NC: 'Carolina del Norte',
  ND: 'Dakota del Norte',
  NH: 'Nuevo Hampshire',
  NJ: 'Nueva Jersey',
  NM: 'Nuevo México',
  NY: 'Nueva York',
  OR: 'Oregón',
  PA: 'Pensilvania',
  SC: 'Carolina del Sur',
  SD: 'Dakota del Sur',
  WV: 'Virginia Occidental',
}
export const spanishState = (code: string) => spanishStates[code] || states[code] || code
const statusNames: Record<string, string> = {
  Closed: 'Cerrada',
  Merged: 'Fusionada',
  Renamed: 'Renombrada',
  Listed: 'En el directorio',
  Operating: 'En funcionamiento',
  'IPEDS 2024': 'IPEDS 2024',
}
export const spanishStatus = (change: string) => statusNames[change] || change
export function spanishCampus(campus: string) {
  if (campus === 'Other state') return 'Otro estado'
  return campus.replace(' (formerly ', ' (antes ')
}
export function spanishLocation(s: School) {
  if (s.id === 'itt') return 'Varios campus, EE. UU.'
  if (s.city === 'New York campuses') return 'Campus en Nueva York, NY'
  if (s.city === 'Bethpage, Bohemia & Lynbrook') return 'Bethpage, Bohemia y Lynbrook, NY'
  if (s.city === 'Milton and Newton') return 'Milton y Newton, MA'
  if (s.city === 'New York' && s.state === 'NY') return 'Nueva York, NY'
  if (s.city === states[s.state] && s.state !== 'NY') return spanishState(s.state)
  return locationLabel(s)
}

export const documentNames = [
  'Historial académico',
  'Duplicado del diploma',
  'Constancia de matrícula o título',
  'Catálogo de cursos',
  'Programa de la asignatura',
]
const warnings: Record<string, [string, string]> = {
  'Check the year': ['Revisa el año', 'Indica con cuatro dígitos el último año en que estudiaste aquí.'],
  'Check your school or year': [
    'Revisa la institución o el año',
    'El año indicado es posterior al cierre. Confirma el campus y el último año en que estudiaste allí.',
  ],
  'Check with the registrar': [
    'Consulta con la oficina de registro',
    'No tenemos instrucciones confirmadas para este documento. Consulta los datos de contacto en la página de historiales académicos.',
  ],
  'Start with College Navigator': [
    'Consulta College Navigator',
    'La institución figura en el directorio federal de 2024. Confirma su situación actual y busca la oficina de registro en su sitio oficial. No tenemos instrucciones confirmadas.',
  ],
  'Moore holds transcripts only': [
    'Moore solo tiene historiales académicos',
    'Moore no recibió otros documentos de UArts para su entrega. Consulta las instrucciones de Pensilvania antes de hacer un pedido.',
  ],
  'Availability unconfirmed': [
    'Disponibilidad sin confirmar',
    'Pregunta a la oficina que gestiona los historiales si conserva este documento antes de pagar.',
  ],
  'Select your campus': [
    'Selecciona tu campus',
    'La oficina responsable puede depender del lugar donde estudiaste.',
  ],
  'Confirm your state’s instructions': [
    'Confirma las instrucciones de tu estado',
    'Busca ITT Technical Institute en Parchment y comprueba los estados y años incluidos.',
  ],
  'Records not available': [
    'Registros no disponibles',
    'El listado estatal oficial indica que los registros de esta institución fueron destruidos y no están disponibles.',
  ],
}
const pace =
  'Pace utiliza National Student Clearinghouse. Si no encuentras un registro antiguo, consulta las preguntas frecuentes del registro.'
const bay =
  'Si Parchment no puede proporcionar una copia, el estado recomienda buscar Bay State College en National Student Clearinghouse.'
const notes: Record<string, string> = {
  uarts:
    'Usa el enlace de UArts a Parchment en la página de Moore College. Moore solo recibió historiales académicos.',
  briarcliff: pace,
  bennett: pace,
  'white-plains': pace,
  briarcliffe:
    'Busca Briarcliffe College en Parchment. El directorio de Nueva York también ofrece un enlace específico.',
  alliance:
    'Busca la sección Alliance University / Nyack College para hacer el pedido a través de Parchment.',
  cazenovia:
    'Busca Cazenovia College en el directorio estatal y sigue el enlace a la oficina de registro de Le Moyne.',
  asa: 'Solo para campus de Nueva York. Para Florida, usa el enlace de Florida en el directorio estatal.',
  episcopaldivinity:
    'Episcopal Divinity School gestiona a través de Parchment los historiales de Cambridge anteriores a 2017 (el listado estatal más antiguo todavía menciona a Union Theological Seminary). Para EDS at Union (2017–2023), solicítalos a Union Theological Seminary.',
  vesper:
    'Massachusetts informa que todos los registros de Vesper George School of Art fueron destruidos. Consulta el listado estatal oficial para el contacto de Lesley University si necesitas confirmación.',
  andoverjr: bay,
  baystatejr: bay,
  baystate: bay,
  bradfordschool: bay,
  burdett: bay,
  chandler: bay,
  'us-harvard':
    'Para Harvard College y Harvard Griffin GSAS. Para otros programas, consulta el directorio de escuelas.',
  'us-tufts':
    'Para Artes, Ciencias e Ingeniería. Para otros programas, consulta con la oficina de registro de tu escuela.',
  'us-jhu':
    'Para Artes, Ciencias e Ingeniería. Para otros programas, consulta con la oficina de registro de tu división.',
  'us-houghton':
    'Usa las instrucciones para estudiantes de Houghton. Para Alliance University o Nyack College, abre la ficha de Alliance.',
  'us-nyu':
    'Usa Albert o National Student Clearinghouse. Los estudiantes de las escuelas de medicina Grossman deben contactar directamente a su escuela.',
  'us-pace':
    'Para estudiantes de Pace, usa National Student Clearinghouse. Si estudiaste en otra institución, busca su ficha.',
  'us-moore':
    'Usa el enlace de historiales en la página de exalumnos de Moore. Para University of the Arts, abre la ficha de UArts.',
}

const actions: Record<string, string> = {
  'Open transcript instructions': 'Abrir instrucciones de expedientes',
  'View request instructions': 'Ver instrucciones de solicitud',
  'View official listing': 'Ver ficha oficial',
  'Open Parchment': 'Abrir Parchment',
  'Check official guidance': 'Consultar fuente oficial',
  'Open transcript page': 'Abrir página de expedientes',
  'Find state contacts': 'Buscar contactos estatales',
  'Open federal listing': 'Abrir ficha federal',
}

// Keep routing, confirmation and destinations with the English guide.
export function spanishGuide(s: School, doc: Doc, r: Guidance): Guidance {
  const translated = (title: string, text: string) => ({
    ...r,
    title,
    text,
    action: actions[r.action] || (r.confirmed ? 'Ver instrucciones' : 'Consultar fuente oficial'),
  })
  if (!r.confirmed) {
    if (r.title === 'Records not available')
      return translated(
        'Registros no disponibles',
        notes[s.id] || warnings['Records not available'][1],
      )
    if (r.title === 'Check your school or year') {
      const closed = r.text.match(/\b\d{4}\b/)?.[0]
      return translated(
        'Revisa la institución o el año',
        (closed
          ? 'Este campus cerró en ' + closed + '. '
          : 'El año indicado es posterior al cierre. ') +
          'Elige el último año en que estudiaste allí o comprueba si buscas una institución con un nombre parecido.',
      )
    }
    if (r.title === 'Find the state records contact')
      return translated(
        'Contacta con el estado',
        'IPEDS indica un cierre en ' +
          s.end +
          '. Pregunta a la agencia de licencias de ' +
          spanishState(s.state) +
          ' quién recibió los archivos. Indica el nombre, la ciudad y el último año de asistencia.',
      )
    if (r.title === 'Enter your last year')
      return translated(
        'Indica tu último año',
        s.id === 'itt'
          ? 'En Tennessee, el destino cambia a partir de 2001.'
          : 'El estado indica un contacto distinto para quienes se graduaron antes de 1997.',
      )
    return translated(...(warnings[r.title] || warnings['Availability unconfirmed']))
  }
  if (s.change === 'Operating')
    return translated(
      'Oficina de registro',
      (doc === docs[0] && notes[s.id]) ||
        'Consulta los requisitos de la institución para este documento. Confirma el campus y el programa antes de pagar.',
    )
  if (s.id === 'itt') {
    if (r.title !== 'Parchment')
      return translated(
        r.title,
        'Tennessee conserva los registros de quienes terminaron o se retiraron antes de 2001. La tarifa de 10 dólares no se reembolsa aunque no se encuentre el registro.',
      )
    return translated(
      r.title,
      r.url === s.action
        ? 'A partir de 2001, Tennessee remite a Parchment. Busca ITT Technical Institute y selecciona el período 2001–2016.'
        : 'Massachusetts remite a Parchment sin importar el año. Consulta las instrucciones del estado.',
    )
  }
  if (s.id === 'saint-rose' && r.url === s.action)
    return translated(
      r.title,
      'Sigue las instrucciones para solicitudes de ' +
        documentNames[docs.indexOf(doc)].toLowerCase() +
        ' en la página de registros de The College of Saint Rose.',
    )
  if (s.id === 'newenglandinstituteofart' && r.title !== s.holder)
    return translated(
      r.title,
      'Sigue las instrucciones para quienes se graduaron antes de 1997, incluidas las instituciones anteriores.',
    )
  return translated(
    r.title,
    notes[s.id] || 'Consulta la fuente oficial para confirmar cómo solicitar este documento.',
  )
}
export function spanishDraft(s: School, doc: Doc, campus: string, year: string) {
  const record = documentNames[docs.indexOf(doc)]
  const place = campus ? spanishCampus(campus) : spanishLocation(s)
  return `Asunto: Solicitud de ${record.toLowerCase()} — ${s.name}

A la oficina de registro:

Estudié en ${s.name} (${place})${year ? ' hasta ' + year : ''}. Deseo solicitar el siguiente documento: ${record.toLowerCase()}.

¿Podrían confirmar si lo conservan y cómo solicitarlo de forma segura? Agradecería información sobre los costos, los plazos y los requisitos de identificación. Si otra oficina conserva el documento, les agradecería que me indicaran a quién contactar.

Gracias,
[Tu nombre]`
}
