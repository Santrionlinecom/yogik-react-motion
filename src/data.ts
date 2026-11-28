// Semua data di sini FIKTIF: nama hotel, kamar, harga, dan ketersediaan hanya contoh untuk demo.

export const SITE = {
  hotel: 'Embun Arga',
  hotelLong: 'Hotel Embun Arga',
  city: 'Batu, Jawa Timur',
  author: 'Yogik Pratama Aprilian',
  thisDemo: 'React 19 + Vite + TypeScript + Motion',
  repo: 'https://github.com/Santrionlinecom/yogik-react-motion',
  otherDemo: { label: 'Demo Next.js', url: 'https://demo-next.santrionline.com/' },
  contact: 'https://masyogik.santrionline.com/',
  linkedin: 'https://www.linkedin.com/in/yogik-pratama',
  base: 'https://demo-react.santrionline.com',
}

export const TAX_RATE = 0.1 // contoh pajak 10%, bukan tarif resmi
export const MAX_NIGHTS = 14
export const MAX_GUESTS = 12
export const MAX_ROOMS = 4

export type Bed = 'Queen' | 'King' | 'Twin'
export type FacilityKey =
  | 'wifi' | 'sarapan' | 'balkon' | 'bathtub' | 'pemanas' | 'dapur' | 'keluarga' | 'kolam' | 'kerja'

export const FACILITIES: Record<FacilityKey, string> = {
  wifi: 'Wi-Fi',
  sarapan: 'Sarapan',
  balkon: 'Balkon',
  bathtub: 'Bathtub',
  pemanas: 'Pemanas ruangan',
  dapur: 'Dapur kecil',
  keluarga: 'Ramah keluarga',
  kolam: 'Kolam air hangat',
  kerja: 'Meja kerja',
}

export type Scene = 'jendela' | 'ranjang' | 'balkon' | 'mandi' | 'kebun' | 'malam'

export const SCENE_LABEL: Record<Scene, string> = {
  jendela: 'Jendela kamar',
  ranjang: 'Ranjang',
  balkon: 'Balkon',
  mandi: 'Kamar mandi',
  kebun: 'Pemandangan kebun',
  malam: 'Langit malam',
}

export type Room = {
  slug: string
  name: string
  short: string
  description: string
  price: number
  bed: Bed
  capacity: number
  size: number
  view: string
  facilities: FacilityKey[]
  palette: [string, string, string] // langit, gunung, aksen
  scenes: Scene[]
  rating: number // contoh, bukan ulasan nyata
}

export const ROOMS: Room[] = [
  {
    slug: 'kamar-kabut',
    name: 'Kamar Kabut',
    short: 'Kamar ringkas menghadap taman, cocok untuk singgah dua malam.',
    description:
      'Kamar paling sederhana di Embun Arga. Jendela besar menghadap taman depan, ranjang queen, dan selimut tebal untuk malam yang dingin di Batu.',
    price: 650000,
    bed: 'Queen',
    capacity: 2,
    size: 22,
    view: 'Taman',
    facilities: ['wifi', 'pemanas', 'kerja'],
    palette: ['#dfeceb', '#7fa7a1', '#0d6b5e'],
    scenes: ['ranjang', 'jendela', 'mandi'],
    rating: 4.5,
  },
  {
    slug: 'twin-kebun-apel',
    name: 'Twin Kebun Apel',
    short: 'Dua ranjang single dengan jendela ke kebun apel di belakang.',
    description:
      'Dua ranjang terpisah untuk teman seperjalanan. Jendelanya menghadap kebun apel, dan sarapan sudah termasuk untuk dua orang.',
    price: 780000,
    bed: 'Twin',
    capacity: 2,
    size: 26,
    view: 'Kebun',
    facilities: ['wifi', 'sarapan', 'pemanas', 'kerja'],
    palette: ['#e7f0e2', '#8fae7e', '#3f7a3a'],
    scenes: ['kebun', 'ranjang', 'mandi'],
    rating: 4.6,
  },
  {
    slug: 'deluxe-lereng',
    name: 'Deluxe Lereng',
    short: 'Ranjang king dan balkon menghadap lereng gunung.',
    description:
      'Kamar dengan balkon pribadi. Pagi hari kabut turun di lereng depan kamar; sore hari matahari tenggelam di balik bukit.',
    price: 890000,
    bed: 'King',
    capacity: 2,
    size: 30,
    view: 'Gunung',
    facilities: ['wifi', 'sarapan', 'balkon', 'pemanas'],
    palette: ['#fbe6d6', '#c98a6b', '#a4462a'],
    scenes: ['balkon', 'ranjang', 'jendela'],
    rating: 4.8,
  },
  {
    slug: 'loteng-bintang',
    name: 'Loteng Bintang',
    short: 'Kamar di lantai atas dengan jendela atap untuk melihat langit malam.',
    description:
      'Kamar loteng dengan jendela miring di atap. Saat cerah, bintang terlihat dari ranjang. Ada bathtub air hangat di kamar mandi.',
    price: 1150000,
    bed: 'Queen',
    capacity: 2,
    size: 28,
    view: 'Langit',
    facilities: ['wifi', 'sarapan', 'bathtub', 'pemanas'],
    palette: ['#dfe3f3', '#5d6a9c', '#2f3a78'],
    scenes: ['malam', 'ranjang', 'mandi'],
    rating: 4.9,
  },
  {
    slug: 'pondok-sungai',
    name: 'Pondok Sungai',
    short: 'Pondok terpisah dekat sungai kecil, teras kayu, dan kolam air hangat.',
    description:
      'Pondok sendiri di sisi bawah halaman, dekat aliran sungai kecil. Teras kayu untuk minum teh pagi dan jalan setapak ke kolam air hangat.',
    price: 1250000,
    bed: 'Twin',
    capacity: 3,
    size: 34,
    view: 'Sungai',
    facilities: ['wifi', 'sarapan', 'balkon', 'kolam', 'pemanas'],
    palette: ['#dcecf3', '#6f9fb4', '#1f6a8a'],
    scenes: ['kebun', 'balkon', 'ranjang'],
    rating: 4.7,
  },
  {
    slug: 'suite-keluarga',
    name: 'Suite Keluarga',
    short: 'Dua ruang tidur, dapur kecil, dan ruang duduk untuk keluarga sampai 4 orang.',
    description:
      'Suite dengan ranjang king dan dua ranjang single di ruang terpisah. Ada dapur kecil untuk menghangatkan susu anak dan ruang duduk dengan jendela ke gunung.',
    price: 1450000,
    bed: 'King',
    capacity: 4,
    size: 48,
    view: 'Gunung',
    facilities: ['wifi', 'sarapan', 'dapur', 'keluarga', 'bathtub', 'pemanas', 'kolam'],
    palette: ['#f3ecd9', '#b49a62', '#7a5a1c'],
    scenes: ['jendela', 'ranjang', 'balkon', 'mandi'],
    rating: 4.8,
  },
]

export const getRoom = (slug: string | undefined | null) => ROOMS.find((r) => r.slug === slug)
export const PRICE_MIN = Math.min(...ROOMS.map((r) => r.price))
export const PRICE_MAX = Math.max(...ROOMS.map((r) => r.price))

// ---------- Uang ----------
export function rupiah(n: number) {
  const s = Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `Rp${s}`
}

// ---------- Tanggal (string YYYY-MM-DD, zona lokal) ----------
export function iso(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}
export function parseIso(s: string) {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}
export const isIsoDate = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)
export function addDays(s: string, n: number) {
  const d = parseIso(s)
  d.setDate(d.getDate() + n)
  return iso(d)
}
export function nightsBetween(a: string, b: string) {
  if (!a || !b) return 0
  return Math.round((parseIso(b).getTime() - parseIso(a).getTime()) / 86400000)
}
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
const BULAN_PANJANG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
const HARI_PANJANG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
export const HARI_PENDEK = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
export function fmtDate(s: string) {
  if (!s) return '–'
  const d = parseIso(s)
  return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`
}
export function fmtDateLong(s: string) {
  const d = parseIso(s)
  return `${HARI_PANJANG[d.getDay()]}, ${d.getDate()} ${BULAN_PANJANG[d.getMonth()]} ${d.getFullYear()}`
}
export function fmtShort(s: string) {
  if (!s) return '–'
  const d = parseIso(s)
  return `${d.getDate()} ${BULAN[d.getMonth()]}`
}
export function monthLabel(y: number, m: number) {
  return `${BULAN_PANJANG[m]} ${y}`
}

// ---------- Ketersediaan fiktif (deterministik per kamar & tanggal) ----------
function hash(str: string) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
export function isBooked(slug: string, date: string) {
  // sekitar 1 dari 6 malam "sudah terisi", bergerombol per 2 malam supaya terasa wajar
  const d = parseIso(date)
  const block = Math.floor(Math.round(d.getTime() / 86400000) / 2)
  return hash(`${slug}:${block}`) % 100 < 17
}
export function bookedInRange(slug: string, checkin: string, checkout: string) {
  const out: string[] = []
  const n = nightsBetween(checkin, checkout)
  for (let i = 0; i < n && i < 60; i++) {
    const d = addDays(checkin, i)
    if (isBooked(slug, d)) out.push(d)
  }
  return out
}

export function priceFor(room: Room, nights: number, rooms: number) {
  const subtotal = room.price * nights * rooms
  const tax = Math.round(subtotal * TAX_RATE)
  return { subtotal, tax, total: subtotal + tax }
}

// ---------- Skor PageSpeed terukur (diisi setelah pengukuran pada situs live) ----------
export type Scores = { performance: number; accessibility: number; bestPractices: number; seo: number }
export type Measured = { page: string; url: string; mobile: Scores; desktop: Scores }
export const MEASURED: { date: string | null; tool: string; pages: Measured[] } = {
  date: '29 November 2026',
  tool: 'PageSpeed Insights (pagespeed.web.dev)',
  pages: [
    {
      page: 'Beranda',
      url: 'https://demo-react.santrionline.com/',
      mobile: { performance: 97, accessibility: 100, bestPractices: 100, seo: 100 },
      desktop: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
    },
    {
      page: 'Detail kamar (Deluxe Lereng)',
      url: 'https://demo-react.santrionline.com/kamar/deluxe-lereng',
      mobile: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
      desktop: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
    },
    {
      page: 'Pemesanan',
      url: 'https://demo-react.santrionline.com/pesan',
      mobile: { performance: 99, accessibility: 100, bestPractices: 100, seo: 100 },
      desktop: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
    },
  ],
}
