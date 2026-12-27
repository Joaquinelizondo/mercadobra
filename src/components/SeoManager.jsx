import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  SITE_NAME,
  OG_IMAGE_URL,
  getRouteSeo,
  buildRouteJsonLd,
} from '../config/seo'

function upsertMeta(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let link = document.head.querySelector(`link[rel="${rel}"]`)
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', rel)
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

export default function SeoManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = getRouteSeo(pathname)

    document.title = seo.title
    upsertMeta('meta[name="description"]', 'name', 'description', seo.description)
    upsertMeta('meta[name="robots"]', 'name', 'robots', seo.robots)
    if (seo.keywords) {
      upsertMeta('meta[name="keywords"]', 'name', 'keywords', seo.keywords)
    }

    upsertLink('canonical', seo.canonical)

    // Open Graph (WhatsApp, LinkedIn, Facebook, buscadores)
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME)
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'es_UY')
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType || 'website')
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.title)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.description)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonical)
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', OG_IMAGE_URL)

    // Twitter / X Card
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title)
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description)
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', OG_IMAGE_URL)

    // JSON-LD Schema.org estructurado por ruta
    const existingScript = document.getElementById('oxida-jsonld')
    const jsonLd = buildRouteJsonLd(pathname)

    if (!jsonLd) {
      if (existingScript) existingScript.remove()
      return
    }

    const script = existingScript || document.createElement('script')
    script.id = 'oxida-jsonld'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(jsonLd)
    if (!existingScript) {
      document.head.appendChild(script)
    }
  }, [pathname])

  return null
}
