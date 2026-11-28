import { useSyncExternalStore } from 'react'
import { addDays, getRoom, iso, isIsoDate, MAX_GUESTS, MAX_ROOMS } from './data'

// Penyimpanan kecil di peramban. Tidak ada yang dikirim ke server.
// Server (prerender) selalu memakai nilai bawaan, klien membaca storage setelah hidrasi.

type Store<T> = { get: () => T; set: (v: T | ((p: T) => T)) => void; use: () => T }

function createStore<T>(key: string, area: 'local' | 'session', fallback: () => T, server: T, validate: (v: unknown) => T | null): Store<T> {
  let value: T | undefined
  const listeners = new Set<() => void>()
  const storage = () => (area === 'local' ? window.localStorage : window.sessionStorage)
  const get = () => {
    if (value !== undefined) return value
    let v: T | null = null
    try {
      const raw = storage().getItem(key)
      if (raw) v = validate(JSON.parse(raw))
    } catch {
      v = null
    }
    value = v ?? fallback()
    return value
  }
  const set = (next: T | ((p: T) => T)) => {
    value = typeof next === 'function' ? (next as (p: T) => T)(get()) : next
    try {
      storage().setItem(key, JSON.stringify(value))
    } catch {
      /* storage penuh atau diblokir: tetap jalan di memori */
    }
    listeners.forEach((l) => l())
  }
  const subscribe = (l: () => void) => {
    listeners.add(l)
    return () => listeners.delete(l)
  }
  const use = () => useSyncExternalStore(subscribe, get, () => server)
  return { get, set, use }
}

// ---------- Hari ini (hanya di klien) ----------
const noop = () => () => {}
let todayCache: string | null = null
export function useToday(): string | null {
  return useSyncExternalStore(
    noop,
    () => (todayCache ??= iso(new Date())),
    () => null,
  )
}
export const todayIso = () => (todayCache ??= iso(new Date()))

// ---------- Pencarian ----------
export type Search = { checkin: string; checkout: string; guests: number; rooms: number }
export const EMPTY_SEARCH: Search = { checkin: '', checkout: '', guests: 2, rooms: 1 }
const clampInt = (v: unknown, lo: number, hi: number, d: number) => {
  const n = Number(v)
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n))) : d
}
export function cleanSearch(v: unknown): Search | null {
  if (!v || typeof v !== 'object') return null
  const o = v as Record<string, unknown>
  return {
    checkin: isIsoDate(o.checkin) ? o.checkin : '',
    checkout: isIsoDate(o.checkout) ? o.checkout : '',
    guests: clampInt(o.guests, 1, MAX_GUESTS, 2),
    rooms: clampInt(o.rooms, 1, MAX_ROOMS, 1),
  }
}
export const searchStore = createStore<Search>(
  'ea-cari',
  'session',
  () => {
    const t = todayIso()
    return { checkin: addDays(t, 7), checkout: addDays(t, 9), guests: 2, rooms: 1 }
  },
  EMPTY_SEARCH,
  cleanSearch,
)

// ---------- Favorit ----------
export const favStore = createStore<string[]>('ea-favorit', 'local', () => [], [], (v) =>
  Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string' && !!getRoom(s)) : null,
)
export function toggleFav(slug: string) {
  let added = false
  favStore.set((p) => {
    added = !p.includes(slug)
    return added ? [...p, slug] : p.filter((s) => s !== slug)
  })
  return added
}

// ---------- Pesanan ----------
export type Guest = { name: string; email: string; phone: string; arrival: string; note: string }
export type Booking = {
  code: string
  room: string
  checkin: string
  checkout: string
  guests: number
  rooms: number
  guest: Guest
  subtotal: number
  tax: number
  total: number
  createdAt: string
  status: 'aktif' | 'dibatalkan'
}
export const bookingStore = createStore<Booking[]>('ea-pesanan', 'local', () => [], [], (v) =>
  Array.isArray(v)
    ? v.filter((b): b is Booking => !!b && typeof b === 'object' && typeof (b as Booking).code === 'string' && !!getRoom((b as Booking).room))
    : null,
)
export function makeCode() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let s = ''
  const arr = new Uint32Array(6)
  crypto.getRandomValues(arr)
  arr.forEach((n) => (s += abc[n % abc.length]))
  return `EA-${s.slice(0, 3)}${s.slice(3)}`
}

// ---------- Tur pemandu (aktif / disembunyikan) ----------
export const tourStore = createStore<boolean>('ea-tur', 'local', () => true, true, (v) => (typeof v === 'boolean' ? v : null))

// ---------- Toast ----------
export type Toast = { id: number; text: string; tone: 'ok' | 'info' | 'warn' }
let toasts: Toast[] = []
let toastId = 0
const toastL = new Set<() => void>()
const emitToast = () => toastL.forEach((l) => l())
export function toast(text: string, tone: Toast['tone'] = 'ok') {
  const id = ++toastId
  toasts = [...toasts.slice(-2), { id, text, tone }]
  emitToast()
  window.setTimeout(() => dismissToast(id), 3800)
}
export function dismissToast(id: number) {
  toasts = toasts.filter((t) => t.id !== id)
  emitToast()
}
const EMPTY: Toast[] = []
export function useToasts() {
  return useSyncExternalStore(
    (l) => {
      toastL.add(l)
      return () => toastL.delete(l)
    },
    () => toasts,
    () => EMPTY,
  )
}
