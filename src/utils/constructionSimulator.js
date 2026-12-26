/**
 * Motor paramétrico orientativo para el Simulador de Inteligencia Constructiva (Home).
 * Calcula referencias de plazo, desglose por rubros, ahorro estimado por control EVM/IA
 * y secuencia preliminar de etapas para la demo interactiva pública.
 */

export const SIMULATOR_PROJECT_TYPES = {
  vivienda: {
    id: 'vivienda',
    label: 'Vivienda / Obra tradicional',
    shortLabel: 'Vivienda tradicional',
    contactSubject: 'Desarrollo / Obra nueva',
    baseUsdPerM2: 1150,
    baseWeeksAt100M2: 24,
    phases: [
      { name: 'Replanteo, Fundaciones y Estructura', share: 0.28, durationShare: 0.26 },
      { name: 'Albañilería, Muros y Cerramientos', share: 0.24, durationShare: 0.24 },
      { name: 'Instalaciones Sanitaria y Eléctrica', share: 0.17, durationShare: 0.18 },
      { name: 'Revoques, Pisos y Terminaciones', share: 0.21, durationShare: 0.22 },
      { name: 'Control Final, Limpieza y Entrega', share: 0.10, durationShare: 0.10 },
    ],
  },
  reforma: {
    id: 'reforma',
    label: 'Reforma integral llave en mano',
    shortLabel: 'Reforma integral',
    contactSubject: 'Reforma integral',
    baseUsdPerM2: 720,
    baseWeeksAt100M2: 12,
    phases: [
      { name: 'Demoliciones, Retiros y Replanteo', share: 0.14, durationShare: 0.16 },
      { name: 'Albañilería, Tabiquería y Niveles', share: 0.24, durationShare: 0.24 },
      { name: 'Actualización Eléctrica y Sanitaria', share: 0.22, durationShare: 0.22 },
      { name: 'Revestimientos, Carpintería y Pintura', share: 0.30, durationShare: 0.28 },
      { name: 'Ajustes Técnicos y Entrega Llave en Mano', share: 0.10, durationShare: 0.10 },
    ],
  },
  comercial: {
    id: 'comercial',
    label: 'Local / Obra comercial',
    shortLabel: 'Obra comercial',
    contactSubject: 'Desarrollo / Obra nueva',
    baseUsdPerM2: 880,
    baseWeeksAt100M2: 14,
    phases: [
      { name: 'Obra Civil y Adecuación de Planta', share: 0.22, durationShare: 0.22 },
      { name: 'Frente, Fachada y Cerramientos', share: 0.24, durationShare: 0.22 },
      { name: 'Eléctrica Trifásica, Datos y Climatización', share: 0.24, durationShare: 0.24 },
      { name: 'Terminaciones, Iluminación y Mobiliario', share: 0.22, durationShare: 0.22 },
      { name: 'Puesta en Marcha y Entrega en Fecha', share: 0.08, durationShare: 0.10 },
    ],
  },
  estructura: {
    id: 'estructura',
    label: 'Estructura metálica / Ampliación mixta',
    shortLabel: 'Estructura mixta',
    contactSubject: 'Estructura o sistema mixto',
    baseUsdPerM2: 640,
    baseWeeksAt100M2: 9,
    phases: [
      { name: 'Ingeniería, Relevamiento y Despiece IA', share: 0.12, durationShare: 0.15 },
      { name: 'Fundaciones, Dados y Anclajes', share: 0.18, durationShare: 0.20 },
      { name: 'Fabricación Industrial en Taller Homologado', share: 0.34, durationShare: 0.30 },
      { name: 'Montaje en Obra, Cubiertas y Cerramientos', share: 0.26, durationShare: 0.25 },
      { name: 'Sellados, Tratamiento Superficial y Entrega', share: 0.10, durationShare: 0.10 },
    ],
  },
}

export const SIMULATOR_FINISH_LEVELS = {
  estandar: {
    id: 'estandar',
    label: 'Estándar optimizado',
    multiplier: 0.9,
    desc: 'Materiales durables y máxima eficiencia de presupuesto.',
  },
  llave_en_mano: {
    id: 'llave_en_mano',
    label: 'Llave en mano',
    multiplier: 1.0,
    desc: 'Equilibrio entre diseño arquitectónico, confort y costo.',
  },
  premium: {
    id: 'premium',
    label: 'Premium arquitectónico',
    multiplier: 1.22,
    desc: 'Terminaciones de alta gama y detalles a medida.',
  },
}

export function clampAreaM2(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) return 100
  return Math.min(500, Math.max(20, Math.round(num)))
}

export function simulateConstructionProject({
  projectType = 'vivienda',
  areaM2 = 110,
  finishLevel = 'llave_en_mano',
  hasPlans = false,
  includeBps = true,
} = {}) {
  const typeConfig = SIMULATOR_PROJECT_TYPES[projectType] || SIMULATOR_PROJECT_TYPES.vivienda
  const finishConfig = SIMULATOR_FINISH_LEVELS[finishLevel] || SIMULATOR_FINISH_LEVELS.llave_en_mano
  const normalizedArea = clampAreaM2(areaM2)

  // Economías de escala suaves para obras más grandes
  const scaleFactor = normalizedArea >= 250 ? 0.94 : normalizedArea >= 140 ? 0.97 : 1.0
  const usdPerM2 = Math.round(typeConfig.baseUsdPerM2 * finishConfig.multiplier * scaleFactor)
  const oxidaCostEstimate = Math.round((usdPerM2 * normalizedArea) / 100) * 100

  // Rango de ahorro / sobrecosto evitado realista (9% a 14% frente a obra tradicional sin control)
  const savingsMinRate = hasPlans ? 0.1 : 0.09
  const savingsMaxRate = hasPlans ? 0.15 : 0.14
  const estimatedSavingsMin = Math.round((oxidaCostEstimate * savingsMinRate) / 100) * 100
  const estimatedSavingsMax = Math.round((oxidaCostEstimate * savingsMaxRate) / 100) * 100
  const traditionalCostEstimate = oxidaCostEstimate + Math.round((estimatedSavingsMin + estimatedSavingsMax) / 2)

  // Plazo estimado en semanas (escala sub-lineal con el área)
  const areaTimeRatio = Math.pow(normalizedArea / 100, 0.58)
  const finishTimeFactor = finishConfig.id === 'premium' ? 1.12 : finishConfig.id === 'estandar' ? 0.94 : 1.0
  const plansDiscount = hasPlans ? 0.92 : 1.0
  const estimatedWeeks = Math.max(
    4,
    Math.round(typeConfig.baseWeeksAt100M2 * areaTimeRatio * finishTimeFactor * plansDiscount)
  )
  const weeksSaved = Math.max(2, Math.round(estimatedWeeks * 0.22))

  // Distribución de fases (costos + secuencia Gantt en cascada)
  let cursorWeek = 1
  const phases = typeConfig.phases.map((phase, idx) => {
    const isLast = idx === typeConfig.phases.length - 1
    const rawWeeks = Math.max(1, Math.round(estimatedWeeks * phase.durationShare))
    const phaseWeeks = isLast ? Math.max(1, estimatedWeeks - cursorWeek + 1) : rawWeeks
    const startWeek = cursorWeek
    const endWeek = Math.min(estimatedWeeks, startWeek + phaseWeeks - 1)
    cursorWeek = Math.min(estimatedWeeks, endWeek + 1)

    return {
      index: idx + 1,
      name: phase.name,
      sharePercent: Math.round(phase.share * 100),
      estimatedUsd: Math.round((oxidaCostEstimate * phase.share) / 50) * 50,
      weeks: Math.max(1, endWeek - startWeek + 1),
      startWeek,
      endWeek,
    }
  })

  const automations = [
    hasPlans
      ? 'Lectura de planos y cómputo métrico acelerado con IA'
      : 'Relevamiento técnico asistido por IA y despiece inicial',
    'Cronograma Gantt en cascada con recálculo automático por lluvia',
    'Control financiero Curva S y Valor Ganado (EVM) al día de corte',
    includeBps
      ? 'Cálculo automatizado de jornales, cuadrillas y cargas sociales'
      : 'Control de subcontratos, adicionales y fondo de reparo',
    'Portal de Obra en vivo con expediente digital y aprobaciones en 1 clic',
  ]

  return {
    projectType: typeConfig.id,
    projectTypeLabel: typeConfig.label,
    contactSubject: typeConfig.contactSubject,
    finishLevel: finishConfig.id,
    finishLevelLabel: finishConfig.label,
    areaM2: normalizedArea,
    hasPlans: Boolean(hasPlans),
    includeBps: Boolean(includeBps),
    usdPerM2,
    oxidaCostEstimate,
    traditionalCostEstimate,
    estimatedSavingsMin,
    estimatedSavingsMax,
    savingsMinPercent: Math.round(savingsMinRate * 100),
    savingsMaxPercent: Math.round(savingsMaxRate * 100),
    estimatedWeeks,
    weeksSaved,
    phases,
    automations,
  }
}

export function buildSimulatorContactSummary(result) {
  const fmt = (n) => `US$ ${Number(n || 0).toLocaleString('es-UY')}`
  return [
    `Simulación desde Inteligencia Constructiva Óxida:`,
    `• Tipo de obra: ${result.projectTypeLabel}`,
    `• Superficie aproximada: ${result.areaM2} m²`,
    `• Nivel de terminación: ${result.finishLevelLabel}`,
    `• Planos / anteproyecto: ${result.hasPlans ? 'Sí, ya cuento con planos' : 'A definir / en estudio'}`,
    `• Jornales y cargas sociales: ${result.includeBps ? 'Incluidos en el análisis' : 'A evaluar'}`,
    `• Referencia orientativa simulada: ${fmt(result.oxidaCostEstimate)} (${result.estimatedWeeks} semanas aprox.)`,
    '',
    'Quisiera recibir una evaluación técnica y presupuesto ajustado para esta obra.',
  ].join('\n')
}
