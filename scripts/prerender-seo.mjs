/**
 * Post-build SEO & LLM pre-renderer para Vite + Vercel.
 *
 * Genera archivos HTML estáticos pre-enriquecidos para cada ruta pública indexable
 * (dist/index.html, dist/oxida/index.html, dist/partner/index.html,
 * dist/quienes-somos/index.html, dist/contacto/index.html) con:
 *  - <title>, <meta description>, <meta keywords>, <link canonical>, Open Graph y Twitter Card exactos de esa ruta
 *  - JSON-LD Schema.org (Organization, HomeAndConstructionBusiness, SoftwareApplication, FAQPage, Service)
 *  - Contenido HTML semántico real dentro de #root para crawlers que NO ejecutan JavaScript
 *    (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, previews de WhatsApp/LinkedIn y Googlebot inicial).
 *
 * Al abrir en un navegador real, React (createRoot) reemplaza #root inmediatamente por la app interactiva.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  SITE_NAME,
  SITE_URL,
  OG_IMAGE_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  WHATSAPP_URL,
  HOME_FAQS,
  PUBLIC_ROUTES_SEO,
  getRouteSeo,
  buildRouteJsonLd,
} from '../src/config/seo.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST_DIR = path.resolve(__dirname, '..', 'dist')

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function replaceMetaByName(html, name, content) {
  const escaped = escapeHtml(content)
  const regex = new RegExp(`<meta\\s+name="${name}"\\s+content="[^"]*"\\s*\\/?>`, 'i')
  if (regex.test(html)) {
    return html.replace(regex, `<meta name="${name}" content="${escaped}" />`)
  }
  return html.replace('</head>', `  <meta name="${name}" content="${escaped}" />\n  </head>`)
}

function replaceMetaByProperty(html, property, content) {
  const escaped = escapeHtml(content)
  const regex = new RegExp(`<meta\\s+property="${property}"\\s+content="[^"]*"\\s*\\/?>`, 'i')
  if (regex.test(html)) {
    return html.replace(regex, `<meta property="${property}" content="${escaped}" />`)
  }
  return html.replace('</head>', `  <meta property="${property}" content="${escaped}" />\n  </head>`)
}

function replaceCanonical(html, canonicalUrl) {
  const escaped = escapeHtml(canonicalUrl)
  const regex = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i
  if (regex.test(html)) {
    return html.replace(regex, `<link rel="canonical" href="${escaped}" />`)
  }
  return html.replace('</head>', `  <link rel="canonical" href="${escaped}" />\n  </head>`)
}

function buildSemanticSnapshot(routeSeo) {
  const highlightsHtml = (routeSeo.highlights || [])
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('')

  const faqsToRender = routeSeo.path === '/' ? HOME_FAQS : routeSeo.faqs || []
  const faqHeading = routeSeo.countryName
    ? `Preguntas Frecuentes — ${routeSeo.countryName}`
    : 'Preguntas Frecuentes sobre Óxida Studio'
  const faqHtml =
    faqsToRender.length > 0
      ? `<section aria-label="Preguntas frecuentes"><h2>${escapeHtml(faqHeading)}</h2>${faqsToRender
          .map(
            (faq) => `<article><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></article>`
          )
          .join('')}</section>`
      : ''

  return `<main data-prerendered-seo="true" style="background:#090a0f;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;max-width:960px;margin:0 auto;padding:48px 24px;line-height:1.6">
      <header>
        <p style="color:#f97316;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;font-size:12px">${escapeHtml(SITE_NAME)}</p>
        <h1 style="font-size:36px;margin:10px 0 16px">${escapeHtml(routeSeo.heading || routeSeo.title)}</h1>
        <p style="font-size:18px;color:#cbd5e1">${escapeHtml(routeSeo.lead || routeSeo.description)}</p>
      </header>
      <section>
        <h2>Puntos clave</h2>
        <ul>${highlightsHtml}</ul>
      </section>
      ${faqHtml}
      <nav aria-label="Navegación principal">
        <a href="${SITE_URL}/">Inicio</a> ·
        <a href="${SITE_URL}/oxida">Proyectos y Obras</a> ·
        <a href="${SITE_URL}/partner">Tecnología OxI Pro</a> ·
        <a href="${SITE_URL}/quienes-somos">Nosotros</a> ·
        <a href="${SITE_URL}/contacto">Cotizar Obra</a> ·
        <a href="${SITE_URL}/argentina">Argentina</a> ·
        <a href="${SITE_URL}/chile">Chile</a> ·
        <a href="${SITE_URL}/paraguay">Paraguay</a>
      </nav>
      <footer>
        <p>Uruguay y Cono Sur · <a href="${WHATSAPP_URL}" style="color:#fb923c">WhatsApp directo (${escapeHtml(CONTACT_PHONE)})</a> · <a href="mailto:${escapeHtml(CONTACT_EMAIL)}" style="color:#cbd5e1">${escapeHtml(CONTACT_EMAIL)}</a></p>
      </footer>
    </main>`
}

function renderRouteHtml(baseHtml, routePath) {
  const seo = getRouteSeo(routePath)
  const jsonLd = buildRouteJsonLd(routePath)

  let html = baseHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`)
  html = replaceMetaByName(html, 'description', seo.description)
  html = replaceMetaByName(html, 'robots', seo.robots)
  if (seo.keywords) {
    html = replaceMetaByName(html, 'keywords', seo.keywords)
  }
  html = replaceCanonical(html, seo.canonical)

  html = replaceMetaByProperty(html, 'og:title', seo.title)
  html = replaceMetaByProperty(html, 'og:description', seo.description)
  html = replaceMetaByProperty(html, 'og:url', seo.canonical)
  html = replaceMetaByProperty(html, 'og:image', OG_IMAGE_URL)

  html = replaceMetaByName(html, 'twitter:title', seo.title)
  html = replaceMetaByName(html, 'twitter:description', seo.description)
  html = replaceMetaByName(html, 'twitter:image', OG_IMAGE_URL)

  if (jsonLd) {
    const jsonLdTag = `  <script id="oxida-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`
    html = html.replace('</head>', jsonLdTag)
  }

  const snapshot = buildSemanticSnapshot(seo)
  html = html.replace('<div id="root"></div>', `<div id="root">${snapshot}</div>`)

  return html
}

function run() {
  const baseIndexPath = path.join(DIST_DIR, 'index.html')
  if (!fs.existsSync(baseIndexPath)) {
    throw new Error(`No se encontró ${baseIndexPath}. Ejecutá primero vite build.`)
  }

  const baseHtml = fs.readFileSync(baseIndexPath, 'utf8')
  const publicPaths = Object.keys(PUBLIC_ROUTES_SEO)

  for (const routePath of publicPaths) {
    const rendered = renderRouteHtml(baseHtml, routePath)
    if (routePath === '/') {
      fs.writeFileSync(baseIndexPath, rendered, 'utf8')
      console.log('[prerender-seo] Generado dist/index.html')
    } else {
      const targetDir = path.join(DIST_DIR, routePath.replace(/^\/+/, ''))
      fs.mkdirSync(targetDir, { recursive: true })
      fs.writeFileSync(path.join(targetDir, 'index.html'), rendered, 'utf8')
      console.log(`[prerender-seo] Generado dist${routePath}/index.html`)
    }
  }
}

run()
