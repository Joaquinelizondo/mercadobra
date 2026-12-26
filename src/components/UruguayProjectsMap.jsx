import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  MAP_VIEWBOX,
  CONO_SUR_OVERVIEW,
  buildUruguaySvgPath,
  buildConoSurNeighborPaths,
  getUruguayCamera,
  getProjectedLocations,
  getProjectedReferenceCities,
  projectLatLonToSvg,
} from '../utils/projectLocations'
import './UruguayProjectsMap.css'

export default function UruguayProjectsMap() {
  const navigate = useNavigate()
  const uruguayPath = useMemo(() => buildUruguaySvgPath(), [])
  const neighbors = useMemo(() => buildConoSurNeighborPaths(), [])
  const uruguayCamera = useMemo(() => getUruguayCamera(), [])
  const locations = useMemo(() => getProjectedLocations(), [])
  const referenceCities = useMemo(() => getProjectedReferenceCities(), [])
  const uruguayCenter = useMemo(() => projectLatLonToSvg(-32.8, -55.8), [])

  // Inicia en vista Cono Sur; al hacer clic en Uruguay o en una ciudad hace zoom a Uruguay
  const [viewMode, setViewMode] = useState('conosur')
  const [selectedId, setSelectedId] = useState('montevideo')

  const isUruguayZoom = viewMode === 'uruguay'
  const selected = locations.find((loc) => loc.id === selectedId) || locations[0]
  const mvd = locations.find((loc) => loc.id === 'montevideo')
  const pde = locations.find((loc) => loc.id === 'punta-del-este')

  // Transformación GPU suave de cámara: Cono Sur (1x) ↔ Uruguay (~5.5x)
  const mapTransform = useMemo(() => {
    if (!isUruguayZoom) return 'translate(0px, 0px) scale(1)'
    const tx = MAP_VIEWBOX.width / 2 - uruguayCamera.cx * uruguayCamera.scale
    const ty = MAP_VIEWBOX.height / 2 - uruguayCamera.cy * uruguayCamera.scale
    return `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${uruguayCamera.scale})`
  }, [isUruguayZoom, uruguayCamera])

  // Curva costera Montevideo ↔ Punta del Este en coordenadas de pantalla (vista Uruguay)
  const corridorPath = useMemo(() => {
    if (!mvd || !pde) return ''
    const midX = (mvd.uruguayPoint.x + pde.uruguayPoint.x) / 2
    const midY = Math.min(mvd.uruguayPoint.y, pde.uruguayPoint.y) - 18
    return `M ${mvd.uruguayPoint.x} ${mvd.uruguayPoint.y} Q ${midX} ${midY} ${pde.uruguayPoint.x} ${pde.uruguayPoint.y}`
  }, [mvd, pde])

  function focusCity(cityId) {
    setSelectedId(cityId)
    setViewMode('uruguay')
  }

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
          <span className="uy-map-kicker">Presencia Regional · Cono Sur &amp; Uruguay</span>
          <h2 id="uy-map-title">Dónde ya construimos y estamos en obra.</h2>
          <p className="uy-map-subtitle">
            Operamos desde <strong>Uruguay</strong> con obras ejecutadas y en curso en <strong>Montevideo</strong> y <strong>Punta del Este</strong>, sobre una plataforma de ingeniería preparada para escalar en el <strong>Cono Sur</strong>.
          </p>
        </div>

        <div className="uy-map-pills" role="tablist" aria-label="Cambiar vista del mapa">
          <button
            type="button"
            role="tab"
            aria-selected={!isUruguayZoom}
            className={`uy-map-city-pill ${!isUruguayZoom ? 'is-active' : ''}`}
            onClick={() => setViewMode('conosur')}
          >
            🌎 Cono Sur
          </button>
          {locations.map((loc) => (
            <button
              key={loc.id}
              type="button"
              role="tab"
              aria-selected={isUruguayZoom && selected.id === loc.id}
              className={`uy-map-city-pill ${isUruguayZoom && selected.id === loc.id ? 'is-active' : ''}`}
              onClick={() => focusCity(loc.id)}
            >
              <span className="uy-pill-dot" aria-hidden="true" />
              {loc.name}
            </button>
          ))}
        </div>
      </div>

      <div className="uy-map-layout">
        {/* LIENZO SVG INTERACTIVO: CONO SUR ↔ URUGUAY */}
        <div className="uy-map-canvas-wrap">
          <div className="uy-map-hud-top">
            {isUruguayZoom ? (
              <button
                type="button"
                className="uy-hud-back-btn"
                onClick={() => setViewMode('conosur')}
              >
                ← Vista Cono Sur
              </button>
            ) : (
              <span className="uy-hud-tag">CONO SUR · BASE ACTIVA EN URUGUAY</span>
            )}
            <span className="uy-hud-coords">
              {isUruguayZoom ? selected.coordsLabel : 'LATAM SUR · 32.5° S'}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
            className="uy-map-svg"
            role="img"
            aria-label={
              isUruguayZoom
                ? 'Mapa de Uruguay mostrando obras ejecutadas y en curso en Montevideo y Punta del Este'
                : 'Mapa del Cono Sur destacando Uruguay como base operativa de Óxida Studio'
            }
          >
            <defs>
              <pattern id="uy-dot-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1" fill="rgba(255,255,255,0.08)" />
              </pattern>

              <linearGradient id="uy-land-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#26201c" />
                <stop offset="55%" stopColor="#352016" />
                <stop offset="100%" stopColor="#5c2810" />
              </linearGradient>

              <linearGradient id="uy-land-zoom-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1f2330" />
                <stop offset="55%" stopColor="#181b25" />
                <stop offset="100%" stopColor="#2a1d16" />
              </linearGradient>

              <radialGradient id="uy-focus-glow" cx="56%" cy="54%" r="42%">
                <stop offset="0%" stopColor="rgba(234, 88, 12, 0.28)" />
                <stop offset="60%" stopColor="rgba(234, 88, 12, 0.06)" />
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

            {/* Fondo arquitectónico */}
            <rect width={MAP_VIEWBOX.width} height={MAP_VIEWBOX.height} fill="url(#uy-dot-grid)" />
            <rect width={MAP_VIEWBOX.width} height={MAP_VIEWBOX.height} fill="url(#uy-focus-glow)" />

            <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
              <line x1="0" y1="130" x2="640" y2="130" />
              <line x1="0" y1="260" x2="640" y2="260" />
              <line x1="0" y1="390" x2="640" y2="390" />
              <line x1="160" y1="0" x2="160" y2="520" />
              <line x1="320" y1="0" x2="320" y2="520" />
              <line x1="480" y1="0" x2="480" y2="520" />
            </g>

            {/* CAPA DE CÁMARA VECTORIAL CON ZOOM SUAVE */}
            <g className="uy-camera-layer" style={{ transform: mapTransform }}>
              {/* Países vecinos del Cono Sur */}
              {neighbors.map((country) => (
                <path
                  key={country.id}
                  d={country.path}
                  fill="#151822"
                  stroke="rgba(148, 163, 184, 0.24)"
                  strokeWidth={isUruguayZoom ? 0.25 : 0.9}
                  strokeLinejoin="round"
                />
              ))}

              {/* Uruguay destacado — clicable para hacer zoom */}
              <path
                d={uruguayPath}
                fill={isUruguayZoom ? 'url(#uy-land-zoom-grad)' : 'url(#uy-land-grad)'}
                stroke={isUruguayZoom ? 'rgba(249, 115, 22, 0.55)' : '#f97316'}
                strokeWidth={isUruguayZoom ? 0.42 : 1.5}
                strokeLinejoin="round"
                className={!isUruguayZoom ? 'uy-country-clickable' : ''}
                onClick={() => {
                  if (!isUruguayZoom) setViewMode('uruguay')
                }}
              />
            </g>

            {/* OVERLAY PANTALLA: VISTA CONO SUR */}
            <g className={`uy-overlay-layer ${!isUruguayZoom ? 'is-visible' : ''}`}>
              {neighbors.map((country) => (
                <text
                  key={`lbl-${country.id}`}
                  x={country.labelPoint.x}
                  y={country.labelPoint.y}
                  textAnchor="middle"
                  className="uy-neighbor-label"
                >
                  {country.name}
                </text>
              ))}

              <text x="112" y="340" textAnchor="middle" className="uy-map-water-label">
                OCÉANO PACÍFICO
              </text>
              <text x="530" y="340" textAnchor="middle" className="uy-map-water-label">
                OCÉANO ATLÁNTICO
              </text>

              {/* Beacon interactivo sobre Uruguay */}
              <g
                className="uy-map-pin is-active"
                transform={`translate(${uruguayCenter.x}, ${uruguayCenter.y})`}
                role="button"
                tabIndex={!isUruguayZoom ? 0 : -1}
                aria-label="Hacer zoom a Uruguay para ver obras en Montevideo y Punta del Este"
                onClick={() => setViewMode('uruguay')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setViewMode('uruguay')
                  }
                }}
              >
                <circle r="34" fill="transparent" />
                <circle r="18" className="uy-pin-pulse uy-pin-pulse--1" />
                <circle r="28" className="uy-pin-pulse uy-pin-pulse--2" />
                <circle
                  r="6"
                  fill="#fb923c"
                  stroke="#ffffff"
                  strokeWidth="2"
                  filter="url(#uy-pin-glow)"
                />
                <line x1="8" y1="-4" x2="34" y2="-18" stroke="#fb923c" strokeWidth="1.2" />
                <text x="40" y="-22" textAnchor="start" className="uy-pin-label is-active">
                  URUGUAY
                </text>
                <text x="40" y="-7" textAnchor="start" className="uy-pin-sublabel">
                  Ver plazas con obras ↗
                </text>
              </g>
            </g>

            {/* OVERLAY PANTALLA: VISTA ZOOM URUGUAY (MONTEVIDEO & PUNTA DEL ESTE + CIUDADES DE REFERENCIA) */}
            <g className={`uy-overlay-layer ${isUruguayZoom ? 'is-visible' : ''}`}>
              <text x="320" y="218" textAnchor="middle" className="uy-map-watermark">
                URUGUAY
              </text>
              <text x="235" y="486" textAnchor="middle" className="uy-map-water-label">
                RÍO DE LA PLATA
              </text>
              <text x="530" y="458" textAnchor="middle" className="uy-map-water-label">
                OCÉANO ATLÁNTICO
              </text>

              {/* Ciudades de referencia de Uruguay */}
              {referenceCities.map((city) => (
                <g
                  key={city.id}
                  className="uy-ref-city"
                  transform={`translate(${city.uruguayPoint.x}, ${city.uruguayPoint.y})`}
                >
                  <circle r="2.6" className="uy-ref-city-dot" />
                  <text
                    x={city.dx}
                    y={city.dy}
                    textAnchor={city.anchor}
                    className="uy-ref-city-label"
                  >
                    {city.name}
                  </text>
                </g>
              ))}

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

              {/* Pines de Montevideo y Punta del Este */}
              {locations.map((loc) => {
                const isSelected = loc.id === selected.id
                const pt = loc.uruguayPoint
                return (
                  <g
                    key={loc.id}
                    className={`uy-map-pin ${isSelected ? 'is-active' : ''}`}
                    transform={`translate(${pt.x}, ${pt.y})`}
                    role="button"
                    tabIndex={isUruguayZoom ? 0 : -1}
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
                    <circle r="28" fill="transparent" />
                    <circle r="14" className="uy-pin-pulse uy-pin-pulse--1" />
                    {isSelected && <circle r="22" className="uy-pin-pulse uy-pin-pulse--2" />}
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
                    <line
                      x1="0"
                      y1="0"
                      x2={loc.labelOffset.dx}
                      y2={loc.labelOffset.dy + 5}
                      stroke={isSelected ? 'rgba(251, 146, 60, 0.85)' : 'rgba(255, 255, 255, 0.28)'}
                      strokeWidth="1"
                    />
                    <text
                      x={loc.labelOffset.dx}
                      y={loc.labelOffset.dy}
                      textAnchor={loc.labelOffset.anchor}
                      className={`uy-pin-label ${isSelected ? 'is-active' : ''}`}
                    >
                      {loc.name}
                    </text>
                  </g>
                )
              })}
            </g>
          </svg>

          <div className="uy-map-hud-bottom">
            {isUruguayZoom ? (
              <>
                <span className="uy-legend-item">
                  <i className="uy-legend-dot is-active" /> Donde tuvimos y tenemos obras: Montevideo &amp; Punta del Este
                </span>
                <span className="uy-legend-item uy-legend-muted">
                  <i className="uy-legend-dot uy-legend-dot--ref" /> Otras ciudades de Uruguay
                </span>
              </>
            ) : (
              <>
                <span className="uy-legend-item">
                  <i className="uy-legend-dot is-active" /> Hacé clic sobre Uruguay para ver dónde tuvimos y tenemos obras
                </span>
                <span className="uy-legend-item uy-legend-muted">Cono Sur · Plataforma multi-país</span>
              </>
            )}
          </div>
        </div>

        {/* PANEL DERECHO: VISTA CONO SUR O DETALLE DE MONTEVIDEO / PUNTA DEL ESTE */}
        {!isUruguayZoom ? (
          <article className="uy-map-detail" key="conosur">
            <div className="uy-detail-top">
              <span className="uy-detail-status">
                <span className="uy-pill-dot" aria-hidden="true" />
                {CONO_SUR_OVERVIEW.eyebrow}
              </span>
            </div>

            <h3>{CONO_SUR_OVERVIEW.title}</h3>
            <p className="uy-detail-summary">{CONO_SUR_OVERVIEW.summary}</p>

            <div className="uy-regional-metrics">
              {CONO_SUR_OVERVIEW.metrics.map((metric) => (
                <div key={metric.label} className="uy-regional-metric-item">
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                </div>
              ))}
            </div>

            <div className="uy-detail-block">
              <span className="uy-detail-label">Plazas con obras ejecutadas y activas</span>
              <div className="uy-quick-cities">
                {locations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    className="uy-quick-city-card"
                    onClick={() => focusCity(loc.id)}
                  >
                    <div>
                      <strong>{loc.name}</strong>
                      <small>{loc.status}</small>
                    </div>
                    <span aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="uy-detail-actions">
              <button
                type="button"
                className="uy-detail-cta"
                onClick={() => setViewMode('uruguay')}
              >
                Ver plazas en Uruguay <span>↗</span>
              </button>
            </div>
          </article>
        ) : (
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

            <div className="uy-regional-metrics">
              <div className="uy-regional-metric-item">
                <span>Alcance</span>
                <strong>{selected.operationMode}</strong>
              </div>
              <div className="uy-regional-metric-item">
                <span>Seguimiento</span>
                <strong>{selected.trackingMode}</strong>
              </div>
              <div className="uy-regional-metric-item">
                <span>Coordenadas</span>
                <strong>{selected.coordsLabel}</strong>
              </div>
            </div>

            <div className="uy-detail-block">
              <span className="uy-detail-label">Cambiar de plaza en Uruguay</span>
              <div className="uy-quick-cities">
                {locations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    className={`uy-quick-city-card ${loc.id === selected.id ? 'is-selected' : ''}`}
                    onClick={() => setSelectedId(loc.id)}
                  >
                    <div>
                      <strong>{loc.name}</strong>
                      <small>{loc.region}</small>
                    </div>
                    <span aria-hidden="true">{loc.id === selected.id ? '●' : '→'}</span>
                  </button>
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
              <Link to="/oxida#proyectos" className="uy-detail-secondary-link">
                Ver sección de proyectos aparte →
              </Link>
            </div>
          </article>
        )}
      </div>
    </section>
  )
}
