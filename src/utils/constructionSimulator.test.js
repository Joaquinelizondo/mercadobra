import test from 'node:test'
import assert from 'node:assert/strict'
import {
  simulateConstructionProject,
  buildSimulatorContactSummary,
} from './constructionSimulator.js'

test('simulateConstructionProject calcula plazos de ejemplo, incidencia porcentual y fases Gantt sin m2 ni precios fijos', () => {
  const sim = simulateConstructionProject({
    projectType: 'vivienda',
    finishLevel: 'llave_en_mano',
    hasPlans: true,
    includeLaborControl: true,
  })

  assert.equal(sim.projectType, 'vivienda')
  assert.equal(sim.savingsMinPercent, 10)
  assert.equal(sim.savingsMaxPercent, 15)
  assert.equal(sim.phases.length, 5)
  assert.equal(sim.phases[0].startWeek, 1)
  assert.equal(sim.phases[sim.phases.length - 1].endWeek, sim.estimatedWeeks)
  assert.equal(sim.phases.reduce((sum, p) => sum + p.sharePercent, 0), 100)
  assert.equal(sim.automations.length, 5)
})

test('simulateConstructionProject ajusta el plazo de ejemplo según nivel de terminación', () => {
  const standard = simulateConstructionProject({ projectType: 'reforma', finishLevel: 'estandar' })
  const premium = simulateConstructionProject({ projectType: 'reforma', finishLevel: 'premium' })

  assert.ok(premium.estimatedWeeks >= standard.estimatedWeeks)
})

test('buildSimulatorContactSummary genera texto legible sin m2 ni montos fijos', () => {
  const sim = simulateConstructionProject({
    projectType: 'comercial',
    finishLevel: 'estandar',
    hasPlans: false,
    includeLaborControl: true,
  })
  const text = buildSimulatorContactSummary(sim)

  assert.match(text, /Local \/ Obra comercial/)
  assert.match(text, /Estándar optimizado/)
  assert.doesNotMatch(text, /US\$/)
  assert.doesNotMatch(text, /m²/)
})
