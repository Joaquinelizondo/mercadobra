/**
 * Configuración centralizada de SEO (Google) y GEO/LLMO (motores de IA)
 * para Óxida Studio by Mercadobra (https://mercadobra.com).
 *
 * Compartida entre el runtime React (SeoManager), la sección FAQ visible (HomeFaqSection)
 * y el pre-renderizador estático de build (scripts/prerender-seo.mjs).
 */

export const SITE_URL = 'https://mercadobra.com'
export const SITE_NAME = 'Óxida Studio by Mercadobra'
export const OG_IMAGE_URL = `${SITE_URL}/og-cover.jpg`
export const CONTACT_EMAIL = 'contacto@mercadobra.com'
export const CONTACT_PHONE = '+59898046990'
export const INSTAGRAM_URL = 'https://www.instagram.com/oxidastudio/'

export const HOME_FAQS = [
  {
    question: '¿Qué es Óxida Studio y en qué se diferencia de una constructora tradicional?',
    answer:
      'Óxida Studio (impulsado por Mercadobra / OxI) es una startup de construcción inteligente que combina ejecución de obra tradicional con inteligencia artificial y automatización de procesos. En lugar de gestionar presupuestos en planillas aisladas y descubrir sobrecostos al cierre, integramos cómputo asistido por IA, Gantt en cascada, control financiero EVM y un Portal de avance de obra para construir con mayor previsibilidad y menor costo real.',
  },
  {
    question: '¿Qué tipos de obras y desarrollos ejecutan?',
    answer:
      'Ejecutamos viviendas, ampliaciones y obra tradicional llave en mano, reformas integrales residenciales y corporativas, locales comerciales, y estructuras metálicas o sistemas mixtos en acero, hormigón, madera y vidrio.',
  },
  {
    question: '¿Cómo logran minimizar costos y evitar desvíos de presupuesto?',
    answer:
      'Atacamos las fugas más habituales de la construcción: hacemos despieces y cómputos previos optimizados para reducir desperdicios, encadenamos tareas en un Gantt dinámico con recálculo automático por lluvia para evitar tiempos muertos, controlamos el presupuesto vs. avance físico y gasto real con Curva S (EVM) y automatizamos el cálculo de jornales y cargas sociales por rubro.',
  },
  {
    question: '¿En qué lugares ya tuvieron y tienen obras?',
    answer:
      'Nuestra base operativa actual está en Uruguay, con obras ejecutadas y en curso en Montevideo y Punta del Este. Además, la plataforma OxI está diseñada con arquitectura multi-país para escalar en el Cono Sur.',
  },
  {
    question: '¿Cómo sigue el cliente el avance de su obra?',
    answer:
      'Cada cliente accede al Portal de avance de obra de Mercadobra / OxI desde el celular o la computadora. Allí consulta etapas, planos, memorias, presupuestos formales, aprueba partidas en un clic y sigue la bitácora técnica, ideal incluso para propietarios o inversores a distancia.',
  },
  {
    question: '¿Estudios de arquitectura, desarrolladores o constructoras pueden usar la plataforma OxI Pro?',
    answer:
      'Sí. Además de ejecutar nuestras propias obras, estudios de arquitectura, desarrolladores y constructoras pueden probar la demo interactiva de OxI Pro en mercadobra.com/partner y utilizar la suite para controlar cronogramas Gantt, Curva S (EVM), subcontratos y Copilot IA.',
  },
]

export const PUBLIC_ROUTES_SEO = {
  '/': {
    path: '/',
    title: 'Óxida Studio | Construcción Inteligente & IA en Uruguay · by Mercadobra',
    description:
      'Startup de desarrollos y construcción tradicional potenciada con IA e inteligencia constructiva. Automatizamos cómputos, Gantt y control de costos en Montevideo, Punta del Este y el Cono Sur.',
    keywords:
      'construcción tradicional con IA, constructora inteligente Uruguay, obras Montevideo, obras Punta del Este, reformas integrales llave en mano, inteligencia constructiva, control de obra EVM, Óxida Studio, Mercadobra',
    ogType: 'website',
    heading: 'Obra tradicional. Inteligencia artificial.',
    lead: 'Desarrollamos y ejecutamos obras tradicionales, reformas integrales y estructuras automatizando cómputos, cronogramas Gantt, cálculo de jornales y control financiero EVM para minimizar costos y desvíos en Montevideo, Punta del Este y el Cono Sur.',
    highlights: [
      'Presupuestación y despiece asistido por IA con rubros claros',
      'Gantt dinámico en cascada con recálculo automático por lluvia y feriados',
      'Control financiero Curva S y Valor Ganado (EVM) al día de corte',
      'Cálculo automatizado de jornales, mano de obra y cargas sociales',
      'Portal de avance de obra con expediente digital y aprobación en 1 clic',
      'Presencia activa con obras ejecutadas y en curso en Montevideo y Punta del Este (Uruguay)',
    ],
  },
  '/oxida': {
    path: '/oxida',
    title: 'Proyectos, Obras Tradicionales y Capacidades | Óxida Studio',
    description:
      'Conocé nuestras capacidades en desarrollos tradicionales, reformas integrales llave en mano, estructuras mixtas, inteligencia constructiva con IA y control de obra.',
    keywords:
      'proyectos de construcción Uruguay, reformas integrales Montevideo, viviendas tradicionales Punta del Este, estructuras metálicas y mixtas, dirección técnica de obra',
    ogType: 'website',
    heading: 'Obra tradicional, potenciada con IA.',
    lead: 'Cuatro pilares integrados: Desarrollos & Obra Tradicional, Inteligencia Constructiva & IA (OxI), Estructuras & Sistemas Mixtos, y Portal de Avance de Obra & Posventa.',
    highlights: [
      'Construcción de viviendas, ampliaciones y obra tradicional llave en mano',
      'Reformas integrales residenciales y adecuaciones comerciales',
      'Estructuras metálicas, escaleras, galerías y sistemas mixtos de precisión',
      'Proceso automatizado en 4 etapas: Relevamiento IA, Costeo óptimo, Planificación OxI y Ejecución controlada',
    ],
  },
  '/partner': {
    path: '/partner',
    title: 'Tecnología OxI Pro | Software de Control de Obra, Gantt, EVM e IA',
    description:
      'Plataforma ConstructionTech para constructoras, arquitectos y desarrolladores: Gantt en cascada, Curva S (EVM), control climático, cálculo de jornales y Copilot IA de obra.',
    keywords:
      'software gestión de obra Uruguay, diagrama Gantt construcción, Curva S EVM obra, control de costos construcción, ConstructionTech Cono Sur, OxI Pro',
    ogType: 'website',
    heading: 'OxI Pro · Tecnología ConstructionTech para Control de Obra',
    lead: 'Probá la demo interactiva de nuestra plataforma operativa: cronograma Gantt con dependencias en cascada, Curva S y Valor Ganado (EVM), control climático por lluvias, subcontratos y Copilot IA.',
    highlights: [
      'Diagrama de Gantt dinámico con vínculos en cascada y corrimiento automático por clima',
      'Control físico-financiero Curva S y Earned Value Management (CPI, SPI, EAC)',
      'Imputación de costos reales al día de corte y control de subcontratos',
      'Copilot IA conversacional para consultar desvíos y actualizar el plan de obra',
    ],
  },
  '/quienes-somos': {
    path: '/quienes-somos',
    title: 'Nosotros | Óxida Studio by Mercadobra · Startup ConTech',
    description:
      'Conocé la tesis de Óxida Studio by Mercadobra: unir dirección técnica y construcción tradicional con inteligencia artificial y software propio para eliminar sobrecostos de obra.',
    keywords:
      'startup construcción Uruguay, ConTech Cono Sur, Óxida Studio, Mercadobra, construcción con inteligencia artificial',
    ogType: 'website',
    heading: 'Construcción tradicional potenciada con IA e inteligencia constructiva.',
    lead: 'Óxida Studio es una startup de desarrollos tradicionales respaldada por la infraestructura tecnológica de Mercadobra / OxI, enfocada en ejecutar obras más ágiles, trazables y eficientes en costos.',
    highlights: [
      'Dirección técnica y ejecución física integrada con software propio OxI',
      'Base operativa consolidada en Uruguay (Montevideo y Punta del Este) con visión Cono Sur',
      'Transparencia total en presupuestos, plazos y avance de obra para clientes e inversores',
    ],
  },
  '/contacto': {
    path: '/contacto',
    title: 'Cotizar Obra o Desarrollo | Óxida Studio · Montevideo y Punta del Este',
    description:
      'Solicitá una evaluación técnica y cotización para tu obra tradicional, reforma integral, estructura mixta o implementación de OxI Pro en Montevideo, Punta del Este y Uruguay.',
    keywords:
      'cotizar obra Uruguay, presupuesto reforma Montevideo, presupuesto construcción Punta del Este, contacto Óxida Studio, Mercadobra',
    ogType: 'website',
    heading: 'Contanos tu obra o desarrollo.',
    lead: 'Escribinos para cotizar obras tradicionales, reformas integrales, estructuras mixtas o implementar nuestra tecnología OxI de automatización y control de costos.',
    highlights: [
      'Atención directa para obras en Montevideo, Punta del Este y todo Uruguay',
      'Email: contacto@mercadobra.com · WhatsApp: +598 98 046 990',
      'Evaluación técnica inicial sin compromiso',
    ],
  },
}

const PRIVATE_ROUTE_PREFIXES = [
  '/admin',
  '/cliente',
  '/proveedor',
  '/cotizacion',
  '/expediente',
  '/seguimiento',
  '/favoritos',
]

export function normalizeSeoPath(pathname = '/') {
  const clean = String(pathname || '/').split(/[?#]/)[0] || '/'
  if (clean === '/mercadobra') return '/'
  if (clean.length > 1 && clean.endsWith('/')) return clean.slice(0, -1)
  return clean
}

export function isPrivateSeoRoute(pathname = '/') {
  const normalized = normalizeSeoPath(pathname)
  return PRIVATE_ROUTE_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`)
  )
}

export function getRouteSeo(pathname = '/') {
  const normalized = normalizeSeoPath(pathname)
  if (isPrivateSeoRoute(normalized)) {
    return {
      path: normalized,
      title: 'Portal de Obra | Óxida Studio · Mercadobra',
      description: 'Acceso privado al portal de avance de obra, cotizaciones y gestión de Óxida Studio by Mercadobra.',
      keywords: '',
      canonical: `${SITE_URL}${normalized}`,
      robots: 'noindex, nofollow',
      ogType: 'website',
      isPrivate: true,
    }
  }

  const matched = PUBLIC_ROUTES_SEO[normalized] || PUBLIC_ROUTES_SEO['/']
  return {
    ...matched,
    canonical: `${SITE_URL}${matched.path === '/' ? '/' : matched.path}`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    isPrivate: false,
  }
}

export function buildOrganizationSchema() {
  return {
    '@type': ['Organization', 'HomeAndConstructionBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: 'Óxida Studio',
    alternateName: ['Óxida Studio by Mercadobra', 'Mercadobra', 'OxI'],
    url: SITE_URL,
    logo: `${SITE_URL}/pwa-512x512.png`,
    image: OG_IMAGE_URL,
    description:
      'Startup ConTech de desarrollos y construcción tradicional potenciada con IA e inteligencia constructiva. Automatizamos procesos y minimizamos costos de obra en Uruguay y el Cono Sur.',
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    sameAs: [INSTAGRAM_URL],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Montevideo',
      addressCountry: 'UY',
    },
    areaServed: [
      { '@type': 'City', name: 'Montevideo' },
      { '@type': 'City', name: 'Punta del Este' },
      { '@type': 'Country', name: 'Uruguay' },
      { '@type': 'Place', name: 'Cono Sur' },
    ],
    knowsAbout: [
      'Construcción tradicional',
      'Inteligencia constructiva',
      'Inteligencia artificial aplicada a la construcción',
      'Automatización de procesos de obra',
      'Control de costos EVM y Curva S',
      'Reformas integrales llave en mano',
      'Estructuras metálicas y mixtas',
    ],
  }
}

export function buildSoftwareSchema() {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#oxi-pro`,
    name: 'OxI Pro by Mercadobra',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android (PWA)',
    url: `${SITE_URL}/partner`,
    description:
      'Plataforma ConstructionTech para gestión de obra: cronograma Gantt en cascada con control climático, Curva S y Valor Ganado (EVM), cálculo automatizado de jornales, portal de avance de obra y Copilot IA.',
    provider: { '@id': `${SITE_URL}/#organization` },
  }
}

export function buildFaqSchema() {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildRouteJsonLd(pathname = '/') {
  const seo = getRouteSeo(pathname)
  if (seo.isPrivate) return null

  const graph = [
    buildOrganizationSchema(),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'es-UY',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${seo.canonical}#webpage`,
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      inLanguage: 'es-UY',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
  ]

  if (seo.path === '/') {
    graph.push(buildSoftwareSchema(), buildFaqSchema())
  } else if (seo.path === '/partner') {
    graph.push(buildSoftwareSchema())
  } else if (seo.path === '/oxida') {
    graph.push({
      '@type': 'Service',
      name: 'Desarrollos Tradicionales e Inteligencia Constructiva',
      serviceType: 'Construcción tradicional, reformas integrales y estructuras mixtas con IA',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: ['Montevideo', 'Punta del Este', 'Uruguay'],
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
