import { Link, useNavigate, useParams } from 'react-router-dom'
import * as m from 'motion/react-m'
import { FACILITIES, fmtDate, getRoom, nightsBetween, priceFor, rupiah, TAX_RATE } from '../data'
import { searchStore, useToday } from '../store'
import { validateSearch } from '../validate'
import { guideSay } from '../guide'
import Carousel from '../components/Carousel'
import AvailabilityCalendar from '../components/AvailabilityCalendar'
import FavButton from '../components/FavButton'
import Icon, { FAC_ICON } from '../components/Icon'
import NotFound from './NotFound'

export default function RoomDetail() {
  const { slug } = useParams()
  const room = getRoom(slug)
  const search = searchStore.use()
  const today = useToday()
  const navigate = useNavigate()
  if (!room) return <NotFound />

  const nights = nightsBetween(search.checkin, search.checkout)
  const errors = today && search.checkin ? validateSearch(search, today, room) : {}
  const errText = errors.room || errors.checkin || errors.checkout || errors.guests || errors.rooms
  const p = priceFor(room, Math.max(nights, 0), search.rooms)

  const book = () => {
    if (errText || nights < 1) {
      guideSay('cari-galat')
      document.querySelector<HTMLElement>('.cal-day:not(:disabled)')?.focus()
      return
    }
    navigate(`/pesan?kamar=${room.slug}`)
  }

  return (
    <div className="wrap page">
      <nav className="crumbs" aria-label="Remah roti">
        <Link to="/kamar">Kamar</Link> <span aria-hidden="true">/</span> <span aria-current="page">{room.name}</span>
      </nav>
      <header className="detail-head">
        <div>
          <h1>{room.name}</h1>
          <p className="room-meta">
            {room.bed} · maks. {room.capacity} tamu per kamar · {room.size} m² · pemandangan {room.view.toLowerCase()} ·{' '}
            <span className="rating" title="Nilai contoh, bukan ulasan tamu sungguhan">★ {room.rating.toFixed(1).replace('.', ',')} <small>contoh</small></span>
          </p>
        </div>
        <FavButton room={room} big />
      </header>

      <div className="detail-grid">
        <div className="detail-main">
          <Carousel room={room} />
          <p className="detail-desc">{room.description}</p>

          <h2 className="h-sm">Fasilitas</h2>
          <ul className="fac-list">
            {room.facilities.map((f) => (
              <li key={f}>
                <Icon name={FAC_ICON[f]} />
                {FACILITIES[f]}
              </li>
            ))}
          </ul>

          <h2 className="h-sm" id="ketersediaan">Ketersediaan</h2>
          <p className="muted">Data ketersediaan di bawah dibuat otomatis sebagai contoh, bukan kamar yang benar-benar terisi.</p>
          <AvailabilityCalendar room={room} checkin={search.checkin} checkout={search.checkout} onChange={(ci, co) => searchStore.set({ ...search, checkin: ci, checkout: co })} />
        </div>

        <aside className="price-box" aria-labelledby="ringkas-harga" data-guide="harga">
          <h2 id="ringkas-harga" className="h-sm">
            {rupiah(room.price)} <span className="muted">/ malam</span>
          </h2>
          <dl className="kv">
            <div><dt>Check-in</dt><dd>{fmtDate(search.checkin)}</dd></div>
            <div><dt>Check-out</dt><dd>{search.checkout ? fmtDate(search.checkout) : 'pilih di kalender'}</dd></div>
            <div><dt>Tamu</dt><dd>{search.guests} orang · {search.rooms} kamar</dd></div>
          </dl>
          {nights > 0 && !errText && (
            <m.dl className="kv kv-price" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} key={`${nights}-${search.rooms}`}>
              <div><dt>{rupiah(room.price)} × {nights} malam × {search.rooms} kamar</dt><dd>{rupiah(p.subtotal)}</dd></div>
              <div><dt>Pajak (contoh {TAX_RATE * 100}%)</dt><dd>{rupiah(p.tax)}</dd></div>
              <div className="price-total"><dt>Total contoh</dt><dd>{rupiah(p.total)}</dd></div>
            </m.dl>
          )}
          {errText && <p className="err" role="alert">{errText}</p>}
          <m.button type="button" className="btn btn-primary btn-block" whileTap={{ scale: 0.97 }} onClick={book} data-cta>
            Pesan kamar ini
          </m.button>
          <p className="muted small">Demo: belum ada yang dipesan sampai Anda menekan “Konfirmasi demo” di langkah terakhir, dan tetap tidak ada pembayaran.</p>
        </aside>
      </div>
    </div>
  )
}
