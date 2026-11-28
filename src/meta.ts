import { getRoom, ROOMS, rupiah } from './data'

const SUFFIX = 'Embun Arga (hotel fiktif) · demo React oleh Yogik'

export type Meta = { title: string; description: string }

export function metaFor(pathname: string): Meta {
  const p = pathname.replace(/\/+$/, '') || '/'
  if (p === '/')
    return {
      title: `Embun Arga · aplikasi pemesanan hotel fiktif (demo React oleh Yogik)`,
      description:
        'Demo aplikasi pemesanan hotel fiktif di Batu: cari tanggal, filter kamar, kalender ketersediaan, dan alur pesan 4 langkah. Dibuat dengan React, Vite, dan Motion oleh Yogik Pratama Aprilian.',
    }
  if (p === '/kamar')
    return { title: `Pilih kamar · ${SUFFIX}`, description: 'Daftar kamar hotel fiktif Embun Arga dengan filter harga, jenis ranjang, fasilitas, dan urutan. Harga contoh, tanpa pembayaran.' }
  if (p.startsWith('/kamar/')) {
    const r = getRoom(p.slice(7))
    if (r)
      return {
        title: `${r.name} · ${SUFFIX}`,
        description: `${r.name}: ${r.short} Ranjang ${r.bed}, maks. ${r.capacity} tamu, ${rupiah(r.price)} per malam (harga contoh). Demo, tanpa pemesanan sungguhan.`,
      }
  }
  if (p === '/pesan') return { title: `Pesan kamar · ${SUFFIX}`, description: 'Alur pemesanan demo 4 langkah: kamar & tanggal, data tamu, ringkasan, konfirmasi. Tidak ada pembayaran.' }
  if (p === '/pesanan') return { title: `Pesanan saya · ${SUFFIX}`, description: 'Pesanan demo yang tersimpan di peramban Anda (localStorage). Tidak ada akun atau server.' }
  if (p === '/favorit') return { title: `Kamar favorit · ${SUFFIX}`, description: 'Kamar favorit yang Anda simpan di peramban ini.' }
  if (p === '/proses') return { title: `Cara dibuat · ${SUFFIX}`, description: 'Proses pembuatan demo ini: brief, draf kode dengan AI, review, uji di HP, dan skor PageSpeed terukur.' }
  return { title: `Halaman tidak ditemukan · ${SUFFIX}`, description: 'Halaman tidak ditemukan.' }
}

export const PRERENDER_ROUTES = ['/', '/kamar', ...ROOMS.map((r) => `/kamar/${r.slug}`), '/pesan', '/pesanan', '/favorit', '/proses']
