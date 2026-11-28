import { SITE } from '../data'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <p><strong>{SITE.name}</strong> · {SITE.role} · {SITE.city}</p>
          <p>Demo ini: {SITE.thisDemo}. Dibangun dengan bantuan AI (Claude Code / Codex), ditinjau dan diuji sendiri oleh saya.</p>
          <p>Animasi menghormati pengaturan <code>prefers-reduced-motion</code>: bila perangkat meminta gerak dikurangi, animasi geser dan putar dimatikan.</p>
        </div>
        <div className="foot-links">
          <a href={SITE.repo}>Kode demo ini</a>
          <a href={SITE.otherDemo.url}>{SITE.otherDemo.label}</a>
          <a href={SITE.otherRepo}>Kode demo Next.js</a>
          <a href={SITE.contact}>Kontak</a>
        </div>
      </div>
    </footer>
  )
}
