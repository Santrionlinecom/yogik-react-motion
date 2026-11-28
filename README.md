# yogik-react-motion — Embun Arga (hotel fiktif)

Demo **aplikasi pemesanan hotel fiktif** dengan React 19 + Vite + TypeScript + [Motion](https://motion.dev), oleh Yogik Pratama Aprilian.
Semua berjalan di peramban: tidak ada server, tidak ada pembayaran, data (favorit & pesanan demo) hanya di localStorage.

- Live: https://demo-react.santrionline.com/
- Demo Next.js (situs kedai fiktif Lereng Merah): https://demo-next.santrionline.com/

## Fitur
- Pencarian tanggal check-in/out + penghitung tamu/kamar dengan validasi
- Daftar kamar: filter harga, ranjang, fasilitas, "hanya yang tersedia", urutan; animasi layout (`layout` + `AnimatePresence`)
- Detail kamar: galeri geser (scroll-snap, tombol, keyboard), fasilitas, kalender ketersediaan contoh (rentang ditolak bila melewati malam terisi)
- Pemesanan 4 langkah dengan indikator, validasi + fokus ke galat pertama, harga Rupiah (malam × tarif × kamar + pajak contoh 10%)
- Pesanan saya & favorit (localStorage), toast, transisi halaman, nav bawah beranimasi di HP
- **Pemandu "Mode tur developer"**: karakter ilustrasi Yogik menyapa, menjelaskan per bagian/langkah, menunjuk elemen,
  merayakan pesanan; mengukur posisi tombol/kolom/galat lalu pindah pojok atau menyingkir; bisa disembunyikan (pil "Tur"), `aria-live`
- Ilustrasi kamar digambar dengan SVG (bukan foto stok); nilai bintang diberi label "contoh"
- `prefers-reduced-motion` dihormati; semua rute diprerender ke HTML (`scripts/prerender.mjs`), 404 asli untuk rute tak dikenal

## Jalankan
```bash
npm install
npm run dev
npm run build    # tsc + vite build + SSR prerender ke dist/
```

## QA
`scripts/qa.py <BASE>` (Playwright): semua rute di 1366 & 390 px, gerak normal & dikurangi — galat konsol, geser ke samping,
pemandu vs kontrol saat digulir, alur pesan end-to-end, filter, status 404.
