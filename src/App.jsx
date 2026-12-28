import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { FEATURES } from './config/features'
import Layout from './components/Layout'
import Storefront from './pages/Storefront'
import './App.css'

// Code-splitting por ruta: la Home carga al instante y las suites pesadas
// (Portal OxI Pro, Admin, Modelador 3D, Recharts) se descargan bajo demanda.
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const OxidaStudio = lazy(() => import('./pages/OxidaStudio'))
const OxiPartner = lazy(() => import('./pages/OxiPartner'))
const RegionalLanding = lazy(() => import('./pages/RegionalLanding'))
const Catalog = lazy(() => import('./pages/Catalog'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const SupplierProfile = lazy(() => import('./pages/SupplierProfile'))
const SupplierLogin = lazy(() => import('./pages/SupplierLogin'))
const SupplierDashboard = lazy(() => import('./pages/SupplierDashboard'))
const CustomerLogin = lazy(() => import('./pages/CustomerLogin'))
const CustomerRegister = lazy(() => import('./pages/CustomerRegister'))
const CustomerPortal = lazy(() => import('./pages/CustomerPortal'))
const CustomerInvitation = lazy(() => import('./pages/CustomerInvitation'))
const AdminLogin = lazy(() => import('./pages/AdminLogin'))
const AdminProducts = lazy(() => import('./pages/AdminProducts'))
const AdminCustomers = lazy(() => import('./pages/AdminCustomers'))
const AdminCustomerDetail = lazy(() => import('./pages/AdminCustomerDetail'))
const AdminQuoteWorkspace = lazy(() => import('./pages/AdminQuoteWorkspace'))
const AdminCustomerQuotes = lazy(() => import('./pages/AdminCustomerQuotes'))
const AdminOrders = lazy(() => import('./pages/AdminOrders'))
const AdminCustomRequests = lazy(() => import('./pages/AdminCustomRequests'))
const AdminModeler = lazy(() => import('./pages/AdminModeler'))
const AdminCosting = lazy(() => import('./pages/AdminCosting'))
const AdminAnalytics = lazy(() => import('./pages/AdminAnalytics'))
const AdminTemplates = lazy(() => import('./pages/AdminTemplates'))
const OrderTracking = lazy(() => import('./pages/OrderTracking'))
const AdminQuoteConsultations = lazy(() => import('./pages/AdminQuoteConsultations'))
const PublicQuoteView = lazy(() => import('./pages/PublicQuoteView'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'grid',
        placeItems: 'center',
        background: '#090a0f',
        color: '#94a3b8',
        fontSize: '0.9rem',
        letterSpacing: '0.06em',
      }}
      role="status"
      aria-live="polite"
    >
      Cargando…
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Storefront />} />
          <Route path="/mercadobra" element={<Navigate to="/" replace />} />
          <Route path="/quienes-somos" element={<About />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/oxida" element={<OxidaStudio />} />
          <Route path="/argentina" element={<RegionalLanding country="argentina" />} />
          <Route path="/chile" element={<RegionalLanding country="chile" />} />
          <Route path="/paraguay" element={<RegionalLanding country="paraguay" />} />
          <Route path="/explorar" element={FEATURES.SHOW_ECOMMERCE_PRODUCTS ? <Catalog /> : <Navigate to="/" replace />} />
          <Route path="/producto/:id" element={FEATURES.SHOW_ECOMMERCE_PRODUCTS ? <ProductDetail /> : <Navigate to="/" replace />} />
          <Route path="/favoritos" element={FEATURES.SHOW_ECOMMERCE_PRODUCTS ? <Wishlist /> : <Navigate to="/" replace />} />
          <Route path="/proveedor/:company" element={<SupplierProfile />} />
          <Route path="/cotizacion/:token" element={<PublicQuoteView />} />
          <Route path="/expediente/:token" element={<PublicQuoteView />} />
          <Route path="/cliente/login" element={<CustomerLogin />} />
          <Route path="/cliente/registro" element={<CustomerRegister />} />
          <Route path="/cliente" element={<CustomerPortal />} />
          <Route path="/cliente/modelador" element={<AdminModeler />} />
          <Route path="/cliente/invitacion/:token" element={<CustomerInvitation />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/productos" element={<AdminProducts />} />
          <Route path="/admin/clientes" element={<AdminCustomers />} />
          <Route path="/admin/clientes/:id" element={<AdminCustomerDetail />} />
          <Route path="/admin/clientes/:id/cotizaciones/:quoteId" element={<AdminQuoteWorkspace />} />
          <Route path="/admin/cotizaciones-clientes" element={<AdminCustomerQuotes />} />
          <Route path="/admin/pedidos" element={<AdminOrders />} />
          <Route path="/admin/personalizaciones" element={<AdminCustomRequests />} />
          <Route path="/admin/modelador" element={<AdminModeler />} />
          <Route path="/admin/cotiza" element={<AdminCosting />} />
          <Route path="/admin/plantillas" element={<AdminTemplates />} />
          <Route path="/admin/analitica" element={<AdminAnalytics />} />
          <Route path="/proveedor/login" element={<SupplierLogin />} />
          <Route path="/proveedor" element={<SupplierDashboard />} />
          <Route path="/seguimiento/:trackingToken" element={<OrderTracking />} />
          <Route path="/admin/cotizaciones" element={<AdminQuoteConsultations />} />
          <Route path="/partner" element={<OxiPartner />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
