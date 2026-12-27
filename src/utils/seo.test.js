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

  assert.equal(buildRouteJsonLd('/admin/login'), null)
  assert.equal(buildRouteJsonLd('/cliente'), null)
})
