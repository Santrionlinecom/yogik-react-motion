import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { FACILITIES, fmtShort, nightsBetween, PRICE_MAX, PRICE_MIN, ROOMS, rupiah, type Bed, type FacilityKey } from '../data'
import { cleanSearch, searchStore } from '../store'
import { roomFits, roomFree } from '../validate'
import { guideSay } from '../guide'
import SearchBar from '../components/SearchBar'
import RoomCard from '../components/RoomCard'
import Icon from '../components/Icon'

type Sort = 'rekomendasi' | 'murah' | 'mahal' | 'kapasitas' | 'nilai'
const BEDS: Bed[] = ['Queen', 'King', 'Twin']
const FAC_FILTER: FacilityKey[] = ['sarapan', 'balkon', 'bathtub', 'kolam', 'dapur', 'kerja']
const STEP = 50000

export default function Rooms() {
  const search = searchStore.use()
  const location = useLocation()
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX)
  const [beds, setBeds] = useState<Bed[]>([])
  const [facs, setFacs] = useState<FacilityKey[]>([])
  const [onlyFree, setOnlyFree] = useState(false)
  const [sort, setSort] = useState<Sort>('rekomendasi')
  const [panel, setPanel] = useState(false)

  // Parameter URL (?checkin=…&checkout=…&tamu=…&kamar=…) bisa membuka hasil pencarian langsung.
  useEffect(() => {
    const q = new URLSearchParams(location.search)
    if (!q.has('checkin')) return
    const s = cleanSearch({ checkin: q.get('checkin'), checkout: q.get('checkout'), guests: q.get('tamu') ?? 2, rooms: q.get('kamar') ?? 1 })
    if (s && s.checkin && s.checkout > s.checkin) searchStore.set(s)
  }, [location.search])

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
  const active = (maxPrice < PRICE_MAX ? 1 : 0) + beds.length + facs.length + (onlyFree ? 1 : 0)
  const reset = () => {
    setMaxPrice(PRICE_MAX)
    setBeds([])
    setFacs([])
    setOnlyFree(false)
  }

  const list = useMemo(() => {
    const out = ROOMS.filter(
      (r) =>
        r.price <= maxPrice &&
        (!beds.length || beds.includes(r.bed)) &&
        facs.every((f) => r.facilities.includes(f)) &&
        (!onlyFree || (roomFree(r, search) && roomFits(r, search))),
    )
    const by: Record<Sort, (a: (typeof ROOMS)[0], b: (typeof ROOMS)[0]) => number> = {
      rekomendasi: () => 0,
      murah: (a, b) => a.price - b.price,
      mahal: (a, b) => b.price - a.price,
      kapasitas: (a, b) => b.capacity - a.capacity || a.price - b.price,
      nilai: (a, b) => b.rating - a.rating,
    }
    return [...out].sort(by[sort])
  }, [maxPrice, beds, facs, onlyFree, sort, search])

  useEffect(() => {
    if (list.length === 0) guideSay('filter-kosong')
  }, [list.length])

  const nights = nightsBetween(search.checkin, search.checkout)

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Pilih kamar</p>
        <h1>Kamar di Embun Arga</h1>
        <p className="lede-sm">
          {nights > 0
            ? `${fmtShort(search.checkin)} – ${fmtShort(search.checkout)} · ${nights} malam · ${search.guests} tamu · ${search.rooms} kamar`
            : 'Atur tanggal untuk melihat kamar yang tersedia.'}
        </p>
      </header>

      <SearchBar compact idPrefix="ubah" onDone={() => undefined} />

      <div className="rooms-layout">
        <aside className="filters" aria-label="Filter kamar" data-guide="filter">
          <button type="button" className="btn btn-ghost filter-toggle" aria-expanded={panel} aria-controls="filter-panel" onClick={() => setPanel((p) => !p)}>
            <Icon name="filter" size={18} /> Filter{active ? ` (${active})` : ''}
            <Icon name="chevD" size={18} className={`chev ${panel ? 'up' : ''}`} />
          </button>
          <div id="filter-panel" className={`filter-panel ${panel ? 'open' : ''}`}>
            <div className="fgroup">
              <label className="label" htmlFor="harga">Harga maksimal per malam</label>
              <input
                id="harga"
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                step={STEP}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-valuetext={rupiah(maxPrice)}
              />
              <p className="range-val">
                <span>{rupiah(PRICE_MIN)}</span>
                <strong>s.d. {rupiah(maxPrice)}</strong>
              </p>
            </div>
            <fieldset className="fgroup">
              <legend className="label">Jenis ranjang</legend>
              <div className="chips">
                {BEDS.map((b) => (
                  <button key={b} type="button" className="chip" aria-pressed={beds.includes(b)} onClick={() => setBeds((x) => toggle(x, b))}>
                    {b}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="fgroup">
              <legend className="label">Fasilitas</legend>
              <div className="chips">
                {FAC_FILTER.map((f) => (
                  <button key={f} type="button" className="chip" aria-pressed={facs.includes(f)} onClick={() => setFacs((x) => toggle(x, f))}>
                    {FACILITIES[f]}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="switch">
              <input type="checkbox" checked={onlyFree} onChange={(e) => setOnlyFree(e.target.checked)} />
              <span className="switch-ui" aria-hidden="true" />
              Hanya yang tersedia & muat
            </label>
            {active > 0 && (
              <button type="button" className="link-btn" onClick={reset}>
                Atur ulang filter
              </button>
            )}
          </div>
        </aside>

        <section className="results" aria-labelledby="hasil" data-guide="daftar">
          <div className="results-bar">
            <h2 id="hasil" className="results-count" aria-live="polite">
              {list.length} kamar
            </h2>
            <label className="sort">
              <Icon name="sort" size={18} />
              <span className="sr-only">Urutkan</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Urutkan kamar">
                <option value="rekomendasi">Rekomendasi</option>
                <option value="murah">Harga termurah</option>
                <option value="mahal">Harga termahal</option>
                <option value="kapasitas">Kapasitas terbesar</option>
                <option value="nilai">Nilai contoh tertinggi</option>
              </select>
            </label>
          </div>
          <m.ul className="room-grid room-grid-2" layout>
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((r) => {
                const status = !search.checkin ? null : !roomFree(r, search) ? 'full' : !roomFits(r, search) ? 'small' : 'free'
                return (
                  <m.li
                    key={r.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  >
                    <RoomCard room={r} status={status} />
                  </m.li>
                )
              })}
            </AnimatePresence>
          </m.ul>
          {list.length === 0 && (
            <div className="empty">
              <p>Tidak ada kamar yang cocok dengan filter ini.</p>
              <button type="button" className="btn btn-primary" onClick={reset}>
                Atur ulang filter
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
