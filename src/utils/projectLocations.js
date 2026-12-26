/**
 * Datos geográficos y proyección del mapa de presencia y obras de Óxida Studio en Uruguay.
 * Pensado para sumar nuevas plazas u obras puntuales agregando ítems a PROJECT_LOCATIONS.
 */

// Bounding box geográfico de Uruguay con margen equilibrado para el lienzo SVG (640 x 520)
export const URUGUAY_BOUNDS = {
  minLon: -58.95,
  maxLon: -52.65,
  minLat: -35.45,
  maxLat: -29.75,
  width: 640,
  height: 520,
  padX: 56,
  padY: 36,
}

/**
 * Proyecta coordenadas geográficas (lat, lon) al plano SVG respetando la relación
 * de aspecto real en la latitud media de Uruguay (-32.5°).
 */
export function projectLatLonToSvg(lat, lon, bounds = URUGUAY_BOUNDS) {
  const cosLat = Math.cos((-32.5 * Math.PI) / 180)
  const geoWidth = (bounds.maxLon - bounds.minLon) * cosLat
  const geoHeight = bounds.maxLat - bounds.minLat

  const usableW = bounds.width - bounds.padX * 2
  const usableH = bounds.height - bounds.padY * 2
  const scale = Math.min(usableW / geoWidth, usableH / geoHeight)

  const renderedW = geoWidth * scale
  const renderedH = geoHeight * scale
  const offsetX = (bounds.width - renderedW) / 2
  const offsetY = (bounds.height - renderedH) / 2

  const x = offsetX + (lon - bounds.minLon) * cosLat * scale
  const y = offsetY + (bounds.maxLat - lat) * scale

  return {
    x: Math.round(x * 10) / 10,
    y: Math.round(y * 10) / 10,
  }
}

// Perímetro geográfico simplificado y fiel de Uruguay en sentido horario [lon, lat]
export const URUGUAY_PERIMETER_COORDS = [
  [-57.62, -30.18], // Bella Unión / Barra del Cuareim
  [-57.15, -30.09],
  [-56.72, -30.22],
  [-56.46, -30.40], // Artigas
  [-56.04, -30.86], // Masoller
  [-55.55, -30.90], // Rivera
  [-54.92, -31.42],
  [-54.16, -31.87], // Aceguá
  [-53.68, -32.22],
  [-53.38, -32.60], // Río Branco
  [-53.18, -32.92], // Laguna Merín
  [-53.55, -33.26],
  [-53.38, -33.69], // Chuy
  [-53.54, -34.05], // Punta del Diablo
  [-53.78, -34.40], // Cabo Polonio
  [-54.15, -34.66], // La Paloma
  [-54.63, -34.84], // José Ignacio
  [-54.95, -34.97], // Punta del Este
  [-55.05, -34.89], // Punta Ballena
  [-55.28, -34.87], // Piriápolis
  [-55.76, -34.77], // Atlántida
  [-56.02, -34.86], // Carrasco / Costa
  [-56.19, -34.91], // Montevideo
  [-56.40, -34.85], // Punta Espinillo
  [-56.78, -34.72],
  [-57.35, -34.44], // Juan Lacaze
  [-57.85, -34.47], // Colonia del Sacramento
  [-58.29, -34.00], // Carmelo
  [-58.43, -33.89], // Nueva Palmira
  [-58.35, -33.42],
  [-58.31, -33.12], // Fray Bentos
  [-58.13, -32.68],
  [-58.08, -32.32], // Paysandú
  [-57.97, -31.38], // Salto
  [-57.86, -30.72],
]

export function buildUruguaySvgPath() {
  const points = URUGUAY_PERIMETER_COORDS.map(([lon, lat]) => projectLatLonToSvg(lat, lon))
  return (
    points
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
      .join(' ') + ' Z'
  )
}

export const PROJECT_LOCATIONS = [
  {
    id: 'montevideo',
    name: 'Montevideo',
    region: 'Capital & Área Metropolitana',
    status: 'Hub Principal Activo',
    lat: -34.9011,
    lon: -56.1645,
    coordsLabel: '34.90° S · 56.16° W',
    labelOffset: { dx: -16, dy: -26, anchor: 'end' },
    summary:
      'Centro operativo de ingeniería, obra tradicional, reformas integrales llave en mano y adecuaciones comerciales con seguimiento diario en Portal OxI.',
    neighborhoods: ['Carrasco', 'Pocitos', 'Punta Carretas', 'Buceo', 'Ciudad Vieja', 'Ciudad de la Costa'],
    highlights: [
      {
        title: 'Reformas integrales y ampliaciones residenciales',
        detail: 'Ejecución llave en mano con control de rubros, cronograma en cascada y trazabilidad en vivo.',
      },
      {
        title: 'Obras comerciales y oficinas corporativas',
        detail: 'Planificación acelerada para cumplir fechas de apertura sin desvíos presupuestarios.',
      },
      {
        title: 'Estructuras metálicas, escaleras y cerramientos',
        detail: 'Ingeniería de despiece paramétrico y coordinación directa de montaje en obra.',
      },
    ],
    contactSubject: 'Desarrollo / Obra nueva',
    contactNote: 'Zona de obra: Montevideo y Área Metropolitana.',
  },
  {
    id: 'punta-del-este',
    name: 'Punta del Este',
    region: 'Maldonado & Zona Este',
    status: 'Plaza Activa',
    lat: -34.9667,
    lon: -54.9500,
    coordsLabel: '34.97° S · 54.95° W',
    labelOffset: { dx: 18, dy: -22, anchor: 'start' },
    summary:
      'Desarrollos residenciales, viviendas tradicionales, galerías estructurales y reformas de alto estándar con control físico-financiero remoto para propietarios e inversores.',
    neighborhoods: ['La Barra', 'Punta Ballena', 'Manantiales', 'Península', 'Rincón del Indio', 'Maldonado'],
    highlights: [
      {
        title: 'Viviendas tradicionales y casas de veraneo',
        detail: 'Dirección técnica integral con reportes en vivo en el Portal de Obra para dueños a distancia.',
      },
      {
        title: 'Galerías, pérgolas y estructuras mixtas',
        detail: 'Sistemas en acero, hormigón y madera tratados para clima costero con mínimo desperdicio.',
      },
      {
        title: 'Reformas y puesta a punto pre-temporada',
        detail: 'Cronogramas cerrados con recálculo climático automático para llegar a tiempo.',
      },
    ],
    contactSubject: 'Desarrollo / Obra nueva',
    contactNote: 'Zona de obra: Punta del Este / Maldonado.',
  },
]

export function getProjectedLocations() {
  return PROJECT_LOCATIONS.map((loc) => ({
    ...loc,
    point: projectLatLonToSvg(loc.lat, loc.lon),
  }))
}
