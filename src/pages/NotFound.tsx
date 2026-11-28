import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap page notfound">
      <p className="eyebrow">Galat 404</p>
      <h1>Halaman ini tidak ada</h1>
      <p className="lede-sm">Mungkin tautannya salah ketik, atau kamarnya memang tidak ada di hotel fiktif ini.</p>
      <div className="form-actions">
        <Link className="btn btn-primary" to="/" data-cta>Ke beranda</Link>
        <Link className="btn btn-ghost" to="/kamar">Lihat kamar</Link>
      </div>
    </div>
  )
}
