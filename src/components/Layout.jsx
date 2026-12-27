import { lazy, Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Topbar from './Topbar'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import PwaInstallBanner from './PwaInstallBanner'
import MobileBottomNav from './MobileBottomNav'
import MobileMenuDrawer from './MobileMenuDrawer'
import SeoManager from './SeoManager'
import { FEATURES } from '../config/features'

const Cart = lazy(() => import('./Cart'))
const ChatWidget = lazy(() => import('./ChatWidget'))
const AdminHeaderNav = lazy(() => import('./AdminHeaderNav'))

const AI_CHAT_ENABLED = import.meta.env.VITE_AI_CHAT_ENABLED === 'true'

export default function Layout() {
  const location = useLocation()
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  const isAdminPlatform =
    location.pathname.startsWith('/admin') &&
    location.pathname !== '/admin/login' &&
    location.pathname !== '/admin/modelador'

  const isOxiPlatform =
    location.pathname.startsWith('/cliente') ||
    location.pathname.startsWith('/proveedor') ||
    location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/cotizacion') ||
    location.pathname.startsWith('/expediente')

  return (
    <main
      className="page"
      style={isOxiPlatform ? { padding: 0, width: '100%', maxWidth: '100%', margin: 0, gap: 0, flex: 1, minHeight: '100vh' } : {}}
    >
      <SeoManager />
      {!isOxiPlatform && <Topbar onOpenDrawer={() => setMobileDrawerOpen(true)} />}
      {isAdminPlatform && (
        <Suspense fallback={null}>
          <AdminHeaderNav />
        </Suspense>
      )}
      <Outlet />
      {!isOxiPlatform && (
        <>
          <PwaInstallBanner />
          <Footer />
          {FEATURES.SHOW_ECOMMERCE_PRODUCTS && (
            <Suspense fallback={null}>
              <Cart />
            </Suspense>
          )}
          {AI_CHAT_ENABLED && (
            <Suspense fallback={null}>
              <ChatWidget />
            </Suspense>
          )}
          <WhatsAppButton />
          <MobileBottomNav onOpenDrawer={() => setMobileDrawerOpen(true)} />
          <MobileMenuDrawer
            isOpen={mobileDrawerOpen}
            onClose={() => setMobileDrawerOpen(false)}
          />
        </>
      )}
    </main>
  )
}
