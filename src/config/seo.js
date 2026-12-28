/**
 * Configuración centralizada de SEO (Google) y GEO/LLMO (motores de IA)
 * para Óxida Studio by Mercadobra (https://mercadobra.com).
 *
 * Compartida entre el runtime React (SeoManager), la sección FAQ visible (HomeFaqSection)
 * y el pre-renderizador estático de build (scripts/prerender-seo.mjs).
 */

import { REGIONAL_LANDINGS } from './regionalLandings.js'

export const SITE_URL = 'https://mercadobra.com'
export const SITE_NAME = 'Óxida Studio by Mercadobra'
export const OG_IMAGE_URL = `${SITE_URL}/og-cover.jpg`
export const CONTACT_EMAIL = 'contacto@mercadobra.com'
export const CONTACT_PHONE = '+59898046990'
export const WHATSAPP_URL = 'https://wa.me/59898046990'
export const INSTAGRAM_URL = 'https://www.instagram.com/oxidastudio/'

export const HOME_FAQS = [
  {
    question: '¿Qué es Óxida Studio y en qué se diferencia de una constructora tradicional?',
    answer:
      'Óxida Studio (impulsado por Mercadobra / OxI) se especializa en construcción en hierro, madera y vidrio, estructuras metálicas y obra tradicional, potenciados con inteligencia artificial y automatización de procesos. En lugar de gestionar presupuestos en planillas aisladas y descubrir sobrecostos al cierre, integramos cómputo asistido por IA, Gantt en cascada, control financiero EVM y un Portal de avance de obra para construir con mayor previsibilidad y menor costo real.',
  },
  {
    question: '¿Qué tipos de obras y desarrollos ejecutan?',
    answer:
      'Nuestro núcleo constructivo es la construcción en hierro, madera y vidrio, estructuras metálicas, sistemas mixtos y obra tradicional: viviendas, ampliaciones, galerías, escaleras, cerramientos, reformas integrales llave en mano y locales comerciales.',
  },
  {
    question: '¿Cómo logran minimizar costos y evitar desvíos de presupuesto?',
    answer:
      'Atacamos las fugas más habituales de la construcción: hacemos despieces y cómputos previos optimizados para reducir desperdicios, encadenamos tareas en un Gantt dinámico con recálculo automático por lluvia para evitar tiempos muertos, controlamos el presupuesto vs. avance físico y gasto real con Curva S (EVM) y automatizamos el cálculo de jornales y cargas sociales por rubro.',
  },
  {
    question: '¿En qué lugares ya tuvieron y tienen obras?',
    answer:
      'Operamos en todo Uruguay —con experiencia y obras ejecutadas y en curso en plazas como Montevideo y Punta del Este— y proyectamos nuestra operación y plataforma OxI hacia todo el Cono Sur.',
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
    title: 'Óxida Studio | Construcción en Hierro, Madera y Vidrio + IA · Uruguay',
    description:
      'Construcción tradicional, estructuras metálicas y desarrollos en hierro, madera y vidrio potenciados con IA e inteligencia constructiva para automatizar procesos y minimizar costos en Uruguay y el Cono Sur.',
    keywords:
      'construcción en hierro madera y vidrio, estructuras metálicas Uruguay, construcción hierro y madera, obra tradicional con IA, constructora inteligente Uruguay, reformas integrales llave en mano, inteligencia constructiva, Óxida Studio, Mercadobra',
    ogType: 'website',
    heading: 'Construcción en hierro, madera y vidrio. Potenciada con IA.',
    lead: 'Ejecutamos obras tradicionales, estructuras metálicas y desarrollos en hierro, madera y vidrio combinando oficio constructivo con IA, automatización de cómputos, Gantt y control financiero EVM para minimizar costos en Uruguay y el Cono Sur.',
    highlights: [
      'Construcción en hierro, madera y vidrio, estructuras metálicas y sistemas mixtos',
      'Obra tradicional, viviendas, ampliaciones, reformas integrales y locales comerciales',
      'Presupuestación y despiece asistido por IA con rubros claros',
      'Gantt dinámico en cascada con recálculo automático por lluvia y feriados',
      'Control financiero Curva S (EVM) y cálculo automatizado de jornales y cargas sociales',
      'Cobertura en todo Uruguay y proyección Cono Sur, con obras ejecutadas y en curso en plazas como Montevideo y Punta del Este',
    ],
  },
  '/oxida': {
    path: '/oxida',
    title: 'Construcción, Estructuras Metálicas, Hierro, Madera y Vidrio | Óxida Studio',
    description:
      'Obra tradicional, estructuras metálicas, sistemas mixtos en hierro, madera y vidrio y reformas integrales ejecutadas con inteligencia constructiva y control de costos.',
    keywords:
      'estructuras metálicas Uruguay, construcción hierro y madera, construcción en vidrio madera y hierro, obra tradicional, reformas integrales, dirección técnica de obra',
    ogType: 'website',
    heading: 'Construcción en hierro, madera, vidrio y estructuras metálicas.',
    lead: 'Cuatro pilares integrados: Desarrollos & Obra Tradicional, Estructuras Metálicas en Hierro, Madera y Vidrio, Inteligencia Constructiva & IA (OxI), y Portal de Avance de Obra & Posventa.',
    highlights: [
      'Estructuras metálicas, sistemas mixtos y desarrollos en hierro, madera y vidrio',
      'Construcción de viviendas, ampliaciones y obra tradicional llave en mano',
      'Reformas integrales residenciales y adecuaciones comerciales',
      'Proceso automatizado en 4 etapas: Relevamiento IA, Costeo óptimo, Planificación OxI y Ejecución controlada',
    ],
  },
  '/partner': {
    path: '/partner',
    title: 'Tecnología OxI Pro | Control de Obra, Gantt, EVM e IA para Construcción',
    description:
      'Plataforma ConstructionTech para obras tradicionales y estructuras metálicas: cronograma Gantt en cascada, Curva S (EVM), control climático, cálculo de jornales y Copilot IA.',
    keywords:
      'software gestión de obra Uruguay, diagrama Gantt construcción, Curva S EVM obra, control de costos construcción, estructuras metálicas gestión, ConstructionTech Cono Sur, OxI Pro',
    ogType: 'website',
    heading: 'OxI Pro · Control de Obra, Gantt, EVM e IA para Construcción',
    lead: 'Probá la demo interactiva de nuestra plataforma operativa para obras tradicionales y estructuras metálicas: Gantt en cascada, Curva S y Valor Ganado (EVM), control climático por lluvias, subcontratos y Copilot IA.',
    highlights: [
      'Diagrama de Gantt dinámico con vínculos en cascada y corrimiento automático por clima',
      'Control físico-financiero Curva S y Earned Value Management (CPI, SPI, EAC)',
      'Imputación de costos reales al día de corte y cálculo automatizado de jornales',
      'Copilot IA conversacional para consultar desvíos y actualizar el plan de obra',
    ],
  },
  '/quienes-somos': {
    path: '/quienes-somos',
    title: 'Nosotros | Óxida Studio by Mercadobra · Construcción + Inteligencia Constructiva',
    description:
      'Unimos oficio constructivo en obra tradicional, hierro, madera, vidrio y estructuras metálicas con IA y software propio para ejecutar obras más ágiles y sin sobrecostos.',
    keywords:
      'constructora hierro madera vidrio Uruguay, estructuras metálicas Cono Sur, Óxida Studio, Mercadobra, construcción con inteligencia artificial',
    ogType: 'website',
    heading: 'Oficio constructivo en hierro, madera y vidrio, potenciado con IA.',
    lead: 'En Óxida Studio by Mercadobra unimos ejecución en construcción tradicional, estructuras metálicas y sistemas en hierro, madera y vidrio con tecnología propia OxI para construir mejor y a menor costo.',
    highlights: [
      'Especialistas en construcción en hierro, madera, vidrio, estructuras metálicas y obra tradicional',
      'Cobertura en todo Uruguay y proyección regional en el Cono Sur',
      'Transparencia total en presupuestos, plazos y avance de obra para clientes e inversores',
    ],
  },
  '/contacto': {
    path: '/contacto',
    title: 'Cotizar Construcción o Estructura Metálica | Óxida Studio · Uruguay y Cono Sur',
    description:
      'Solicitá evaluación técnica y cotización para construcción en hierro, madera y vidrio, estructuras metálicas, obra tradicional o reformas en Uruguay y Cono Sur. WhatsApp directo: +598 98 046 990.',
    keywords:
      'cotizar estructura metálica Uruguay, presupuesto construcción hierro y madera, cotizar obra tradicional Uruguay, presupuesto reforma Cono Sur, contacto Óxida Studio, Mercadobra',
    ogType: 'website',
    heading: 'Cotizá tu construcción o estructura metálica.',
    lead: 'Escribinos por formulario o WhatsApp directo (+598 98 046 990) para cotizar construcción en hierro, madera y vidrio, estructuras metálicas, obra tradicional o reformas en todo Uruguay y el Cono Sur.',
    highlights: [
      'Construcción en hierro, madera y vidrio, estructuras metálicas y obra tradicional',
      'Atención y cotización para proyectos en todo Uruguay y el Cono Sur',
      'WhatsApp directo: https://wa.me/59898046990 · Email: contacto@mercadobra.com',
    ],
  },
  '/argentina': {
    path: '/argentina',
    title: 'Construcción en Hierro, Madera y Vidrio + Estructuras Metálicas en Argentina | Óxida Studio',
    description:
      'Construcción en hierro, madera y vidrio, estructuras metálicas, obra tradicional y plataforma OxI Pro con IA en Argentina (Buenos Aires, Córdoba, Rosario y Mendoza).',
    keywords:
      'estructuras metálicas Argentina, construcción hierro madera y vidrio Argentina, entrepisos metálicos Buenos Aires, escaleras hierro y madera Argentina, reformas integrales con IA, software gestión de obra Argentina, OxI Pro, Óxida Studio',
    ogType: 'website',
    inLanguage: 'es-AR',
    countryName: 'Argentina',
    heading: REGIONAL_LANDINGS.argentina.title,
    lead: REGIONAL_LANDINGS.argentina.subtitle,
    highlights: [
      'Estructuras metálicas, entrepisos, escaleras, pérgolas y cerramientos en hierro, madera y vidrio en Argentina',
      'Obra tradicional, viviendas, ampliaciones y locales comerciales con cómputo previo optimizado',
      'Plataforma OxI Pro adaptada a Argentina: Gantt en cascada, Curva S (EVM) y control de costos',
      'Foco en Buenos Aires (CABA y GBA), Córdoba, Rosario y Mendoza · WhatsApp +598 98 046 990',
    ],
    faqs: REGIONAL_LANDINGS.argentina.faqs,
  },
  '/chile': {
    path: '/chile',
    title: 'Construcción en Hierro, Madera y Vidrio + Estructuras Metálicas en Chile | Óxida Studio',
    description:
      'Construcción en hierro, madera y vidrio, estructuras metálicas, remodelaciones y plataforma OxI Pro con IA en Chile (Santiago, Viña del Mar, Concepción y Puerto Varas).',
    keywords:
      'estructuras metálicas Chile, construcción hierro madera y vidrio Chile, escaleras metálicas Santiago, remodelaciones integrales Chile, software control de obra Chile, Curva S EVM construcción, OxI Pro, Óxida Studio',
    ogType: 'website',
    inLanguage: 'es-CL',
    countryName: 'Chile',
    heading: REGIONAL_LANDINGS.chile.title,
    lead: REGIONAL_LANDINGS.chile.subtitle,
    highlights: [
      'Estructuras metálicas y sistemas en hierro, madera y vidrio con ingeniería y despiece de precisión en Chile',
      'Desarrollos tradicionales, viviendas y remodelaciones con trazabilidad técnica y plazos claros',
      'Plataforma OxI Pro adaptada a Chile: Curva S (EVM), Gantt climático y Portal de avance de obra',
      'Foco en Santiago (RM), Viña del Mar / Valparaíso, Concepción y Puerto Varas · WhatsApp +598 98 046 990',
    ],
    faqs: REGIONAL_LANDINGS.chile.faqs,
  },
  '/paraguay': {
    path: '/paraguay',
    title: 'Construcción en Hierro, Madera y Vidrio + Estructuras Metálicas en Paraguay | Óxida Studio',
    description:
      'Construcción en hierro, madera y vidrio, estructuras metálicas, obra tradicional y control de obra OxI Pro con IA en Paraguay (Asunción, Gran Asunción, Ciudad del Este y Encarnación).',
    keywords:
      'estructuras metálicas Paraguay, construcción hierro madera y vidrio Paraguay, construcción Asunción, entrepisos metálicos Paraguay, control de obra inversores Paraguay, software construcción Paraguay, OxI Pro, Óxida Studio',
    ogType: 'website',
    inLanguage: 'es-PY',
    countryName: 'Paraguay',
    heading: REGIONAL_LANDINGS.paraguay.title,
    lead: REGIONAL_LANDINGS.paraguay.subtitle,
    highlights: [
      'Construcción en hierro, madera y vidrio, estructuras metálicas, galerías, entrepisos y cerramientos en Paraguay',
      'Viviendas llave en mano, locales comerciales y reformas con despiece optimizado y control de sobrecostos',
      'Plataforma OxI Pro para desarrolladores e inversores en Paraguay: Curva S (EVM), Gantt y avance de obra remoto',
      'Foco en Asunción, Gran Asunción, Ciudad del Este y Encarnación · WhatsApp +598 98 046 990',
    ],
    faqs: REGIONAL_LANDINGS.paraguay.faqs,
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
      'Especialistas en construcción en hierro, madera y vidrio, estructuras metálicas y obra tradicional, potenciados con IA e inteligencia constructiva para automatizar procesos y minimizar costos en Uruguay y el Cono Sur.',
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    sameAs: [INSTAGRAM_URL, WHATSAPP_URL],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: CONTACT_PHONE,
        email: CONTACT_EMAIL,
        url: WHATSAPP_URL,
        areaServed: ['UY', 'AR', 'CL', 'PY'],
        availableLanguage: ['es'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Montevideo',
      addressCountry: 'UY',
    },
    areaServed: [
      { '@type': 'City', name: 'Montevideo' },
      { '@type': 'City', name: 'Punta del Este' },
      { '@type': 'Country', name: 'Uruguay' },
      { '@type': 'Country', name: 'Argentina' },
      { '@type': 'Country', name: 'Chile' },
      { '@type': 'Country', name: 'Paraguay' },
      { '@type': 'Place', name: 'Cono Sur' },
    ],
    knowsAbout: [
      'Construcción en hierro, madera y vidrio',
      'Estructuras metálicas',
      'Construcción en hierro y madera',
      'Cerramientos de vidrio y hierro',
      'Escaleras metálicas y de madera',
      'Pérgolas, galerías y techos livianos',
      'Entrepisos metálicos y herrería estructural',
      'Construcción tradicional y ampliaciones',
      'Reformas integrales llave en mano',
      'Obras comerciales y fachadas',
      'Dirección de obra y presupuestos de construcción',
      'Inteligencia constructiva e IA aplicada a la construcción',
      'Control de costos EVM, Curva S y Gantt de obra',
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

export function buildFaqSchema(faqs = HOME_FAQS, id = `${SITE_URL}/#faq`) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: faqs.map((item) => ({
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
      inLanguage: seo.inLanguage || 'es-UY',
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
      name: 'Construcción en Hierro, Madera y Vidrio, Estructuras Metálicas y Obra Tradicional',
      serviceType: 'Construcción en hierro, madera y vidrio, estructuras metálicas, obra tradicional y reformas con inteligencia constructiva',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: ['Uruguay', 'Argentina', 'Chile', 'Paraguay', 'Cono Sur'],
    })
  } else if (seo.countryName) {
    graph.push({
      '@type': 'Service',
      name: `Construcción en Hierro, Madera y Vidrio y Estructuras Metálicas en ${seo.countryName}`,
      serviceType: `Construcción en hierro, madera y vidrio, estructuras metálicas, obra tradicional y plataforma OxI Pro en ${seo.countryName}`,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: seo.countryName },
    })
    if (Array.isArray(seo.faqs) && seo.faqs.length > 0) {
      graph.push(buildFaqSchema(seo.faqs, `${seo.canonical}#faq`))
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
