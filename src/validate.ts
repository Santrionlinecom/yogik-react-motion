import { bookedInRange, fmtShort, getRoom, MAX_GUESTS, MAX_NIGHTS, MAX_ROOMS, nightsBetween, type Room } from './data'
import type { Guest, Search } from './store'

export type SearchErrors = Partial<Record<'checkin' | 'checkout' | 'guests' | 'rooms' | 'room', string>>

export function validateSearch(s: Search, today: string, room?: Room | null): SearchErrors {
  const e: SearchErrors = {}
  if (!s.checkin) e.checkin = 'Pilih tanggal check-in.'
  else if (s.checkin < today) e.checkin = 'Tanggal check-in tidak boleh sebelum hari ini.'
  if (!s.checkout) e.checkout = 'Pilih tanggal check-out.'
  else if (s.checkin && s.checkout <= s.checkin) e.checkout = 'Check-out harus setelah tanggal check-in.'
  else if (s.checkin && nightsBetween(s.checkin, s.checkout) > MAX_NIGHTS) e.checkout = `Maksimal ${MAX_NIGHTS} malam untuk satu pesanan demo.`
  if (s.guests < 1 || s.guests > MAX_GUESTS) e.guests = `Jumlah tamu 1–${MAX_GUESTS} orang.`
  if (s.rooms < 1 || s.rooms > MAX_ROOMS) e.rooms = `Jumlah kamar 1–${MAX_ROOMS}.`
  else if (s.rooms > s.guests) e.rooms = 'Jumlah kamar tidak boleh lebih banyak dari jumlah tamu.'
  if (room && !e.checkin && !e.checkout) {
    if (room.capacity * s.rooms < s.guests)
      e.guests = `${room.name} memuat ${room.capacity} orang per kamar. Tambah jumlah kamar atau kurangi tamu.`
    const full = bookedInRange(room.slug, s.checkin, s.checkout)
    if (full.length) e.room = `${room.name} sudah terisi pada ${full.slice(0, 3).map(fmtShort).join(', ')}${full.length > 3 ? ' dan lainnya' : ''}. Pilih tanggal lain atau kamar lain.`
  }
  return e
}

export function roomFits(room: Room, s: Search) {
  return room.capacity * s.rooms >= s.guests
}
export function roomFree(room: Room, s: Search) {
  if (!s.checkin || !s.checkout || s.checkout <= s.checkin) return true
  return bookedInRange(room.slug, s.checkin, s.checkout).length === 0
}

export type GuestErrors = Partial<Record<keyof Guest, string>>
export function validateGuest(g: Guest): GuestErrors {
  const e: GuestErrors = {}
  const name = g.name.trim()
  if (name.length < 3) e.name = 'Tulis nama lengkap (minimal 3 huruf).'
  else if (!/^[\p{L} .'-]+$/u.test(name)) e.name = 'Nama hanya boleh berisi huruf, spasi, titik, atau tanda petik.'
  if (!g.email.trim()) e.email = 'Tulis alamat email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(g.email.trim())) e.email = 'Format email belum benar, contoh: nama@contoh.com.'
  const digits = g.phone.replace(/[\s-]/g, '')
  if (!digits) e.phone = 'Tulis nomor HP.'
  else if (!/^(\+62|62|0)8\d{7,11}$/.test(digits)) e.phone = 'Nomor HP Indonesia, contoh 0812 3456 7890.'
  if (!g.arrival) e.arrival = 'Pilih perkiraan jam tiba.'
  if (g.note.length > 300) e.note = 'Catatan maksimal 300 karakter.'
  return e
}

export const roomOf = (slug: string) => getRoom(slug) ?? null
