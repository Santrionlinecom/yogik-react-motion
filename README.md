# yogik-react-motion

Demo portofolio **React (Vite + TypeScript)** dengan animasi [Motion](https://motion.dev) (Framer Motion).

- Live: https://yogik-react-motion.pages.dev/
- Versi Next.js (isi sama, GSAP ScrollTrigger): https://yogik-next-motion.pages.dev/ · [repo](https://github.com/Santrionlinecom/yogik-next-motion)

## Yang didemokan
- Scroll reveal per section (`whileInView`), hero dengan elemen beranimasi
- Transisi halaman antar rute (`react-router` + `AnimatePresence`)
- Menu hamburger seluler dengan animasi buka/tutup, tombol dengan efek hover/tekan
- Hanya `transform` dan `opacity` yang dianimasikan
- `prefers-reduced-motion` dihormati (`MotionConfig reducedMotion="user"` + CSS)
- Rute di-*prerender* ke HTML statis (`scripts/prerender.mjs`) lalu di-hydrate, agar tampilan pertama tidak menunggu JS
- Font sistem (tanpa Google Fonts), `LazyMotion` untuk bundle lebih kecil

## Jalankan
```bash
npm install
npm run dev      # pengembangan
npm run build    # dist/ (build klien + SSR prerender)
```

Dibangun dengan bantuan AI (Claude Code / Codex), ditinjau dan diuji oleh Yogik Pratama Aprilian.
