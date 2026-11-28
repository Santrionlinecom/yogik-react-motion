import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import * as m from 'motion/react-m'
import { addDays, MAX_GUESTS, MAX_NIGHTS, MAX_ROOMS, nightsBetween } from '../data'
import { searchStore, toast, useToday, type Search } from '../store'
import { validateSearch, type SearchErrors } from '../validate'
import { guideSay } from '../guide'
import Stepper from './Stepper'
import Icon from './Icon'

type Props = { compact?: boolean; onDone?: (s: Search) => void; idPrefix?: string }

export default function SearchBar({ compact, onDone, idPrefix = 'cari' }: Props) {
  const stored = searchStore.use()
  const today = useToday()
  const [draft, setDraft] = useState<Search>(stored)
  const [errors, setErrors] = useState<SearchErrors>({})
  const formRef = useRef<HTMLFormElement>(null)
  const navigate = useNavigate()

  useEffect(() => setDraft(stored), [stored])

  const set = (patch: Partial<Search>) => {
    setDraft((d) => {
      const next = { ...d, ...patch }
      // check-out ikut maju bila check-in digeser melewatinya
      if (patch.checkin && next.checkout && next.checkout <= patch.checkin) next.checkout = addDays(patch.checkin, 1)
      return next
    })
    setErrors((e) => {
      const n = { ...e }
      Object.keys(patch).forEach((k) => delete n[k as keyof SearchErrors])
      return n
    })
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validateSearch(draft, today ?? '')
    setErrors(e)
    const first = (['checkin', 'checkout', 'guests', 'rooms'] as const).find((k) => e[k])
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(first === 'guests' || first === 'rooms' ? `[aria-labelledby="${idPrefix}-${first}-label"] button:not(:disabled)` : `#${idPrefix}-${first}`)
      el?.focus()
      guideSay('cari-galat')
      return
    }
    searchStore.set(draft)
    if (onDone) {
      onDone(draft)
      toast(`Menampilkan kamar untuk ${nightsBetween(draft.checkin, draft.checkout)} malam, ${draft.guests} tamu.`, 'info')
    } else navigate('/kamar')
  }

  const nights = nightsBetween(draft.checkin, draft.checkout)
  const fieldErr = (k: keyof SearchErrors) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${idPrefix}-${k}-err` } : {})

  return (
    <form ref={formRef} className={`search ${compact ? 'search-compact' : ''}`} onSubmit={submit} noValidate data-guide={compact ? undefined : 'cari'} aria-label="Cari kamar">
      <div className="search-grid">
        <div className="field">
          <label className="label" htmlFor={`${idPrefix}-checkin`}>Check-in</label>
          <input
            id={`${idPrefix}-checkin`}
            type="date"
            value={draft.checkin}
            min={today ?? undefined}
            onChange={(e) => set({ checkin: e.target.value })}
            {...fieldErr('checkin')}
          />
          {errors.checkin && <p className="err" id={`${idPrefix}-checkin-err`}>{errors.checkin}</p>}
        </div>
        <div className="field">
          <label className="label" htmlFor={`${idPrefix}-checkout`}>Check-out</label>
          <input
            id={`${idPrefix}-checkout`}
            type="date"
            value={draft.checkout}
            min={draft.checkin ? addDays(draft.checkin, 1) : today ?? undefined}
            max={draft.checkin ? addDays(draft.checkin, MAX_NIGHTS) : undefined}
            onChange={(e) => set({ checkout: e.target.value })}
            {...fieldErr('checkout')}
          />
          {errors.checkout && <p className="err" id={`${idPrefix}-checkout-err`}>{errors.checkout}</p>}
        </div>
        <Stepper id={`${idPrefix}-guests`} label="Tamu" unit="orang" value={draft.guests} min={1} max={MAX_GUESTS} onChange={(v) => set({ guests: v })} error={errors.guests} />
        <Stepper id={`${idPrefix}-rooms`} label="Kamar" unit="kamar" value={draft.rooms} min={1} max={MAX_ROOMS} onChange={(v) => set({ rooms: v })} error={errors.rooms} />
        <m.button type="submit" className="btn btn-primary search-go" whileTap={{ scale: 0.97 }} data-cta>
          <Icon name="bed" />
          {compact ? 'Perbarui' : 'Cari kamar'}
        </m.button>
      </div>
      {!compact && (
        <p className="search-note" aria-live="polite">
          {nights > 0 ? `${nights} malam · ${draft.guests} tamu · ${draft.rooms} kamar` : 'Pilih tanggal untuk melihat ketersediaan.'}
        </p>
      )}
    </form>
  )
}
