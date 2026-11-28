import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { addDays, fmtDate, getRoom, MAX_GUESTS, MAX_NIGHTS, MAX_ROOMS, nightsBetween, priceFor, ROOMS, rupiah, TAX_RATE } from '../data'
import { bookingStore, makeCode, searchStore, useToday, type Booking, type Guest, type Search } from '../store'
import { validateGuest, validateSearch, type GuestErrors, type SearchErrors } from '../validate'
import { guideSay } from '../guide'
import Stepper from '../components/Stepper'
import RoomArt from '../components/RoomArt'
import Icon from '../components/Icon'

const STEPS = ['Kamar & tanggal', 'Data tamu', 'Ringkasan', 'Selesai']
const EMPTY_GUEST: Guest = { name: '', email: '', phone: '', arrival: '', note: '' }

export default function Booking() {
  const stored = searchStore.use()
  const today = useToday()
  const location = useLocation()
  const [step, setStep] = useState(0)
  const [room, setRoom] = useState<string>('')
  const [s, setS] = useState<Search>(stored)
  const [sErr, setSErr] = useState<SearchErrors>({})
  const [guest, setGuest] = useState<Guest>(EMPTY_GUEST)
  const [gErr, setGErr] = useState<GuestErrors>({})
  const [agree, setAgree] = useState(false)
  const [agreeErr, setAgreeErr] = useState('')
  const [done, setDone] = useState<Booking | null>(null)
  const headRef = useRef<HTMLHeadingElement | null>(null)
  const wantFocus = useRef(false)
  const headNode = (el: HTMLHeadingElement | null) => {
    headRef.current = el
    if (el && wantFocus.current) {
      wantFocus.current = false
      el.focus({ preventScroll: true })
    }
  }
  const formRef = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => setS(stored), [stored])
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('kamar')
    setRoom(getRoom(q) ? (q as string) : '')
  }, [location.search])

  // Fokus & pemandu tiap ganti langkah.
  useEffect(() => {
    if (first.current) {
      first.current = false
      const t = window.setTimeout(() => guideSay('pesan-1'), 900)
      return () => clearTimeout(t)
    }
    wantFocus.current = true
    const top = (formRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 80
    window.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    guideSay(step === 3 ? 'sukses' : `pesan-${step + 1}`)
  }, [step])

  const r = getRoom(room)
  const nights = nightsBetween(s.checkin, s.checkout)
  const price = r ? priceFor(r, Math.max(0, nights), s.rooms) : null

  const focusFirstError = (ids: string[]) => {
    window.requestAnimationFrame(() => {
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && !(el as HTMLButtonElement).disabled) {
          el.focus()
          break
        }
      }
    })
    guideSay('pesan-galat')
  }

  const next1 = (e: FormEvent) => {
    e.preventDefault()
    const errs: SearchErrors = validateSearch(s, today ?? '', r)
    if (!r) errs.room = 'Pilih satu kamar dulu.'
    setSErr(errs)
    if (Object.keys(errs).length) {
      const order: [keyof SearchErrors, string[]][] = [['room', r ? ['p-in'] : [`room-${ROOMS[0].slug}`]], ['checkin', ['p-in']], ['checkout', ['p-out']], ['guests', ['p-guests-minus', 'p-guests-plus']], ['rooms', ['p-rooms-minus', 'p-rooms-plus']]]
      focusFirstError(order.filter(([k]) => errs[k]).flatMap(([, ids]) => ids))
      return
    }
    searchStore.set(s)
    setStep(1)
  }

  const next2 = (e: FormEvent) => {
    e.preventDefault()
    const errs = validateGuest(guest)
    setGErr(errs)
    const keys = (['name', 'email', 'phone', 'arrival', 'note'] as const).filter((k) => errs[k])
    if (keys.length) {
      focusFirstError(keys.map((k) => `g-${k}`))
      return
    }
    setStep(2)
  }

  const confirm = (e: FormEvent) => {
    e.preventDefault()
    if (!agree) {
      setAgreeErr('Centang dulu tanda bahwa Anda paham ini hanya demo.')
      focusFirstError(['agree'])
      return
    }
    if (!r || !price) return
    const b: Booking = {
      code: makeCode(),
      room: r.slug,
      checkin: s.checkin,
      checkout: s.checkout,
      guests: s.guests,
      rooms: s.rooms,
      guest: { ...guest, name: guest.name.trim(), email: guest.email.trim(), phone: guest.phone.trim(), note: guest.note.trim() },
      subtotal: price.subtotal,
      tax: price.tax,
      total: price.total,
      createdAt: new Date().toISOString(),
      status: 'aktif',
    }
    bookingStore.set((list) => [b, ...list])
    setDone(b)
    setStep(3)
  }

  const setGuestField = (k: keyof Guest, v: string) => {
    setGuest((g) => ({ ...g, [k]: v }))
    if (gErr[k]) setGErr((x) => ({ ...x, [k]: undefined }))
  }
  const setSearch = (patch: Partial<Search>) => {
    setS((d) => {
      const n = { ...d, ...patch }
      if (patch.checkin && n.checkout <= patch.checkin) n.checkout = addDays(patch.checkin, 1)
      return n
    })
    setSErr({})
  }
  const ge = (k: keyof Guest) => (gErr[k] ? { 'aria-invalid': true as const, 'aria-describedby': `g-${k}-err` } : {})

  return (
    <div className="wrap page booking">
      <header className="page-head">
        <p className="eyebrow">Pemesanan demo</p>
        <h1>Pesan kamar</h1>
        <p className="lede-sm">Tidak ada pembayaran. Data yang Anda isi hanya disimpan di peramban ini.</p>
      </header>

      <ol className="step-list" aria-label="Langkah pemesanan" data-guide="langkah">
        {STEPS.map((t, i) => (
          <li key={t} className={i < step ? 'done' : i === step ? 'now' : ''} aria-current={i === step ? 'step' : undefined}>
            <span className="step-dot">{i < step ? <Icon name="check" size={16} /> : i + 1}</span>
            <span className="step-name">{t}</span>
          </li>
        ))}
        <span className="step-track" aria-hidden="true">
          <m.span className="step-fill" initial={false} animate={{ scaleX: step / (STEPS.length - 1) }} transition={{ type: 'spring', stiffness: 200, damping: 30 }} />
        </span>
      </ol>

      <div className="booking-grid" ref={formRef}>
        <div className="booking-main">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}>
              {step === 0 && (
                <form onSubmit={next1} noValidate className="panel">
                  <h2 ref={headNode} tabIndex={-1} className="step-title">1. Pilih kamar dan tanggal</h2>
                  <fieldset className="room-pick">
                    <legend className="label">Kamar</legend>
                    {ROOMS.map((x) => (
                      <label key={x.slug} className={`pick ${room === x.slug ? 'on' : ''}`}>
                        <input
                          type="radio"
                          name="room"
                          id={`room-${x.slug}`}
                          value={x.slug}
                          checked={room === x.slug}
                          onChange={() => {
                            setRoom(x.slug)
                            setSErr({})
                          }}
                          aria-describedby={sErr.room ? 'p-room-err' : undefined}
                        />
                        <RoomArt room={x} scene={x.scenes[0]} label={false} className="pick-art" />
                        <span className="pick-text">
                          <strong>{x.name}</strong>
                          <small>{x.bed} · maks. {x.capacity} tamu</small>
                          <small className="pick-price">{rupiah(x.price)}/malam</small>
                        </span>
                      </label>
                    ))}
                  </fieldset>
                  {sErr.room && <p className="err" id="p-room-err" role="alert">{sErr.room}</p>}
                  <div className="form-grid">
                    <div className="field">
                      <label className="label" htmlFor="p-in">Check-in</label>
                      <input id="p-in" type="date" value={s.checkin} min={today ?? undefined} onChange={(e) => setSearch({ checkin: e.target.value })} {...(sErr.checkin ? { 'aria-invalid': true, 'aria-describedby': 'p-in-err' } : {})} />
                      {sErr.checkin && <p className="err" id="p-in-err">{sErr.checkin}</p>}
                    </div>
                    <div className="field">
                      <label className="label" htmlFor="p-out">Check-out</label>
                      <input id="p-out" type="date" value={s.checkout} min={s.checkin ? addDays(s.checkin, 1) : undefined} max={s.checkin ? addDays(s.checkin, MAX_NIGHTS) : undefined} onChange={(e) => setSearch({ checkout: e.target.value })} {...(sErr.checkout ? { 'aria-invalid': true, 'aria-describedby': 'p-out-err' } : {})} />
                      {sErr.checkout && <p className="err" id="p-out-err">{sErr.checkout}</p>}
                    </div>
                    <Stepper id="p-guests" label="Tamu" unit="orang" value={s.guests} min={1} max={MAX_GUESTS} onChange={(v) => setSearch({ guests: v })} error={sErr.guests} />
                    <Stepper id="p-rooms" label="Kamar" unit="kamar" value={s.rooms} min={1} max={MAX_ROOMS} onChange={(v) => setSearch({ rooms: v })} error={sErr.rooms} />
                  </div>
                  <div className="form-actions">
                    <Link to="/kamar" className="btn btn-ghost">Kembali</Link>
                    <m.button type="submit" className="btn btn-primary" whileTap={{ scale: 0.97 }} data-cta>Lanjut ke data tamu</m.button>
                  </div>
                </form>
              )}

              {step === 1 && (
                <form onSubmit={next2} noValidate className="panel">
                  <h2 ref={headNode} tabIndex={-1} className="step-title">2. Data tamu</h2>
                  <p className="muted">Isi dengan data contoh juga boleh. Tidak ada email atau pesan yang dikirim.</p>
                  <div className="form-grid">
                    <div className="field span-2">
                      <label className="label" htmlFor="g-name">Nama lengkap</label>
                      <input id="g-name" autoComplete="name" value={guest.name} onChange={(e) => setGuestField('name', e.target.value)} {...ge('name')} />
                      {gErr.name && <p className="err" id="g-name-err">{gErr.name}</p>}
                    </div>
                    <div className="field">
                      <label className="label" htmlFor="g-email">Email</label>
                      <input id="g-email" type="email" inputMode="email" autoComplete="email" value={guest.email} onChange={(e) => setGuestField('email', e.target.value)} {...ge('email')} />
                      {gErr.email && <p className="err" id="g-email-err">{gErr.email}</p>}
                    </div>
                    <div className="field">
                      <label className="label" htmlFor="g-phone">Nomor HP</label>
                      <input id="g-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0812 3456 7890" value={guest.phone} onChange={(e) => setGuestField('phone', e.target.value)} {...ge('phone')} />
                      {gErr.phone && <p className="err" id="g-phone-err">{gErr.phone}</p>}
                    </div>
                    <div className="field">
                      <label className="label" htmlFor="g-arrival">Perkiraan jam tiba</label>
                      <select id="g-arrival" value={guest.arrival} onChange={(e) => setGuestField('arrival', e.target.value)} {...ge('arrival')}>
                        <option value="">Pilih jam</option>
                        <option value="14.00–16.00">14.00–16.00</option>
                        <option value="16.00–18.00">16.00–18.00</option>
                        <option value="18.00–21.00">18.00–21.00</option>
                        <option value="Setelah 21.00">Setelah 21.00</option>
                      </select>
                      {gErr.arrival && <p className="err" id="g-arrival-err">{gErr.arrival}</p>}
                    </div>
                    <div className="field span-2">
                      <label className="label" htmlFor="g-note">Permintaan khusus <span className="muted">(opsional)</span></label>
                      <textarea id="g-note" rows={3} maxLength={320} value={guest.note} onChange={(e) => setGuestField('note', e.target.value)} {...ge('note')} />
                      <p className="hint">{guest.note.length}/300</p>
                      {gErr.note && <p className="err" id="g-note-err">{gErr.note}</p>}
                    </div>
                  </div>
                  <div className="form-actions">
                    <button type="button" className="btn btn-ghost" onClick={() => setStep(0)}>Kembali</button>
                    <m.button type="submit" className="btn btn-primary" whileTap={{ scale: 0.97 }} data-cta>Lanjut ke ringkasan</m.button>
                  </div>
                </form>
              )}

              {step === 2 && r && price && (
                <form onSubmit={confirm} noValidate className="panel">
                  <h2 ref={headNode} tabIndex={-1} className="step-title">3. Ringkasan pesanan</h2>
                  <dl className="kv">
                    <div><dt>Kamar</dt><dd>{r.name} ({r.bed})</dd></div>
                    <div><dt>Check-in</dt><dd>{fmtDate(s.checkin)}, 14.00</dd></div>
                    <div><dt>Check-out</dt><dd>{fmtDate(s.checkout)}, 12.00</dd></div>
                    <div><dt>Tamu</dt><dd>{s.guests} orang · {s.rooms} kamar</dd></div>
                    <div><dt>Atas nama</dt><dd>{guest.name}</dd></div>
                    <div><dt>Kontak</dt><dd>{guest.email} · {guest.phone}</dd></div>
                    <div><dt>Jam tiba</dt><dd>{guest.arrival}</dd></div>
                    {guest.note && <div><dt>Catatan</dt><dd>{guest.note}</dd></div>}
                  </dl>
                  <div className="demo-note">
                    <Icon name="info" />
                    <p>Ini pesanan <strong>demo</strong> untuk hotel fiktif. Harga dan pajak hanya contoh. Tidak ada pembayaran dan tidak ada data yang dikirim ke server; pesanan hanya disimpan di localStorage peramban ini.</p>
                  </div>
                  <label className="check">
                    <input id="agree" type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setAgreeErr('') }} aria-invalid={agreeErr ? true : undefined} aria-describedby={agreeErr ? 'agree-err' : undefined} />
                    <span>Saya paham ini hanya demo dan tidak ada kamar yang benar-benar dipesan.</span>
                  </label>
                  {agreeErr && <p className="err" id="agree-err">{agreeErr}</p>}
                  <div className="form-actions">
                    <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>Kembali</button>
                    <m.button type="submit" className="btn btn-primary" whileTap={{ scale: 0.97 }} data-cta>Konfirmasi demo</m.button>
                  </div>
                </form>
              )}

              {step === 3 && done && (
                <div className="panel success">
                  <m.div className="success-badge" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 16 }} aria-hidden="true">
                    <Icon name="check" size={34} />
                  </m.div>
                  <h2 ref={headNode} tabIndex={-1} className="step-title">Pesanan demo tercatat</h2>
                  <p>
                    Kode pesanan demo: <strong className="code">{done.code}</strong>
                  </p>
                  <p className="muted">{getRoom(done.room)?.name} · {fmtDate(done.checkin)} – {fmtDate(done.checkout)} · total contoh {rupiah(done.total)}. Tidak ada pembayaran yang diproses.</p>
                  <div className="form-actions center">
                    <Link to="/pesanan" className="btn btn-primary" data-cta>Lihat Pesanan saya</Link>
                    <Link to="/kamar" className="btn btn-ghost">Cari kamar lain</Link>
                  </div>
                </div>
              )}
            </m.div>
          </AnimatePresence>
        </div>

        {step < 3 && (
          <aside className="summary" aria-labelledby="ringkasan-harga">
            <h2 id="ringkasan-harga" className="h-sm">Rincian harga</h2>
            {r ? (
              <>
                <RoomArt room={r} scene={r.scenes[0]} className="summary-art" />
                <p className="summary-room"><strong>{r.name}</strong><span className="muted"> · {rupiah(r.price)}/malam</span></p>
                {nights > 0 && price ? (
                  <dl className="kv kv-price">
                    <div><dt>{rupiah(r.price)} × {nights} malam × {s.rooms} kamar</dt><dd>{rupiah(price.subtotal)}</dd></div>
                    <div><dt>Pajak (contoh {TAX_RATE * 100}%)</dt><dd>{rupiah(price.tax)}</dd></div>
                    <div className="price-total"><dt>Total contoh</dt><dd>{rupiah(price.total)}</dd></div>
                  </dl>
                ) : (
                  <p className="muted">Pilih tanggal untuk menghitung harga.</p>
                )}
              </>
            ) : (
              <p className="muted">Pilih kamar untuk melihat rincian harga.</p>
            )}
            <p className="muted small">Harga fiktif. Pajak 10% hanya contoh perhitungan, bukan tarif resmi. Tidak ada pembayaran di demo ini.</p>
          </aside>
        )}
      </div>
    </div>
  )
}
