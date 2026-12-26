/**
 * Motor demostrativo para el Simulador de Inteligencia Constructiva (Home).
 * Genera ejemplos ilustrativos de planificación Gantt, incidencia porcentual por rubros
 * y automatizaciones activas según tipología y alcance, sin exigir superficie ni fijar precios.
 */

export const SIMULATOR_PROJECT_TYPES = {
  vivienda: {
    id: 'vivienda',
    label: 'Vivienda / Obra tradicional',
    shortLabel: 'Vivienda tradicional',
    contactSubject: 'Desarrollo / Obra nueva',
    exampleWeeks: 24,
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
    exampleWeeks: 12,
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
    exampleWeeks: 14,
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
    exampleWeeks: 9,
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
    desc: 'Materiales durables y máxima eficiencia de presupuesto.',
  },
  llave_en_mano: {
    id: 'llave_en_mano',
    label: 'Llave en mano',
    desc: 'Equilibrio entre diseño arquitectónico, confort y costo.',
  },
  premium: {
    id: 'premium',
    label: 'Premium arquitectónico',
    desc: 'Terminaciones de alta gama y detalles a medida.',
  },
}

export function simulateConstructionProject({
  projectType = 'vivienda',
  finishLevel = 'llave_en_mano',
  hasPlans = false,
  includeLaborControl = true,
} = {}) {
  const typeConfig = SIMULATOR_PROJECT_TYPES[projectType] || SIMULATOR_PROJECT_TYPES.vivienda
  const finishConfig = SIMULATOR_FINISH_LEVELS[finishLevel] || SIMULATOR_FINISH_LEVELS.llave_en_mano

  const savingsMinPercent = hasPlans ? 10 : 9
  const savingsMaxPercent = hasPlans ? 15 : 14

  const finishTimeFactor = finishConfig.id === 'premium' ? 1.12 : finishConfig.id === 'estandar' ? 0.94 : 1.0
  const plansDiscount = hasPlans ? 0.92 : 1.0
  const estimatedWeeks = Math.max(
    4,
    Math.round(typeConfig.exampleWeeks * finishTimeFactor * plansDiscount)
  )
  const weeksSaved = Math.max(2, Math.round(estimatedWeeks * 0.22))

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
    includeLaborControl
      ? 'Cálculo automatizado de jornales, cuadrillas y cargas sociales'
      : 'Control de subcontratos, adicionales y fondo de reparo',
    'Portal de avance de obra con expediente digital y aprobaciones en 1 clic',
  ]

  return {
    projectType: typeConfig.id,
    projectTypeLabel: typeConfig.label,
    contactSubject: typeConfig.contactSubject,
    finishLevel: finishConfig.id,
    finishLevelLabel: finishConfig.label,
    hasPlans: Boolean(hasPlans),
    includeLaborControl: Boolean(includeLaborControl),
    savingsMinPercent,
    savingsMaxPercent,
    estimatedWeeks,
    weeksSaved,
    phases,
    automations,
  }
}

export function buildSimulatorContactSummary(result) {
  return [
    'Consulta desde Demo de Inteligencia Constructiva Óxida:',
    `• Tipo de obra: ${result.projectTypeLabel}`,
    `• Nivel de terminación: ${result.finishLevelLabel}`,
    `• Planos / anteproyecto: ${result.hasPlans ? 'Sí, ya cuento con planos' : 'A definir / en estudio'}`,
    `• Jornales y cargas sociales: ${result.includeLaborControl ? 'Incluidos en el análisis' : 'A evaluar'}`,
    '',
    'Quisiera recibir una evaluación técnica y presupuesto formal ajustado a mi obra.',
  ].join('\n')
}
