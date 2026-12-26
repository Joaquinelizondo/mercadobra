import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  SIMULATOR_PROJECT_TYPES,
  SIMULATOR_FINISH_LEVELS,
  simulateConstructionProject,
  buildSimulatorContactSummary,
} from '../utils/constructionSimulator'
import './ConstructionAiSimulator.css'

const AREA_PRESETS = [60, 120, 200, 320]

export default function ConstructionAiSimulator() {
  const navigate = useNavigate()
  const [projectType, setProjectType] = useState('vivienda')
  const [areaM2, setAreaM2] = useState(120)
  const [finishLevel, setFinishLevel] = useState('llave_en_mano')
  const [hasPlans, setHasPlans] = useState(false)
  const [includeLaborControl, setIncludeLaborControl] = useState(true)
  const [activeView, setActiveView] = useState('gantt')

  const result = useMemo(
    () =>
      simulateConstructionProject({
        projectType,
        areaM2,
        finishLevel,
        hasPlans,
        includeLaborControl,
      }),
    [projectType, areaM2, finishLevel, hasPlans, includeLaborControl]
  )

  function handleSendToContact() {
    navigate('/contacto#formulario-contacto', {
      state: {
        prefillSubject: result.contactSubject,
        prefillMessage: buildSimulatorContactSummary(result),
      },
    })
  }

  return (
    <section className="oxi-sim" id="simulador-ia" aria-labelledby="oxi-sim-title">
      <div className="oxi-sim-header">
        <div>
          <span className="oxi-sim-kicker">Demo Interactiva · Inteligencia Constructiva</span>
          <h2 id="oxi-sim-title">Simulá la planificación y el ahorro de tu obra.</h2>
          <p className="oxi-sim-subtitle">
            Elegí tipología y superficie para ver en vivo una secuencia preliminar de Gantt OxI, la incidencia porcentual por rubro y el impacto estimado de automatizar procesos frente a una obra tradicional sin control.
          </p>
        </div>
        <div className="oxi-sim-header-badge">
          <strong>Sin registro · En tiempo real</strong>
          <span>Motor paramétrico OxI</span>
        </div>
      </div>

      <div className="oxi-sim-grid">
        {/* PANEL IZQUIERDO: PARÁMETROS */}
        <div className="oxi-sim-controls">
          <div className="oxi-sim-field">
            <label className="oxi-sim-label">1. Tipo de desarrollo u obra</label>
            <div className="oxi-sim-type-grid">
              {Object.values(SIMULATOR_PROJECT_TYPES).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`oxi-sim-choice ${projectType === item.id ? 'is-active' : ''}`}
                  onClick={() => setProjectType(item.id)}
                >
                  <span>{item.shortLabel}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="oxi-sim-field">
            <div className="oxi-sim-label-row">
              <label htmlFor="oxi-sim-area-range" className="oxi-sim-label">
                2. Superficie aproximada
              </label>
              <strong className="oxi-sim-area-value">{result.areaM2} m²</strong>
            </div>
            <input
              id="oxi-sim-area-range"
              type="range"
              min="20"
              max="500"
              step="5"
              value={areaM2}
              onChange={(e) => setAreaM2(Number(e.target.value))}
              className="oxi-sim-slider"
            />
            <div className="oxi-sim-presets">
              {AREA_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`oxi-sim-preset ${result.areaM2 === preset ? 'is-active' : ''}`}
                  onClick={() => setAreaM2(preset)}
                >
                  {preset} m²
                </button>
              ))}
            </div>
          </div>

          <div className="oxi-sim-field">
            <label className="oxi-sim-label">3. Nivel de terminación y alcance</label>
            <div className="oxi-sim-finish-list">
              {Object.values(SIMULATOR_FINISH_LEVELS).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  className={`oxi-sim-finish ${finishLevel === lvl.id ? 'is-active' : ''}`}
                  onClick={() => setFinishLevel(lvl.id)}
                >
                  <strong>{lvl.label}</strong>
                  <small>{lvl.desc}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="oxi-sim-toggles">
            <label className="oxi-sim-checkbox">
              <input
                type="checkbox"
                checked={hasPlans}
                onChange={(e) => setHasPlans(e.target.checked)}
              />
              <span>Ya tengo planos o anteproyecto (acelera el cómputo IA)</span>
            </label>
            <label className="oxi-sim-checkbox">
              <input
                type="checkbox"
                checked={includeLaborControl}
                onChange={(e) => setIncludeLaborControl(e.target.checked)}
              />
              <span>Incluir cálculo automatizado de jornales y cargas sociales</span>
            </label>
          </div>
        </div>

        {/* PANEL DERECHO: RESULTADOS INTERACTIVOS */}
        <div className="oxi-sim-output">
          <div className="oxi-sim-tabs" role="tablist" aria-label="Vista de la simulación">
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'gantt'}
              className={`oxi-sim-tab ${activeView === 'gantt' ? 'is-active' : ''}`}
              onClick={() => setActiveView('gantt')}
            >
              📊 Mini Gantt OxI ({result.estimatedWeeks} sem.)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'summary'}
              className={`oxi-sim-tab ${activeView === 'summary' ? 'is-active' : ''}`}
              onClick={() => setActiveView('summary')}
            >
              🧩 Estructura por Rubros (%)
            </button>
          </div>

          {/* KPIs principales (sin precios fijos por m²) */}
          <div className="oxi-sim-kpis">
            <div className="oxi-sim-kpi oxi-sim-kpi--savings">
              <span>Reducción de desvíos</span>
              <strong>
                {result.savingsMinPercent}% – {result.savingsMaxPercent}%
              </strong>
              <small>Ahorro proyectado vs. obra sin control</small>
            </div>
            <div className="oxi-sim-kpi oxi-sim-kpi--highlight">
              <span>Plazo proyectado OxI</span>
              <strong>{result.estimatedWeeks} semanas</strong>
              <small>Hasta {result.weeksSaved} sem. menos de fricción</small>
            </div>
            <div className="oxi-sim-kpi">
              <span>Presupuesto formal</span>
              <strong>A medida</strong>
              <small>Calculado sobre tus planos y relevamiento</small>
            </div>
          </div>

          {activeView === 'summary' ? (
            <div className="oxi-sim-panel">
              <div className="oxi-sim-panel-head">
                <h3>Incidencia estimada por rubro</h3>
                <span>Distribución porcentual del presupuesto</span>
              </div>
              <div className="oxi-sim-rubros">
                {result.phases.map((phase) => (
                  <div key={phase.index} className="oxi-sim-rubro-row">
                    <div className="oxi-sim-rubro-top">
                      <span>
                        <b>0{phase.index}</b> {phase.name}
                      </span>
                      <strong>{phase.sharePercent}%</strong>
                    </div>
                    <div className="oxi-sim-rubro-bar">
                      <div style={{ width: `${phase.sharePercent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="oxi-sim-panel">
              <div className="oxi-sim-panel-head">
                <h3>Secuencia preliminar en cascada</h3>
                <span>Semana 1 → Semana {result.estimatedWeeks}</span>
              </div>
              <div className="oxi-sim-gantt">
                {result.phases.map((phase) => {
                  const leftPct = ((phase.startWeek - 1) / result.estimatedWeeks) * 100
                  const widthPct = Math.max(10, (phase.weeks / result.estimatedWeeks) * 100)
                  return (
                    <div key={phase.index} className="oxi-sim-gantt-row">
                      <div className="oxi-sim-gantt-label">
                        <strong>0{phase.index}. {phase.name}</strong>
                        <small>
                          Sem. {phase.startWeek}–{phase.endWeek} ({phase.weeks} sem.)
                        </small>
                      </div>
                      <div className="oxi-sim-gantt-track">
                        <div
                          className="oxi-sim-gantt-bar"
                          style={{ left: `${leftPct}%`, width: `${Math.min(100 - leftPct, widthPct)}%` }}
                        >
                          <span>{phase.weeks}s</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Automatizaciones activadas */}
          <div className="oxi-sim-auto-box">
            <span className="oxi-sim-auto-title">Automatizaciones activadas para este proyecto:</span>
            <ul>
              {result.automations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="oxi-sim-actions">
            <button type="button" onClick={handleSendToContact} className="oxi-sim-btn oxi-sim-btn--primary">
              Solicitar cotización formal ↗
            </button>
            <Link to="/partner" className="oxi-sim-btn oxi-sim-btn--secondary">
              Probar Demo Completa OxI Pro ⚡
            </Link>
          </div>

          <p className="oxi-sim-disclaimer">
            * Simulación orientativa de planificación y eficiencia. El presupuesto formal en dólares se elabora tras relevar planos, ubicación y memoria constructiva.
          </p>
        </div>
      </div>
    </section>
  )
}
