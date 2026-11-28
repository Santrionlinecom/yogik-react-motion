import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { PROJECTS } from '../data'

export default function Projects() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Reveal>
            <p className="kicker">Proyek</p>
            <h1>Detail pekerjaan</h1>
            <p>Ringkasan tiap proyek: apa itu, apa yang saya kerjakan, dan teknologi yang dipakai.</p>
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="wrap">
          {PROJECTS.map((p) => (
            <Reveal as="article" className="project" key={p.slug}>
              <div className="meta">{p.tag}</div>
              <div>
                <h2>{p.title}</h2>
                <p>{p.summary}</p>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                {p.url ? <a href={p.url}>{p.urlLabel} ↗</a> : <span className="meta">{p.urlLabel}</span>}
              </div>
            </Reveal>
          ))}
          <div className="cta-row">
            <Button to="/">← Kembali ke beranda</Button>
          </div>
        </div>
      </section>
    </>
  )
}
