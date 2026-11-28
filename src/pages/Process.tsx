import { MEASURED, SITE, type Scores } from '../data'
import { Reveal } from '../components/Motion'

const STEPS = [
  { t: 'Brief dan batasan', d: 'Saya tulis dulu apa yang harus ada: alur pesan 4 langkah, filter, kalender, favorit, pemandu, dukungan gerak dikurangi, dan target PageSpeed. Juga yang tidak boleh: foto stok tanpa lisensi jelas dan klaim ulasan palsu.' },
  { t: 'Draf kode dengan AI', d: 'AI (asisten coding) membantu menulis draf komponen React, validasi formulir, dan ilustrasi SVG. Struktur data, nama rute, dan teks saya tentukan sendiri.' },
  { t: 'Baca dan rapikan', d: 'Setiap file saya baca: logika harga (malam × tarif × kamar + pajak contoh), aturan tanggal, fokus keyboard, dan label pembaca layar. Bagian yang berlebihan saya buang.' },
  { t: 'Uji di HP dan desktop', d: 'Playwright membuka semua rute di lebar 390 px dan 1366 px, dengan gerak normal dan gerak dikurangi: cek galat konsol, geser ke samping, alur pesan sampai selesai, dan memastikan pemandu tidak menutupi tombol atau kolom isian.' },
  { t: 'Ukur setelah live', d: 'Skor diambil dari PageSpeed Insights pada alamat yang sudah live, bukan dari laptop. Kalau di bawah target, saya perbaiki dulu baru diukur ulang.' },
]

const LABELS: [keyof Scores, string][] = [
  ['performance', 'Performa'],
  ['accessibility', 'Aksesibilitas'],
  ['bestPractices', 'Praktik terbaik'],
  ['seo', 'SEO'],
]

function Gauges({ s }: { s: Scores }) {
  return (
    <div className="gauges">
      {LABELS.map(([k, label]) => (
        <div className="gauge" key={k}>
          <strong className={s[k] >= 90 ? '' : 'mid'}>{s[k]}</strong>
          {label}
        </div>
      ))}
    </div>
  )
}

export default function Process() {
  return (
    <div className="wrap page narrow">
      <header className="page-head" data-guide="head">
        <p className="eyebrow">Di balik demo</p>
        <h1>Cara aplikasi ini dibuat</h1>
        <p className="lede-sm">
          Demo oleh {SITE.author}, web developer berbantuan AI dari Batu. Dibangun dengan {SITE.thisDemo}, diprerender ke HTML statis, dan
          dipasang di Cloudflare Pages.
        </p>
      </header>

      <section aria-labelledby="langkah" data-guide="langkah">
        <h2 id="langkah" className="h-sm">Langkah kerja</h2>
        <ol className="timeline">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.05}>
              <span className="tl-num">{i + 1}</span>
              <div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="gerak" className="prose">
        <h2 id="gerak" className="h-sm">Gerak yang dipakai, dan alasannya</h2>
        <ul>
          <li><strong>Transisi halaman</strong> pendek (0,3 detik) supaya perpindahan terasa tanpa membuat menunggu.</li>
          <li><strong>Animasi layout</strong> di daftar kamar: saat filter berubah, kartu bergeser ke posisi baru sehingga mata bisa mengikuti.</li>
          <li><strong>Parallax ringan</strong> di ilustrasi beranda, hanya transform, dan mati bila perangkat meminta gerak dikurangi.</li>
          <li><strong>Mikro-interaksi</strong> pada tombol favorit, penghitung tamu, dan notifikasi, agar setiap ketukan terasa diterima.</li>
          <li><strong>Pemandu</strong> muncul setelah halaman tenang (tidak membebani muatan awal), bisa disembunyikan, dan bisa dipakai dengan keyboard.</li>
        </ul>
      </section>

      <section aria-labelledby="skor" data-guide="skor">
        <h2 id="skor" className="h-sm">Skor PageSpeed terukur</h2>
        {MEASURED.date && MEASURED.pages.length ? (
          <>
            <div className="scores">
              {MEASURED.pages.map((p) => (
                <div className="score-card" key={p.url}>
                  <h3>{p.page}</h3>
                  <p className="muted small">Mobile</p>
                  <Gauges s={p.mobile} />
                  <p className="muted small">Desktop</p>
                  <Gauges s={p.desktop} />
                </div>
              ))}
            </div>
            <p className="note">
              Diukur dengan {MEASURED.tool} pada {MEASURED.date} di alamat live (versi sebelum teks skor ini ditambahkan). Ini data lab
              (simulasi perangkat), bukan data pengunjung nyata, dan bisa bergeser beberapa poin antar pengukuran: pengukuran sebelumnya pada
              hari yang sama memberi beranda mobile 100 dan halaman pemesanan mobile 92 (lalu saya perbaiki pergeseran tata letak pemandu).
            </p>
          </>
        ) : (
          <p className="note">Skor belum diukur untuk versi ini.</p>
        )}
      </section>

      <section aria-labelledby="kredit" className="credit" data-guide="kredit">
        <h2 id="kredit" className="h-sm">Kredit dan tautan</h2>
        <p>Demo oleh {SITE.author}. Karakter pemandu adalah ilustrasi diri saya sendiri.</p>
        <ul className="link-list">
          <li><a href={SITE.contact}>masyogik.santrionline.com</a></li>
          <li><a href={SITE.linkedin}>linkedin.com/in/yogik-pratama</a></li>
          <li><a href={SITE.repo}>Kode sumber di GitHub</a></li>
          <li><a href={SITE.otherDemo.url}>{SITE.otherDemo.label}: situs kedai fiktif Lereng Merah</a></li>
        </ul>
      </section>
    </div>
  )
}
