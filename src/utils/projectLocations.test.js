import test from 'node:test'
import assert from 'node:assert/strict'
import {
  MAP_VIEWBOX,
  projectLatLonToSvg,
  buildUruguaySvgPath,
  buildConoSurNeighborPaths,
  getUruguayCamera,
  getProjectedLocations,
  getProjectedReferenceCities,
} from './projectLocations.js'

test('projectLatLonToSvg proyecta Montevideo al oeste de Punta del Este dentro del lienzo del Cono Sur', () => {
  const mvd = projectLatLonToSvg(-34.9011, -56.1645)
  const pde = projectLatLonToSvg(-34.9667, -54.95)

  assert.ok(mvd.x > 0 && mvd.x < MAP_VIEWBOX.width)
  assert.ok(mvd.y > 0 && mvd.y < MAP_VIEWBOX.height)
  assert.ok(pde.x > mvd.x, 'Punta del Este debe quedar al este de Montevideo')
  assert.ok(pde.y > mvd.y, 'Punta del Este debe quedar levemente más al sur que Montevideo')
})

test('buildUruguaySvgPath y buildConoSurNeighborPaths generan siluetas SVG válidas', () => {
  const uyPath = buildUruguaySvgPath()
  assert.ok(uyPath.startsWith('M ') && uyPath.endsWith(' Z'))

  const neighbors = buildConoSurNeighborPaths()
  assert.deepEqual(
    neighbors.map((n) => n.id),
    ['argentina', 'chile', 'paraguay', 'brasil']
  )
  neighbors.forEach((n) => {
    assert.ok(n.path.startsWith('M ') && n.path.endsWith(' Z'))
  })
})

test('getUruguayCamera y getProjectedLocations ubican Montevideo y Punta del Este dentro de la vista zoom de Uruguay', () => {
  const camera = getUruguayCamera()
  assert.ok(camera.scale > 3, 'La vista de Uruguay debe aplicar zoom significativo sobre el Cono Sur')

  const locations = getProjectedLocations()
  assert.deepEqual(
    locations.map((l) => l.id),
    ['montevideo', 'punta-del-este']
  )
  locations.forEach((loc) => {
    assert.ok(loc.uruguayPoint.x > 0 && loc.uruguayPoint.x < MAP_VIEWBOX.width)
    assert.ok(loc.uruguayPoint.y > 0 && loc.uruguayPoint.y < MAP_VIEWBOX.height)
  })
})

test('getProjectedReferenceCities proyecta ciudades de referencia de Uruguay dentro del lienzo', () => {
  const cities = getProjectedReferenceCities()
  assert.ok(cities.length >= 6)
  cities.forEach((city) => {
    assert.ok(city.uruguayPoint.x > 0 && city.uruguayPoint.x < MAP_VIEWBOX.width)
    assert.ok(city.uruguayPoint.y > 0 && city.uruguayPoint.y < MAP_VIEWBOX.height)
  })
})
