import test from 'node:test'
import assert from 'node:assert/strict'
import {
  URUGUAY_BOUNDS,
  projectLatLonToSvg,
  buildUruguaySvgPath,
  getProjectedLocations,
} from './projectLocations.js'

test('projectLatLonToSvg proyecta Montevideo al oeste de Punta del Este dentro del lienzo SVG', () => {
  const mvd = projectLatLonToSvg(-34.9011, -56.1645)
  const pde = projectLatLonToSvg(-34.9667, -54.95)

  assert.ok(mvd.x > 0 && mvd.x < URUGUAY_BOUNDS.width)
  assert.ok(mvd.y > 0 && mvd.y < URUGUAY_BOUNDS.height)
  assert.ok(pde.x > mvd.x, 'Punta del Este debe quedar al este de Montevideo')
  assert.ok(pde.y > mvd.y, 'Punta del Este debe quedar levemente más al sur que Montevideo')
})

test('buildUruguaySvgPath genera un path SVG cerrado y válido', () => {
  const path = buildUruguaySvgPath()
  assert.ok(path.startsWith('M '))
  assert.ok(path.endsWith(' Z'))
  assert.ok(path.split('L ').length > 20)
})

test('getProjectedLocations incluye Montevideo y Punta del Este con coordenadas proyectadas', () => {
  const locations = getProjectedLocations()
  const ids = locations.map((l) => l.id)
  assert.deepEqual(ids, ['montevideo', 'punta-del-este'])
  locations.forEach((loc) => {
    assert.ok(Number.isFinite(loc.point.x))
    assert.ok(Number.isFinite(loc.point.y))
  })
})
