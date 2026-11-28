import { Link } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { fmtDate, getRoom, nightsBetween, rupiah } from '../data'
import { bookingStore, toast } from '../store'
import RoomArt from '../components/RoomArt'
import Icon from '../components/Icon'

export default function MyBookings() {
  const list = bookingStore.use()
  const cancel = (code: string) => {
    bookingStore.set((l) => l.map((b) => (b.code === code ? { ...b, status: 'dibatalkan' } : b)))
    toast(`Pesanan demo ${code} dibatalkan.`, 'info')
  }
  const remove = (code: string) => {
    bookingStore.set((l) => l.filter((b) => b.code !== code))
    toast(`Pesanan demo ${code} dihapus dari perangkat ini.`, 'info')
  }
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Tersimpan di perangkat ini</p>
        <h1>Pesanan saya</h1>
        <p className="lede-sm">Daftar ini dibaca dari localStorage peramban Anda. Tidak ada akun dan tidak ada server.</p>
      </header>
      <section data-guide="daftar" aria-label="Daftar pesanan demo">
        {list.length === 0 ? (
          <div className="empty">
            <Icon name="cal" size={28} />
            <p>Belum ada pesanan demo. Coba pesan satu kamar; prosesnya kurang dari satu menit.</p>
            <Link className="btn btn-primary" to="/kamar" data-cta>Pilih kamar</Link>
          </div>
        ) : (
          <ul className="booking-list">
            <AnimatePresence initial={false}>
              {list.map((b) => {
                const r = getRoom(b.room)!
                return (
                  <m.li key={b.code} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -30 }} className={`booking-item ${b.status}`}>
                    <RoomArt room={r} scene={r.scenes[0]} className="bi-art" label={false} />
                    <div className="bi-body">
                      <p className="bi-top">
                        <strong>{r.name}</strong>
                        <span className={`status status-${b.status}`}>{b.status === 'aktif' ? 'Demo aktif' : 'Dibatalkan'}</span>
                      </p>
                      <p className="muted">
                        {fmtDate(b.checkin)} – {fmtDate(b.checkout)} · {nightsBetween(b.checkin, b.checkout)} malam · {b.guests} tamu · {b.rooms} kamar
                      </p>
                      <p>
                        Kode <span className="code">{b.code}</span> · atas nama {b.guest.name} · total contoh <strong>{rupiah(b.total)}</strong>
                      </p>
                      <div className="bi-actions">
                        <Link className="btn btn-ghost btn-sm" to={`/kamar/${r.slug}`}>Lihat kamar</Link>
                        {b.status === 'aktif' ? (
                          <button type="button" className="btn btn-ghost btn-sm" onClick={() => cancel(b.code)}>Batalkan</button>
                        ) : (
                          <button type="button" className="btn btn-ghost btn-sm" onClick={() => remove(b.code)}>
                            <Icon name="trash" size={16} /> Hapus
                          </button>
                        )}
                      </div>
                    </div>
                  </m.li>
                )
              })}
            </AnimatePresence>
          </ul>
        )}
      </section>
    </div>
  )
}
