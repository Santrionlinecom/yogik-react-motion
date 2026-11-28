import type React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import HeroArt from '../components/HeroArt'
import Reveal from '../components/Reveal'
import ScoreBoard from '../components/ScoreBoard'
import { PROJECTS, SITE } from '../data'

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div>
            <p className="eyebrow rise"><span className="dot" aria-hidden="true" />{SITE.city}</p>
            <h1 id="hero-title" className="rise" style={{ '--d': '.08s' } as React.CSSProperties}>
              {SITE.name}
              <span className="soft">{SITE.role}</span>
            </h1>
            <p className="lead rise" style={{ '--d': '.16s' } as React.CSSProperties}>
              Saya membangun situs dan aplikasi web dengan bantuan AI (Claude Code / Codex), lalu meninjau kodenya, mengujinya di HP, dan mengukur kecepatannya sebelum rilis.
            </p>
            <div className="cta-row rise" style={{ '--d': '.24s' } as React.CSSProperties}>
              <Button to="/proyek">Lihat proyek <span className="arrow" aria-hidden="true">→</span></Button>
              <Button href={SITE.otherDemo.url} variant="ghost">{SITE.otherDemo.label}</Button>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="section alt" aria-labelledby="work-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">Karya nyata</p>
            <h2 id="work-title">Yang sudah saya kerjakan</h2>
            <p>Semua tautan di bawah bisa dibuka langsung. Tidak ada klien atau testimoni karangan.</p>
          </Reveal>
          <div className="cards">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.08}>
                <article className="card">
                  <span className="tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  {p.url ? (
                    <a className="more" href={p.url}>{p.urlLabel} <span aria-hidden="true">↗</span></a>
                  ) : (
                    <Link className="more" to="/proyek">Detail <span aria-hidden="true">→</span></Link>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">Cara kerja</p>
            <h2 id="how-title">AI menulis draf, saya yang bertanggung jawab</h2>
          </Reveal>
          <div className="steps">
            {[
              ['Brief jelas', 'Tujuan halaman, isi, dan batasan ditulis dulu sebelum kode dibuat.'],
              ['Bangun dengan AI', 'Claude Code / Codex menyusun komponen; saya membaca dan merapikan hasilnya.'],
              ['Uji dan ukur', 'Dicek di lebar HP 390 px, keyboard, gerak dikurangi, lalu diukur dengan Lighthouse.'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1}>
                <div className="step">
                  <b>{i + 1}</b>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="perf-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="kicker">Performa</p>
            <h2 id="perf-title">Skor Lighthouse demo ini</h2>
            <p>Font sistem, tanpa gambar berat, animasi hanya memakai transform dan opacity.</p>
          </Reveal>
          <Reveal><ScoreBoard /></Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="next-title">
        <div className="wrap">
          <Reveal>
            <div className="callout">
              <div>
                <h2 id="next-title">Lihat juga versi Next.js</h2>
                <p>Versi Next.js berupa situs klien contoh (kedai fiktif di Batu) dengan pemandu tur interaktif, GSAP ScrollTrigger, dan Motion.</p>
              </div>
              <div className="cta-row" style={{ marginTop: 0 }}>
                <Button href={SITE.otherDemo.url}>Buka demo Next.js <span className="arrow" aria-hidden="true">→</span></Button>
                <Button href={SITE.repo} variant="ghost">Kode React</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
