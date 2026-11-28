import { NavLink } from 'react-router-dom'
import * as m from 'motion/react-m'
import { bookingStore, favStore } from '../store'
import Icon, { type IconName } from './Icon'

export const NAV: { to: string; label: string; short: string; icon: IconName }[] = [
  { to: '/', label: 'Beranda', short: 'Beranda', icon: 'home' },
  { to: '/kamar', label: 'Kamar', short: 'Kamar', icon: 'bed' },
  { to: '/favorit', label: 'Favorit', short: 'Favorit', icon: 'heart' },
  { to: '/pesanan', label: 'Pesanan saya', short: 'Pesanan', icon: 'list' },
  { to: '/proses', label: 'Proses', short: 'Proses', icon: 'code' },
]

function useCounts() {
  const favs = favStore.use()
  const bookings = bookingStore.use()
  return { '/favorit': favs.length, '/pesanan': bookings.filter((b) => b.status === 'aktif').length } as Record<string, number>
}

export function Header() {
  const counts = useCounts()
  return (
    <header className="site-header">
      <div className="wrap head-row">
        <NavLink to="/" className="brand" aria-label="Embun Arga, beranda hotel fiktif">
          <svg className="brand-mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="#0d6b5e" />
            <path d="M5 23 12 12l4 6 3-4 8 9z" fill="#fff" />
            <circle cx="22" cy="10" r="3" fill="#f2c46b" />
          </svg>
          <span className="brand-text">
            <strong>Embun Arga</strong>
            <small>hotel fiktif · Batu</small>
          </span>
        </NavLink>
        <nav className="nav-desktop" aria-label="Navigasi utama">
          {NAV.slice(1).map((n) => (
            <NavLink key={n.to} to={n.to} className="nav-link">
              {({ isActive }) => (
                <>
                  {n.label}
                  {counts[n.to] ? <span className="count" aria-label={`(${counts[n.to]})`}>{counts[n.to]}</span> : null}
                  {isActive && <m.span layoutId="nav-underline" className="nav-underline" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <span className="demo-flag">Demo</span>
      </div>
    </header>
  )
}

export function BottomNav() {
  const counts = useCounts()
  return (
    <nav className="bnav" aria-label="Navigasi bawah">
      {NAV.map((n) => (
        <NavLink key={n.to} to={n.to} end={n.to === '/'} className="bnav-item">
          {({ isActive }) => (
            <>
              {isActive && <m.span layoutId="bnav-pill" className="bnav-pill" transition={{ type: 'spring', stiffness: 520, damping: 36 }} />}
              <span className="bnav-icon">
                <Icon name={n.icon} size={22} fill={isActive && n.icon === 'heart' ? 'currentColor' : 'none'} />
                {counts[n.to] ? <span className="bnav-dot" aria-hidden="true">{counts[n.to]}</span> : null}
              </span>
              <span className="bnav-label">
                {n.short}
                {counts[n.to] ? <span className="sr-only"> ({counts[n.to]})</span> : null}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
