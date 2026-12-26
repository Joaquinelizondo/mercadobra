import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  URUGUAY_BOUNDS,
  buildUruguaySvgPath,
  getProjectedLocations,
} from '../utils/projectLocations'
import './UruguayProjectsMap.css'

export default function UruguayProjectsMap() {
  const navigate = useNavigate()
  const uruguayPath = useMemo(() => buildUruguaySvgPath(), [])
  const locations = useMemo(() => getProjectedLocations(), [])
  const [selectedId, setSelectedId] = useState(locations[0]?.id || 'montevideo')

  const selected = locations.find((loc) => loc.id === selectedId) || locations[0]
  const mvd = locations.find((loc) => loc.id === 'montevideo')
  const pde = locations.find((loc) => loc.id === 'punta-del-este')

  // Curva suave sobre la costa uniendo Montevideo y Punta del Este
  const corridorPath = useMemo(() => {
    if (!mvd || !pde) return ''
    const midX = (mvd.point.x + pde.point.x) / 2
    const midY = Math.min(mvd.point.y, pde.point.y) - 18
    return `M ${mvd.point.x} ${mvd.point.y} Q ${midX} ${midY} ${pde.point.x} ${pde.point.y}`
  }, [mvd, pde])

  function handleQuoteInLocation(loc) {
    navigate('/contacto#formulario-contacto', {
      state: {
        prefillSubject: loc.contactSubject,
        prefillMessage: `${loc.contactNote}\n\nQuisiera coordinar una evaluación técnica y cotización para una obra en ${loc.name}.`,
      },
    })
  }

  return (
    <section className="uy-map-section" id="ubicaciones-obras" aria-labelledby="uy-map-title">
      <div className="uy-map-header">
        <div>
          <span className="uy-map-kicker">Presencia & Cobertura Activa</span>
          <h2 id="uy-map-title">Dónde estamos construyendo hoy.</h2>
          <p className="uy-map-subtitle">
            Operamos activamente en el corredor sur y este de Uruguay, comenzando por <strong>Montevideo</strong> y <strong>Punta del Este</strong>, con dirección técnica presencial y seguimiento digital en vivo.
          </p>
        </div>
        <div className="uy-map-pills" role="tablist" aria-label="Seleccionar ciudad">
          {locations.map((loc) => (
            <button
              key={loc.id}
              type="button"
              role="tab"
              aria-selected={selected.id === loc.id}
              className={`uy-map-city-pill ${selected.id === loc.id ? 'is-active' : ''}`}
              onClick={() => setSelectedId(loc.id)}
            >
              <span className="uy-pill-dot" aria-hidden="true" />
              {loc.name}
            </button>
          ))}
        </div>
      </div>

      <div className="uy-map-layout">
        {/* LIENZO SVG INTERACTIVO DE URUGUAY */}
        <div className="uy-map-canvas-wrap">
          <div className="uy-map-hud-top">
            <span className="uy-hud-tag">URUGUAY · CORREDOR ACTIVO</span>
            <span className="uy-hud-coords">{selected.coordsLabel}</span>
          </div>

          <svg
            viewBox={`0 0 ${URUGUAY_BOUNDS.width} ${URUGUAY_BOUNDS.height}`}
            className="uy-map-svg"
            role="img"
            aria-label="Mapa interactivo de obras de Óxida Studio en Montevideo y Punta del Este"
          >
            <defs>
              {/* Patrón de grilla arquitectónica de puntos */}
              <pattern id="uy-dot-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1" fill="rgba(255,255,255,0.08)" />
              </pattern>

              {/* Gradiente del territorio */}
              <linearGradient id="uy-land-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e2230" />
                <stop offset="55%" stopColor="#171a24" />
                <stop offset="100%" stopColor="#261c17" />
              </linearGradient>

              {/* Resplandor costero detrás de Montevideo y Punta del Este */}
              <radialGradient id="uy-coastal-glow" cx="55%" cy="84%" r="36%">
                <stop offset="0%" stopColor="rgba(234, 88, 12, 0.34)" />
                <stop offset="60%" stopColor="rgba(234, 88, 12, 0.08)" />
                <stop offset="100%" stopColor="rgba(234, 88, 12, 0)" />
              </radialGradient>

              <filter id="uy-pin-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Fondo técnico */}
            <rect width={URUGUAY_BOUNDS.width} height={URUGUAY_BOUNDS.height} fill="url(#uy-dot-grid)" />
            <rect width={URUGUAY_BOUNDS.width} height={URUGUAY_BOUNDS.height} fill="url(#uy-coastal-glow)" />

            {/* Líneas sutiles de coordenadas */}
            <g stroke="rgba(255,255,255,0.045)" strokeWidth="1">
              <line x1="0" y1="130" x2="640" y2="130" />
              <line x1="0" y1="260" x2="640" y2="260" />
              <line x1="0" y1="390" x2="640" y2="390" />
              <line x1="160" y1="0" x2="160" y2="520" />
              <line x1="320" y1="0" x2="320" y2="520" />
              <line x1="480" y1="0" x2="480" y2="520" />
            </g>

            {/* Sombra suave bajo la silueta de Uruguay */}
            <path
              d={uruguayPath}
              transform="translate(0, 8)"
              fill="rgba(0, 0, 0, 0.45)"
            />

            {/* Silueta geográfica de Uruguay */}
            <path
              d={uruguayPath}
              fill="url(#uy-land-grad)"
              stroke="rgba(249, 115, 22, 0.42)"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />

            {/* Etiquetas geográficas discretas */}
            <text x="315" y="235" textAnchor="middle" className="uy-map-watermark">
              URUGUAY
            </text>
            <text x="235" y="486" textAnchor="middle" className="uy-map-water-label">
              RÍO DE LA PLATA
            </text>
            <text x="530" y="458" textAnchor="middle" className="uy-map-water-label">
              OCÉANO ATLÁNTICO
            </text>

            {/* Corredor animado Montevideo ↔ Punta del Este */}
            {corridorPath && (
              <g className="uy-map-corridor">
                <path d={corridorPath} fill="none" stroke="rgba(234, 88, 12, 0.25)" strokeWidth="4" />
                <path
                  d={corridorPath}
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="uy-map-corridor-dash"
                />
              </g>
            )}

            {/* Pines interactivos */}
            {locations.map((loc) => {
              const isSelected = loc.id === selected.id
              const labelX = loc.point.x + loc.labelOffset.dx
              const labelY = loc.point.y + loc.labelOffset.dy

              return (
                <g
                  key={loc.id}
                  className={`uy-map-pin ${isSelected ? 'is-active' : ''}`}
                  transform={`translate(${loc.point.x}, ${loc.point.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Ver obras en ${loc.name}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(loc.id)}
                  onMouseEnter={() => setSelectedId(loc.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedId(loc.id)
                    }
                  }}
                >
                  {/* Área táctil generosa */}
                  <circle r="28" fill="transparent" />

                  {/* Anillos radar */}
                  <circle r="14" className="uy-pin-pulse uy-pin-pulse--1" />
                  {isSelected && <circle r="22" className="uy-pin-pulse uy-pin-pulse--2" />}

                  {/* Halo + núcleo del pin */}
                  <circle
                    r={isSelected ? 10 : 7.5}
                    fill={isSelected ? 'rgba(234, 88, 12, 0.35)' : 'rgba(234, 88, 12, 0.2)'}
                  />
                  <circle
                    r={isSelected ? 6 : 4.8}
                    fill={isSelected ? '#fb923c' : '#ea580c'}
                    stroke="#ffffff"
                    strokeWidth={isSelected ? 2.2 : 1.5}
                    filter="url(#uy-pin-glow)"
                  />

                  {/* Línea guía + etiqueta flotante */}
                  <line
                    x1="0"
                    y1="0"
                    x2={labelX - loc.point.x}
                    y2={labelY - loc.point.y + 5}
                    stroke={isSelected ? 'rgba(251, 146, 60, 0.85)' : 'rgba(255, 255, 255, 0.28)'}
                    strokeWidth="1"
                  />
                  <text
                    x={labelX - loc.point.x}
                    y={labelY - loc.point.y}
                    textAnchor={loc.labelOffset.anchor}
                    className={`uy-pin-label ${isSelected ? 'is-active' : ''}`}
                  >
                    {loc.name}
                  </text>
                </g>
              )
            })}
          </svg>

          <div className="uy-map-hud-bottom">
            <span className="uy-legend-item">
              <i className="uy-legend-dot is-active" /> Plazas activas: Montevideo &amp; Punta del Este
            </span>
            <span className="uy-legend-item uy-legend-muted">
              Corredor Costa · 135 km · Nuevas plazas en expansión
            </span>
          </div>
        </div>

        {/* PANEL DERECHO: DETALLE DE LA PLAZA SELECCIONADA */}
        <article className="uy-map-detail" key={selected.id}>
          <div className="uy-detail-top">
            <span className="uy-detail-status">
              <span className="uy-pill-dot" aria-hidden="true" />
              {selected.status}
            </span>
            <span className="uy-detail-region">{selected.region}</span>
          </div>

          <h3>{selected.name}</h3>
          <p className="uy-detail-summary">{selected.summary}</p>

          <div className="uy-detail-block">
            <span className="uy-detail-label">Zonas y barrios de cobertura</span>
            <div className="uy-neighborhood-list">
              {selected.neighborhoods.map((barrio) => (
                <span key={barrio} className="uy-neighborhood-chip">
                  {barrio}
                </span>
              ))}
            </div>
          </div>

          <div className="uy-detail-block">
            <span className="uy-detail-label">Qué ejecutamos en {selected.name}</span>
            <div className="uy-highlights-list">
              {selected.highlights.map((item) => (
                <div key={item.title} className="uy-highlight-item">
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="uy-detail-actions">
            <button
              type="button"
              className="uy-detail-cta"
              onClick={() => handleQuoteInLocation(selected)}
            >
              Cotizar obra en {selected.name} <span>↗</span>
            </button>
          </div>
        </article>
      </div>
    </section>
  )
}
