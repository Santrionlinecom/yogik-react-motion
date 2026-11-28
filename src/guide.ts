// Naskah "Mode tur developer": karakter Yogik menjelaskan bagian aplikasi.
// Kunci bagian = nilai atribut data-guide pada elemen halaman.

export type Pose =
  | 'salam' | 'sapa' | 'kiri' | 'kanan' | 'silakan' | 'ide' | 'laptop' | 'ponsel' | 'pikir'
  | 'jempol' | 'dadah' | 'tawa' | 'teh' | 'ok' | 'sukses' | 'atas' | 'bawah' | 'kaca' | 'tas'
  | 'datang' | 'kaget'

// Lebar asli WebP (tinggi semua 432 px) supaya <img> punya rasio yang benar.
export const POSE_W: Record<Pose, number> = {
  salam: 250, sapa: 315, kiri: 359, kanan: 304, silakan: 365, ide: 292, laptop: 297, ponsel: 279,
  pikir: 250, jempol: 319, dadah: 268, tawa: 257, teh: 289, ok: 286, sukses: 301, atas: 330,
  bawah: 306, kaca: 320, tas: 335, datang: 282, kaget: 319,
}

// point: pemandu memilih pose menunjuk (kiri/atas/bawah/kanan) sesuai letak elemen yang dijelaskan.
export type Line = { pose: Pose; text: string; point?: boolean; target?: string }

export const GREETING: Line = {
  pose: 'salam',
  text: 'Assalamu’alaikum, saya Yogik. Ini aplikasi contoh untuk hotel fiktif. Saya temani sebentar dan jelaskan tiap langkahnya.',
}

export const REACTIONS: Line[] = [
  { pose: 'jempol', text: 'Siap. Saya ikut di pojok ini, dan menyingkir kalau menghalangi tombol.' },
  { pose: 'tawa', text: 'Hehe, saya cuma ilustrasi. Hotelnya juga fiktif, jadi tidak ada uang yang ditarik.' },
  { pose: 'dadah', text: 'Tombol × di dekat saya menyembunyikan tur. Pil “Tur” di bawah memunculkan saya lagi.' },
  { pose: 'ok', text: 'Kalau HP Anda meminta gerak dikurangi, saya tetap ada, hanya tanpa animasi.' },
]

// Kunci rute: pola tanpa garis miring akhir.
export const SCRIPTS: Record<string, Record<string, Line>> = {
  '/': {
    cari: { pose: 'kiri', point: true, text: 'Mulai dari sini: pilih tanggal dan jumlah tamu. Kalau check-out lebih awal dari check-in, pesan kesalahannya muncul di bawah kolom.' },
    kamar: { pose: 'silakan', point: true, text: 'Kartu kamar muncul bertahap saat digulir. Hanya transform dan opacity yang dianimasikan, jadi tetap ringan di HP.' },
    fasilitas: { pose: 'ide', text: 'Semua gambar di aplikasi ini ilustrasi buatan kode (SVG), bukan foto stok, jadi lisensinya jelas.' },
    lokasi: { pose: 'teh', text: 'Alamat dan harga di sini fiktif. Ini contoh isi, bukan hotel sungguhan.' },
  },
  '/kamar': {
    filter: { pose: 'kiri', point: true, text: 'Coba geser harga atau pilih fasilitas. Kartu yang tersisa bergeser ke posisi baru dengan animasi layout, tidak melompat.' },
    daftar: { pose: 'kaca', text: 'Lencana “Penuh” dihitung dari kalender ketersediaan contoh untuk tanggal yang Anda pilih.' },
  },
  '/kamar/:slug': {
    galeri: { pose: 'ponsel', point: true, text: 'Galeri ini bisa digeser dengan jari di HP. Di desktop pakai tombol panah atau tombol kiri/kanan keyboard.' },
    kalender: { pose: 'kiri', point: true, text: 'Ketuk tanggal check-in lalu check-out. Tanggal yang dicoret sudah terisi, jadi rentang yang melewatinya ditolak.' },
    harga: { pose: 'pikir', text: 'Rinciannya: harga per malam × jumlah malam × jumlah kamar, lalu pajak contoh 10%. Tidak ada biaya tersembunyi.' },
  },
  '/pesan': {},
  '/pesanan': {
    daftar: { pose: 'ok', text: 'Pesanan demo disimpan di localStorage peramban ini saja. Tidak ada yang terkirim ke server.' },
  },
  '/favorit': {
    daftar: { pose: 'sapa', text: 'Kamar favorit juga tersimpan di peramban. Ketuk hati di kartu untuk menambah atau menghapus.' },
  },
  '/proses': {
    head: { pose: 'laptop', text: 'Di halaman ini saya ceritakan cara membuat aplikasi ini dengan bantuan AI.' },
    langkah: { pose: 'kiri', point: true, text: 'AI menulis draf kode, tapi tiap perubahan saya baca, saya uji di HP, lalu baru saya rilis.' },
    skor: { pose: 'jempol', text: 'Angka ini hasil ukur PageSpeed pada situs yang sudah live, bukan angka karangan.' },
    kredit: { pose: 'dadah', text: 'Terima kasih sudah ikut tur. Tautan kode dan kontak saya ada di sini.' },
  },
}

// Baris untuk kejadian (langkah pemesanan, filter, favorit, dsb.)
export const EVENTS: Record<string, Line> = {
  'pesan-1': { pose: 'kiri', point: true, target: '[data-guide="langkah"]', text: 'Langkah 1 dari 4. Indikator di atas menunjukkan posisi Anda. Pilih kamar dan tanggal dulu.' },
  'pesan-2': { pose: 'pikir', point: true, target: '[data-guide="langkah"]', text: 'Langkah 2: data tamu. Kalau ada yang kurang, fokus pindah ke kolom pertama yang salah dan pesannya dibacakan.' },
  'pesan-3': { pose: 'kaca', text: 'Langkah 3: periksa ringkasan. Harga dihitung ulang dari data kamar, bukan dari isian.' },
  'pesan-galat': { pose: 'kaget', text: 'Ada isian yang perlu diperbaiki. Pesannya ada di bawah tiap kolom; kalau saya menghalangi, saya menyingkir dulu.' },
  sukses: { pose: 'sukses', text: 'Alhamdulillah, pesanan demo tercatat! Tidak ada pembayaran sungguhan. Lihat di “Pesanan saya”.' },
  favorit: { pose: 'jempol', text: 'Tersimpan di favorit. Hatinya beranimasi kecil supaya Anda tahu ketukan Anda diterima.' },
  'filter-kosong': { pose: 'pikir', text: 'Tidak ada kamar yang cocok. Tombol “Atur ulang filter” mengembalikan semuanya.' },
  'cari-galat': { pose: 'kaget', text: 'Tanggalnya perlu dicek lagi. Pesan kesalahan ada tepat di bawah kolomnya.' },
}

export const ALL_POSES = Object.keys(POSE_W) as Pose[]

// ---------- Bus kecil supaya halaman bisa meminta pemandu bicara ----------
type Listener = (key: string) => void
const subs = new Set<Listener>()
export function guideSay(key: string) {
  subs.forEach((l) => l(key))
}
export function onGuideSay(l: Listener) {
  subs.add(l)
  return () => {
    subs.delete(l)
  }
}

export function routeKey(pathname: string) {
  const p = pathname.replace(/\/+$/, '') || '/'
  if (p.startsWith('/kamar/')) return '/kamar/:slug'
  return p
}
