import test from 'node:test'
import assert from 'node:assert/strict'
import {
  clampAreaM2,
  simulateConstructionProject,
  buildSimulatorContactSummary,
} from './constructionSimulator.js'

test('clampAreaM2 acota la superficie entre 20 y 500 m2 y maneja valores inválidos', () => {
  assert.equal(clampAreaM2(5), 20)
  assert.equal(clampAreaM2(1200), 500)
  assert.equal(clampAreaM2(124.6), 125)
  assert.equal(clampAreaM2('invalido'), 100)
})

test('simulateConstructionProject calcula plazos, incidencia porcentual y fases Gantt sin precios fijos por m2', () => {
  const sim = simulateConstructionProject({
    projectType: 'vivienda',
    areaM2: 120,
    finishLevel: 'llave_en_mano',
    hasPlans: true,
    includeLaborControl: true,
  })

  assert.equal(sim.projectType, 'vivienda')
  assert.equal(sim.areaM2, 120)
  assert.equal(sim.savingsMinPercent, 10)
  assert.equal(sim.savingsMaxPercent, 15)
  assert.equal(sim.phases.length, 5)
  assert.equal(sim.phases[0].startWeek, 1)
  assert.equal(sim.phases[sim.phases.length - 1].endWeek, sim.estimatedWeeks)
  assert.equal(sim.phases.reduce((sum, p) => sum + p.sharePercent, 0), 100)
  assert.equal(sim.automations.length, 5)
})

test('simulateConstructionProject escala el plazo según nivel de terminación y tipo de obra', () => {
  const standard = simulateConstructionProject({ projectType: 'reforma', areaM2: 80, finishLevel: 'estandar' })
  const premium = simulateConstructionProject({ projectType: 'reforma', areaM2: 80, finishLevel: 'premium' })

  assert.ok(premium.estimatedWeeks >= standard.estimatedWeeks)
})

test('buildSimulatorContactSummary genera texto legible con los parámetros elegidos sin montos fijos', () => {
  const sim = simulateConstructionProject({
    projectType: 'comercial',
    areaM2: 150,
    finishLevel: 'estandar',
    hasPlans: false,
    includeLaborControl: true,
  })
  const text = buildSimulatorContactSummary(sim)

  assert.match(text, /Local \/ Obra comercial/)
  assert.match(text, /150 m²/)
  assert.match(text, /Estándar optimizado/)
  assert.doesNotMatch(text, /US\$/)
})
