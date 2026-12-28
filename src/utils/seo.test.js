import test from 'node:test'
import assert from 'node:assert/strict'
import {
  SITE_URL,
  HOME_FAQS,
  normalizeSeoPath,
  isPrivateSeoRoute,
  getRouteSeo,
  buildRouteJsonLd,
} from '../config/seo.js'

test('normalizeSeoPath normaliza /mercadobra a / y limpia query/hash/trailing slash', () => {
  assert.equal(normalizeSeoPath('/mercadobra'), '/')
  assert.equal(normalizeSeoPath('/oxida/'), '/oxida')
  assert.equal(normalizeSeoPath('/contacto#formulario-contacto'), '/contacto')
  assert.equal(normalizeSeoPath('/partner?utm=google'), '/partner')
})

test('isPrivateSeoRoute marca rutas de portal, admin y expedientes como noindex', () => {
  assert.equal(isPrivateSeoRoute('/admin/login'), true)
  assert.equal(isPrivateSeoRoute('/cliente'), true)
  assert.equal(isPrivateSeoRoute('/proveedor'), true)
  assert.equal(isPrivateSeoRoute('/cotizacion/abc123'), true)
  assert.equal(isPrivateSeoRoute('/expediente/xyz'), true)
  assert.equal(isPrivateSeoRoute('/'), false)
  assert.equal(isPrivateSeoRoute('/oxida'), false)
  assert.equal(isPrivateSeoRoute('/partner'), false)
})

test('getRouteSeo retorna metadatos indexables en rutas públicas y noindex en privadas', () => {
  const home = getRouteSeo('/')
  assert.equal(home.canonical, `${SITE_URL}/`)
  assert.equal(home.isPrivate, false)
  assert.match(home.robots, /index, follow/)

  const partner = getRouteSeo('/partner')
  assert.equal(partner.canonical, `${SITE_URL}/partner`)
  assert.match(partner.title, /OxI Pro/)

  const admin = getRouteSeo('/admin/productos')
  assert.equal(admin.isPrivate, true)
  assert.equal(admin.robots, 'noindex, nofollow')
})

test('buildRouteJsonLd incluye Organization, SoftwareApplication y FAQPage en Home y omite JSON-LD en privadas', () => {
  const homeSchema = buildRouteJsonLd('/')
  assert.equal(homeSchema['@context'], 'https://schema.org')
  const types = homeSchema['@graph'].flatMap((node) =>
    Array.isArray(node['@type']) ? node['@type'] : [node['@type']]
  )
  assert.ok(types.includes('Organization'))
  assert.ok(types.includes('HomeAndConstructionBusiness'))
  assert.ok(types.includes('SoftwareApplication'))
  assert.ok(types.includes('FAQPage'))

  const faqNode = homeSchema['@graph'].find((n) => n['@type'] === 'FAQPage')
  assert.equal(faqNode.mainEntity.length, HOME_FAQS.length)

  const orgNode = homeSchema['@graph'].find((n) =>
    Array.isArray(n['@type']) && n['@type'].includes('Organization')
  )
  assert.equal(orgNode.contactPoint[0].url, 'https://wa.me/59898046990')
  assert.deepEqual(orgNode.contactPoint[0].areaServed, ['UY', 'AR', 'CL', 'PY'])

  assert.equal(buildRouteJsonLd('/admin/login'), null)
  assert.equal(buildRouteJsonLd('/cliente'), null)
})

test('rutas regionales Argentina, Chile y Paraguay retornan metadatos indexables, Service y FAQPage', () => {
  const countries = [
    { path: '/argentina', name: 'Argentina', lang: 'es-AR' },
    { path: '/chile', name: 'Chile', lang: 'es-CL' },
    { path: '/paraguay', name: 'Paraguay', lang: 'es-PY' },
  ]

  for (const { path, name, lang } of countries) {
    const seo = getRouteSeo(path)
    assert.equal(seo.canonical, `${SITE_URL}${path}`)
    assert.equal(seo.isPrivate, false)
    assert.equal(seo.inLanguage, lang)
    assert.match(seo.title, new RegExp(name))

    const schema = buildRouteJsonLd(path)
    const serviceNode = schema['@graph'].find((n) => n['@type'] === 'Service')
    const faqNode = schema['@graph'].find((n) => n['@type'] === 'FAQPage')
    assert.ok(serviceNode, `Falta Service en ${path}`)
    assert.equal(serviceNode.areaServed.name, name)
    assert.ok(faqNode, `Falta FAQPage en ${path}`)
    assert.ok(faqNode.mainEntity.length >= 3)
  }
})
