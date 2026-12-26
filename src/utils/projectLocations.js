/**
 * Datos geográficos, siluetas del Cono Sur y proyección para el mapa interactivo
 * de obras de Óxida Studio (Vista Cono Sur → Zoom a Uruguay: Montevideo y Punta del Este).
 */

export const MAP_VIEWBOX = {
  width: 640,
  height: 520,
}

// Bounding box geográfico del Cono Sur proyectado en el lienzo base 640x520
export const CONO_SUR_BOUNDS = {
  minLon: -77.0,
  maxLon: -45.5,
  minLat: -56.0,
  maxLat: -20.5,
  width: MAP_VIEWBOX.width,
  height: MAP_VIEWBOX.height,
  padX: 32,
  padY: 22,
}

/**
 * Proyecta coordenadas geográficas (lat, lon) al espacio base del Cono Sur (640x520),
 * compensando el factor coseno en la latitud media del Cono Sur (-35°).
 */
export function projectLatLonToSvg(lat, lon, bounds = CONO_SUR_BOUNDS) {
  const cosLat = Math.cos((-35 * Math.PI) / 180)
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
    x: Math.round(x * 100) / 100,
    y: Math.round(y * 100) / 100,
  }
}

export function coordsToSvgPath(coords) {
  const points = coords.map(([lon, lat]) => projectLatLonToSvg(lat, lon))
  return points.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ') + ' Z'
}

// Perímetro fiel de Uruguay [lon, lat]
export const URUGUAY_PERIMETER_COORDS = [
  [-57.62, -30.18],
  [-57.15, -30.09],
  [-56.72, -30.22],
  [-56.46, -30.40],
  [-56.04, -30.86],
  [-55.55, -30.90],
  [-54.92, -31.42],
  [-54.16, -31.87],
  [-53.68, -32.22],
  [-53.38, -32.60],
  [-53.18, -32.92],
  [-53.55, -33.26],
  [-53.38, -33.69],
  [-53.54, -34.05],
  [-53.78, -34.40],
  [-54.15, -34.66],
  [-54.63, -34.84],
  [-54.95, -34.97],
  [-55.05, -34.89],
  [-55.28, -34.87],
  [-55.76, -34.77],
  [-56.02, -34.86],
  [-56.19, -34.91],
  [-56.40, -34.85],
  [-56.78, -34.72],
  [-57.35, -34.44],
  [-57.85, -34.47],
  [-58.29, -34.00],
  [-58.43, -33.89],
  [-58.35, -33.42],
  [-58.31, -33.12],
  [-58.13, -32.68],
  [-58.08, -32.32],
  [-57.97, -31.38],
  [-57.86, -30.72],
]

// Siluetas simplificadas de los países vecinos del Cono Sur [lon, lat]
export const CONO_SUR_NEIGHBORS = [
  {
    id: 'argentina',
    name: 'ARGENTINA',
    labelCoord: [-64.8, -36.4],
    coords: [
      [-66.5, -21.8],
      [-62.6, -22.2],
      [-60.5, -23.8],
      [-57.6, -25.3],
      [-58.6, -27.4],
      [-55.9, -27.3],
      [-54.5, -25.6],
      [-53.6, -26.2],
      [-55.7, -28.0],
      [-57.6, -30.2],
      [-58.1, -32.3],
      [-58.4, -33.9],
      [-58.1, -34.6],
      [-56.8, -36.3],
      [-57.5, -38.0],
      [-60.2, -38.9],
      [-62.1, -39.0],
      [-62.3, -40.8],
      [-65.0, -41.0],
      [-63.6, -42.5],
      [-65.3, -43.3],
      [-67.5, -45.9],
      [-65.7, -47.2],
      [-67.6, -49.3],
      [-68.4, -52.3],
      [-66.6, -54.8],
      [-68.6, -55.0],
      [-68.6, -52.5],
      [-72.0, -52.0],
      [-73.2, -49.0],
      [-71.8, -46.0],
      [-71.6, -41.0],
      [-71.2, -37.0],
      [-69.9, -33.0],
      [-69.4, -29.0],
      [-68.4, -25.0],
      [-67.2, -22.8],
    ],
  },
  {
    id: 'chile',
    name: 'CHILE',
    labelCoord: [-71.8, -33.2],
    coords: [
      [-70.3, -20.5],
      [-68.5, -20.5],
      [-67.2, -22.8],
      [-68.4, -25.0],
      [-69.4, -29.0],
      [-69.9, -33.0],
      [-71.2, -37.0],
      [-71.6, -41.0],
      [-71.8, -46.0],
      [-73.2, -49.0],
      [-72.0, -52.0],
      [-68.6, -52.5],
      [-68.6, -55.1],
      [-70.8, -55.4],
      [-74.6, -52.5],
      [-75.5, -48.0],
      [-74.2, -43.5],
      [-73.6, -39.5],
      [-73.2, -36.5],
      [-71.7, -33.0],
      [-71.4, -29.0],
      [-70.6, -24.5],
    ],
  },
  {
    id: 'paraguay',
    name: 'PARAGUAY',
    labelCoord: [-58.4, -23.6],
    coords: [
      [-62.6, -22.2],
      [-61.5, -20.5],
      [-58.0, -20.5],
      [-57.5, -22.1],
      [-55.6, -22.6],
      [-54.3, -24.1],
      [-54.6, -25.6],
      [-55.9, -27.3],
      [-58.6, -27.4],
      [-57.6, -25.3],
      [-60.5, -23.8],
    ],
  },
  {
    id: 'brasil',
    name: 'BRASIL',
    labelCoord: [-50.8, -26.5],
    coords: [
      [-58.0, -20.5],
      [-45.8, -20.5],
      [-45.8, -23.8],
      [-48.0, -25.2],
      [-48.6, -27.6],
      [-49.7, -29.3],
      [-51.2, -31.0],
      [-52.1, -32.2],
      [-53.38, -33.69],
      [-53.55, -33.26],
      [-53.18, -32.92],
      [-53.38, -32.60],
      [-54.16, -31.87],
      [-55.55, -30.90],
      [-56.46, -30.40],
      [-57.62, -30.18],
      [-55.7, -28.0],
      [-53.6, -26.2],
      [-54.5, -25.6],
      [-54.3, -24.1],
      [-55.6, -22.6],
      [-57.5, -22.1],
    ],
  },
]

export function buildUruguaySvgPath() {
  return coordsToSvgPath(URUGUAY_PERIMETER_COORDS)
}

export function buildConoSurNeighborPaths() {
  return CONO_SUR_NEIGHBORS.map((country) => ({
    id: country.id,
    name: country.name,
    path: coordsToSvgPath(country.coords),
    labelPoint: projectLatLonToSvg(country.labelCoord[1], country.labelCoord[0]),
  }))
}

/**
 * Calcula la cámara (centro en coordenadas base + escala) para enfocar Uruguay
 * dentro del lienzo 640x520 con margen limpio para los pines costeros.
 */
export function getUruguayCamera() {
  const pts = URUGUAY_PERIMETER_COORDS.map(([lon, lat]) => projectLatLonToSvg(lat, lon))
  const minX = Math.min(...pts.map((p) => p.x))
  const maxX = Math.max(...pts.map((p) => p.x))
  const minY = Math.min(...pts.map((p) => p.y))
  const maxY = Math.max(...pts.map((p) => p.y))

  const uyW = maxX - minX
  const uyH = maxY - minY
  const scale = Math.min((MAP_VIEWBOX.width * 0.7) / uyW, (MAP_VIEWBOX.height * 0.72) / uyH)

  return {
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2 + 2,
    scale: Math.round(scale * 100) / 100,
  }
}

export function worldToScreen(point, camera) {
  return {
    x: Math.round((MAP_VIEWBOX.width / 2 + (point.x - camera.cx) * camera.scale) * 10) / 10,
    y: Math.round((MAP_VIEWBOX.height / 2 + (point.y - camera.cy) * camera.scale) * 10) / 10,
  }
}

export const CONO_SUR_OVERVIEW = {
  eyebrow: 'Visión Regional · Cono Sur',
  title: 'Base operativa en Uruguay, tecnología preparada para el Cono Sur.',
  summary:
    'Arrancamos consolidando obras tradicionales y reformas potenciadas con IA en Uruguay —con proyectos ejecutados y en curso en Montevideo y Punta del Este— sobre una plataforma diseñada para escalar regionalmente.',
  metrics: [
    { label: 'Plazas con obras', value: 'Montevideo & Punta del Este' },
    { label: 'Estado', value: 'Obras ejecutadas y en curso' },
    { label: 'Plataforma OxI', value: 'Arquitectura multi-país' },
  ],
}

export const PROJECT_LOCATIONS = [
  {
    id: 'montevideo',
    name: 'Montevideo',
    region: 'Uruguay · Capital',
    status: 'Presencia activa',
    lat: -34.9011,
    lon: -56.1645,
    coordsLabel: '34.90° S · 56.16° W',
    labelOffset: { dx: -18, dy: -26, anchor: 'end' },
    summary:
      'Hub principal de Óxida Studio en Uruguay, con proyectos ejecutados y obras actualmente en curso gestionadas con nuestra plataforma OxI.',
    operationMode: 'Obra tradicional, reformas integrales y estructuras',
    trackingMode: 'Dirección técnica presencial + Portal de avance de obra',
    contactSubject: 'Desarrollo / Obra nueva',
    contactNote: 'Zona de obra: Montevideo, Uruguay.',
  },
  {
    id: 'punta-del-este',
    name: 'Punta del Este',
    region: 'Uruguay · Este',
    status: 'Presencia activa',
    lat: -34.9667,
    lon: -54.9500,
    coordsLabel: '34.97° S · 54.95° W',
    labelOffset: { dx: 18, dy: -22, anchor: 'start' },
    summary:
      'Plaza consolidada en el este de Uruguay, con obras entregadas y desarrollos activos con trazabilidad remota para propietarios e inversores.',
    operationMode: 'Viviendas tradicionales, reformas y estructuras mixtas',
    trackingMode: 'Seguimiento físico-financiero remoto en Portal OxI',
    contactSubject: 'Desarrollo / Obra nueva',
    contactNote: 'Zona de obra: Punta del Este, Uruguay.',
  },
]

export const URUGUAY_REFERENCE_CITIES = [
  { id: 'rivera', name: 'Rivera', lat: -30.9053, lon: -55.5508, dx: 0, dy: -9, anchor: 'middle' },
  { id: 'salto', name: 'Salto', lat: -31.3833, lon: -57.9667, dx: 8, dy: 3, anchor: 'start' },
  { id: 'paysandu', name: 'Paysandú', lat: -32.3214, lon: -58.0756, dx: 8, dy: 3, anchor: 'start' },
  { id: 'melo', name: 'Melo', lat: -32.3703, lon: -54.1675, dx: -8, dy: 3, anchor: 'end' },
  { id: 'durazno', name: 'Durazno', lat: -33.3806, lon: -56.5236, dx: 0, dy: -9, anchor: 'middle' },
  { id: 'colonia', name: 'Colonia', lat: -34.4626, lon: -57.8400, dx: -8, dy: -8, anchor: 'end' },
  { id: 'rocha', name: 'Rocha', lat: -34.4833, lon: -54.3333, dx: 9, dy: 3, anchor: 'start' },
]

export function getProjectedReferenceCities() {
  const uruguayCamera = getUruguayCamera()
  return URUGUAY_REFERENCE_CITIES.map((city) => {
    const worldPoint = projectLatLonToSvg(city.lat, city.lon)
    return {
      ...city,
      point: worldPoint,
      uruguayPoint: worldToScreen(worldPoint, uruguayCamera),
    }
  })
}

export function getProjectedLocations() {
  const uruguayCamera = getUruguayCamera()
  return PROJECT_LOCATIONS.map((loc) => {
    const worldPoint = projectLatLonToSvg(loc.lat, loc.lon)
    return {
      ...loc,
      point: worldPoint,
      uruguayPoint: worldToScreen(worldPoint, uruguayCamera),
    }
  })
}
