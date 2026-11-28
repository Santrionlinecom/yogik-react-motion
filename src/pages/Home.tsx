import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { ROOMS } from '../data'
import SearchBar from '../components/SearchBar'
import RoomCard from '../components/RoomCard'
import { Reveal } from '../components/Motion'
import Icon, { type IconName } from '../components/Icon'

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'pool', title: 'Kolam air hangat', text: 'Buka pukul 06.00–21.00. Cocok setelah seharian di udara dingin Batu.' },
  { icon: 'cup', title: 'Sarapan lokal', text: 'Nasi pecel, roti bakar, dan jus apel dari kebun belakang (di kamar tertentu).' },
  { icon: 'flame', title: 'Pemanas ruangan', text: 'Semua kamar punya pemanas, karena malam di lereng bisa turun ke 16 °C.' },
  { icon: 'wifi', title: 'Wi-Fi di semua kamar', text: 'Cukup untuk rapat video. Meja kerja ada di beberapa tipe kamar.' },
]

function HeroScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const far = useTransform(scrollYProgress, [0, 1], [0, 30])
  const near = useTransform(scrollYProgress, [0, 1], [0, 70])
  const sun = useTransform(scrollYProgress, [0, 1], [0, 50])
  return (
    <div className="hero-scene" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9efe9" />
            <stop offset="1" stopColor="#f6f3ea" />
          </linearGradient>
        </defs>
        <rect width="600" height="300" fill="url(#sky)" />
        <m.g style={{ y: sun }}>
          <circle cx="455" cy="92" r="34" fill="#f4cf86" />
        </m.g>
        <m.g style={{ y: far }}>
          <path d="M0 210 L90 120 L150 165 L250 70 L350 170 L430 110 L520 170 L600 130 L600 300 L0 300Z" fill="#a9cbc3" />
        </m.g>
        <m.g style={{ y: near }}>
          <path d="M0 240 L80 190 L170 232 L270 160 L380 236 L470 196 L600 236 L600 300 L0 300Z" fill="#5f9c8f" />
          <path d="M0 270 C120 246 230 280 340 258 C440 240 520 266 600 254 L600 300 L0 300Z" fill="#0d6b5e" />
          <g fill="#0a574c">
            {[60, 96, 520, 556].map((x) => (
              <path key={x} d={`M${x} 262 l12 -34 l12 34z`} />
            ))}
          </g>
          <g transform="translate(170 226)">
            <rect x="-38" y="0" width="76" height="40" fill="#fff" />
            <path d="M-46 2 L0 -26 L46 2Z" fill="#a4462a" />
            <rect x="-26" y="12" width="14" height="12" fill="#f4cf86" />
            <rect x="12" y="12" width="14" height="12" fill="#f4cf86" />
            <rect x="-6" y="18" width="12" height="22" fill="#0d6b5e" />
          </g>
        </m.g>
        <path d="M0 150 C120 136 220 160 330 146 C430 132 520 150 600 140" stroke="#fff" strokeOpacity=".7" strokeWidth="14" fill="none" strokeLinecap="round" />
      </svg>
      <span className="art-tag">ilustrasi</span>
    </div>
  )
}

export default function Home() {
  const featured = [ROOMS[2], ROOMS[3], ROOMS[5]]
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Hotel fiktif · aplikasi demo</p>
            <h1>Menginap di antara kabut dan kebun apel</h1>
            <p className="lede">Pilih tanggal, bandingkan kamar, lalu coba alur pemesanan sampai selesai. Semuanya berjalan di peramban Anda, tanpa pembayaran sungguhan.</p>
            <SearchBar />
            <ul className="trust" aria-label="Catatan demo">
              <li><Icon name="info" size={16} /> Harga & ketersediaan contoh</li>
              <li><Icon name="check" size={16} /> Data tidak keluar dari perangkat</li>
            </ul>
          </div>
          <HeroScene />
        </div>
      </section>

      <section className="section" data-guide="kamar" aria-labelledby="kamar-unggulan">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Kamar pilihan</p>
              <h2 id="kamar-unggulan">Tiga kamar yang paling sering dicoba</h2>
            </div>
            <Link className="btn btn-ghost" to="/kamar">Semua kamar <Icon name="arrowR" size={18} /></Link>
          </div>
          <ul className="room-grid">
            {featured.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={i * 0.08}>
                <RoomCard room={r} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tint" data-guide="fasilitas" aria-labelledby="fasilitas">
        <div className="wrap">
          <p className="eyebrow">Fasilitas</p>
          <h2 id="fasilitas">Yang ada di Embun Arga</h2>
          <ul className="feat-grid">
            {FEATURES.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.06} className="feat">
                <span className="feat-icon"><Icon name={f.icon} size={22} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="cara-pesan">
        <div className="wrap">
          <p className="eyebrow">Alur demo</p>
          <h2 id="cara-pesan">Empat langkah, bisa dicoba sekarang</h2>
          <ol className="steps-row">
            {['Pilih tanggal dan jumlah tamu', 'Bandingkan kamar dengan filter', 'Isi data tamu (contoh saja)', 'Konfirmasi demo dan lihat di Pesanan saya'].map((t, i) => (
              <Reveal as="li" key={t} delay={i * 0.06}>
                <span className="step-num">{i + 1}</span>
                <p>{t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tint" data-guide="lokasi" aria-labelledby="lokasi">
        <div className="wrap loc-grid">
          <div>
            <p className="eyebrow">Lokasi (fiktif)</p>
            <h2 id="lokasi">Lereng barat Batu, 20 menit dari alun-alun</h2>
            <p>Alamat contoh: Jl. Embun Pagi No. 7, Batu, Jawa Timur. Alamat ini tidak ada; hotel ini hanya isi demo untuk menunjukkan alur aplikasi pemesanan.</p>
            <ul className="plain-list">
              <li><Icon name="pin" size={18} /> Check-in 14.00 · check-out 12.00</li>
              <li><Icon name="info" size={18} /> Harga sudah per kamar per malam, belum termasuk pajak contoh 10%</li>
            </ul>
          </div>
          <Reveal className="cta-card">
            <h3>Siap mencoba alurnya?</h3>
            <p>Pilih satu kamar, isi data contoh, lalu tekan “Konfirmasi demo”. Pemandu akan menjelaskan tiap langkah.</p>
            <Link className="btn btn-primary" to="/kamar" data-cta>Lihat semua kamar</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
