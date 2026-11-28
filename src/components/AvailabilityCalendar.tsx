import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { addDays, fmtDateLong, fmtShort, HARI_PENDEK, isBooked, iso, MAX_NIGHTS, monthLabel, nightsBetween, type Room } from '../data'
import { useToday } from '../store'
import Icon from './Icon'

type Props = { room: Room; checkin: string; checkout: string; onChange: (checkin: string, checkout: string) => void }

function monthDays(y: number, mo: number) {
  const first = new Date(y, mo, 1)
  const lead = (first.getDay() + 6) % 7 // Senin = 0
  const count = new Date(y, mo + 1, 0).getDate()
  const cells: (string | null)[] = Array(lead).fill(null)
  for (let d = 1; d <= count; d++) cells.push(iso(new Date(y, mo, d)))
  return cells
}

// Kalender ketersediaan: ketuk check-in lalu check-out. Malam yang terisi (contoh) dicoret.
export default function AvailabilityCalendar({ room, checkin, checkout, onChange }: Props) {
  const today = useToday()
  const [offset, setOffset] = useState(0)
  const [picking, setPicking] = useState<'in' | 'out'>('in')
  const [msg, setMsg] = useState('')
  const [dir, setDir] = useState(1)

  if (!today) {
    return <div className="cal cal-skeleton" aria-hidden="true" data-guide="kalender" />
  }
  const base = new Date(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1 + offset, 1)
  const months = [0, 1].map((k) => new Date(base.getFullYear(), base.getMonth() + k, 1))

  const pick = (d: string) => {
    setMsg('')
    if (picking === 'in' || !checkin || d <= checkin) {
      if (isBooked(room.slug, d)) {
        setMsg(`Malam ${fmtShort(d)} sudah terisi. Pilih tanggal lain.`)
        return
      }
      onChange(d, '')
      setPicking('out')
      return
    }
    const n = nightsBetween(checkin, d)
    if (n > MAX_NIGHTS) {
      setMsg(`Maksimal ${MAX_NIGHTS} malam.`)
      return
    }
    for (let i = 0; i < n; i++) {
      const night = addDays(checkin, i)
      if (isBooked(room.slug, night)) {
        setMsg(`Rentang ini melewati malam ${fmtShort(night)} yang sudah terisi. Pilih check-out sebelum tanggal itu.`)
        return
      }
    }
    onChange(checkin, d)
    setPicking('in')
  }

  const canPrev = offset > 0
  return (
    <div className="cal" data-guide="kalender">
      <div className="cal-head">
        <button type="button" className="cal-nav" aria-label="Bulan sebelumnya" disabled={!canPrev} onClick={() => { setDir(-1); setOffset((o) => o - 1) }}>
          <Icon name="chevL" />
        </button>
        <p className="cal-hint" aria-live="polite">
          {picking === 'out' && checkin
            ? `Check-in ${fmtShort(checkin)} · pilih check-out`
            : checkin && checkout
              ? `${fmtShort(checkin)} – ${fmtShort(checkout)} · ketuk tanggal untuk mengganti`
              : 'Pilih tanggal check-in'}
        </p>
        <button type="button" className="cal-nav" aria-label="Bulan berikutnya" disabled={offset >= 4} onClick={() => { setDir(1); setOffset((o) => o + 1) }}>
          <Icon name="chevR" />
        </button>
      </div>
      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <m.div
          key={offset}
          className="cal-months"
          custom={dir}
          initial={{ opacity: 0, x: dir * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir * -24 }}
          transition={{ duration: 0.22 }}
        >
          {months.map((mo, k) => (
            <div className={`cal-month ${k === 1 ? 'cal-second' : ''}`} key={mo.getMonth()}>
              <p className="cal-title">{monthLabel(mo.getFullYear(), mo.getMonth())}</p>
              <div className="cal-grid" role="grid" aria-label={monthLabel(mo.getFullYear(), mo.getMonth())}>
                <div role="row" className="cal-row cal-dow">
                  {HARI_PENDEK.map((h) => (
                    <span role="columnheader" key={h}>{h}</span>
                  ))}
                </div>
                {chunk(monthDays(mo.getFullYear(), mo.getMonth()), 7).map((week, wi) => (
                  <div role="row" className="cal-row" key={wi}>
                    {week.map((d, di) => {
                      if (!d) return <span role="gridcell" key={`e${di}`} className="cal-empty" />
                      const past = d < today
                      const booked = !past && isBooked(room.slug, d)
                      const isIn = d === checkin
                      const isOut = d === checkout
                      const inRange = checkin && checkout && d > checkin && d < checkout
                      const state = past ? 'lewat' : booked ? 'terisi' : 'tersedia'
                      return (
                        <span role="gridcell" key={d}>
                          <button
                            type="button"
                            className={`cal-day ${booked ? 'booked' : ''} ${isIn || isOut ? 'sel' : ''} ${inRange ? 'range' : ''}`}
                            disabled={past}
                            aria-pressed={isIn || isOut ? true : undefined}
                            aria-label={`${fmtDateLong(d)}, ${state}${isIn ? ', check-in' : ''}${isOut ? ', check-out' : ''}`}
                            onClick={() => pick(d)}
                          >
                            {Number(d.slice(8))}
                          </button>
                        </span>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </m.div>
      </AnimatePresence>
      <div className="cal-legend" aria-hidden="true">
        <span><i className="lg lg-free" /> tersedia</span>
        <span><i className="lg lg-booked" /> terisi (contoh)</span>
        <span><i className="lg lg-sel" /> pilihan Anda</span>
      </div>
      {msg && <p className="err" role="alert">{msg}</p>}
    </div>
  )
}

function chunk<T>(arr: T[], n: number) {
  const out: T[][] = []
  for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n))
  return out
}
