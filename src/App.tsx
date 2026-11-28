import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import Header from './components/Header'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import Projects from './pages/Projects'

const TITLES: Record<string, string> = {
  '/': 'Yogik Pratama Aprilian · Web developer berbantuan AI (demo React)',
  '/proyek': 'Proyek · Yogik Pratama Aprilian (demo React)',
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname.replace(/\/+$/, '') || '/'
    document.title = TITLES[path] ?? TITLES['/']
  }, [location.pathname])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#main">Lewati ke konten</a>
        <Header />
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/proyek" element={<Projects />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
