import { Link } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { ROOMS } from '../data'
import { favStore } from '../store'
import RoomCard from '../components/RoomCard'
import Icon from '../components/Icon'

export default function Favorites() {
  const favs = favStore.use()
  const rooms = ROOMS.filter((r) => favs.includes(r.slug))
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Tersimpan di perangkat ini</p>
        <h1>Kamar favorit</h1>
        <p className="lede-sm">Ketuk ikon hati di kartu kamar untuk menyimpan atau menghapus.</p>
      </header>
      <section data-guide="daftar" aria-label="Daftar kamar favorit">
        {rooms.length === 0 ? (
          <div className="empty">
            <Icon name="heart" size={28} />
            <p>Belum ada kamar favorit.</p>
            <Link className="btn btn-primary" to="/kamar" data-cta>Lihat kamar</Link>
          </div>
        ) : (
          <ul className="room-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {rooms.map((r) => (
                <m.li key={r.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                  <RoomCard room={r} headingLevel="h2" />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </section>
    </div>
  )
}
