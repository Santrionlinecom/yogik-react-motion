import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import { Header, BottomNav } from './components/Nav'
import Footer from './components/Footer'
import Guide from './components/Guide'
import Toasts from './components/Toasts'
import { PageTransition } from './components/Motion'
import Home from './pages/Home'
import Rooms from './pages/Rooms'
import RoomDetail from './pages/RoomDetail'
import Booking from './pages/Booking'
import MyBookings from './pages/MyBookings'
import Favorites from './pages/Favorites'
import Process from './pages/Process'
import NotFound from './pages/NotFound'
import { metaFor } from './meta'

// Fitur animasi Motion (termasuk layout) dimuat terpisah setelah HTML tampil.
const loadFeatures = () => import('./features').then((r) => r.default)

export default function App() {
  const location = useLocation()

  useEffect(() => {
    const meta = metaFor(location.pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [location.pathname])

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#main">Lewati ke konten</a>
        <Header />
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/kamar" element={<Rooms />} />
              <Route path="/kamar/:slug" element={<RoomDetail />} />
              <Route path="/pesan" element={<Booking />} />
              <Route path="/pesanan" element={<MyBookings />} />
              <Route path="/favorit" element={<Favorites />} />
              <Route path="/proses" element={<Process />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
        <Footer />
        <BottomNav />
        <Toasts />
        <Guide />
      </MotionConfig>
    </LazyMotion>
  )
}
