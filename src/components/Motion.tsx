import { useEffect, type ReactNode } from 'react'
import * as m from 'motion/react-m'

// Halaman pertama (hasil prerender) harus tampil tanpa menunggu JS,
// jadi hanya perpindahan rute di klien yang mendapat animasi masuk.
let hasNavigated = false

export function PageTransition({ children }: { children: ReactNode }) {
  const animateIn = hasNavigated
  useEffect(() => {
    hasNavigated = true
  }, [])
  return (
    <m.main
      id="main"
      tabIndex={-1}
      initial={animateIn ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0, transitionEnd: { transform: 'none' } }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
      style={{ outline: 'none' }}
    >
      {children}
    </m.main>
  )
}

type RevealProps = { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'section' }

// Muncul saat digulir. Konten tetap ada di HTML; tanpa JS gaya noscript menampilkannya.
export function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const Tag = as === 'li' ? m.li : as === 'section' ? m.section : m.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </Tag>
  )
}
