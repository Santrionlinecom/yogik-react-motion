import { Link } from 'react-router-dom'
import { SITE } from '../data'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <p className="foot-brand">Embun Arga</p>
            <p className="foot-disclaimer">
              <strong>Ini aplikasi demo.</strong> Embun Arga adalah merek hotel fiktif. Nama kamar, alamat, harga, ketersediaan, dan
              nilai bintang hanya contoh. Tidak ada pemesanan atau pembayaran sungguhan, dan tidak ada data yang keluar dari peramban Anda:
              favorit dan pesanan demo disimpan di localStorage perangkat ini saja.
            </p>
          </div>
          <div>
            <p className="foot-head">Demo oleh {SITE.author}</p>
            <ul className="foot-links">
              <li><a href={SITE.contact}>masyogik.santrionline.com</a></li>
              <li><a href={SITE.linkedin}>LinkedIn</a></li>
              <li><a href={SITE.repo}>Kode sumber (GitHub)</a></li>
              <li><a href={SITE.otherDemo.url}>{SITE.otherDemo.label}</a></li>
              <li><Link to="/proses">Cara aplikasi ini dibuat</Link></li>
            </ul>
          </div>
        </div>
        <p className="foot-small">Dibuat dengan {SITE.thisDemo}. Ilustrasi kamar digambar dengan kode (SVG), bukan foto.</p>
      </div>
    </footer>
  )
}
