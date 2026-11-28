import { useEffect, type ReactNode } from 'react'
import * as m from 'motion/react-m'

// The first (prerendered) page must paint without waiting for JS,
// so only client-side route changes get the enter animation.
let hasNavigated = false

export default function PageTransition({ children }: { children: ReactNode }) {
  const animateIn = hasNavigated
  useEffect(() => {
    hasNavigated = true
  }, [])
  return (
    <m.main
      id="main"
      tabIndex={-1}
      initial={animateIn ? { opacity: 0, y: 16 } : false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      style={{ outline: 'none' }}
    >
      {children}
    </m.main>
  )
}
