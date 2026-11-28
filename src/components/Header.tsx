import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { SITE } from '../data'

const LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/proyek', label: 'Proyek' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap">
        <NavLink to="/" className="brand" aria-label="Beranda Yogik Pratama Aprilian">
          <span className="brand-mark" aria-hidden="true">YP</span>
          <span>Yogik P. A.</span>
        </NavLink>
        <nav className="nav-desktop" aria-label="Navigasi utama">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end className="nav-link">{l.label}</NavLink>
          ))}
          <a className="nav-link" href={SITE.otherDemo.url}>{SITE.otherDemo.label}</a>
          <a className="nav-link" href={SITE.repo}>GitHub</a>
        </nav>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="burger-lines" aria-hidden="true"><span /><span /><span /></span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -12, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.98 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <m.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {[...LINKS.map((l) => ({ ...l, ext: false })), { to: SITE.otherDemo.url, label: SITE.otherDemo.label, ext: true }, { to: SITE.repo, label: 'GitHub', ext: true }].map((l) => (
                <m.li key={l.to} variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}>
                  {l.ext ? <a href={l.to}>{l.label}</a> : <NavLink to={l.to} end>{l.label}</NavLink>}
                </m.li>
              ))}
            </m.ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
