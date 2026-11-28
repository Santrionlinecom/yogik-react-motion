import { Link } from 'react-router-dom'
import { FACILITIES, rupiah, type Room } from '../data'
import RoomArt from './RoomArt'
import FavButton from './FavButton'
import Icon, { FAC_ICON } from './Icon'

type Props = { room: Room; status?: 'free' | 'full' | 'small' | null; headingLevel?: 'h2' | 'h3' }

export default function RoomCard({ room, status, headingLevel = 'h3' }: Props) {
  const H = headingLevel
  return (
    <article className="room-card">
      <div className="room-media">
        <RoomArt room={room} scene={room.scenes[0]} />
        <FavButton room={room} />
        {status === 'full' && <span className="badge badge-full">Penuh di tanggal ini</span>}
        {status === 'small' && <span className="badge badge-warn">Kurang untuk jumlah tamu</span>}
        {status === 'free' && <span className="badge badge-free">Tersedia</span>}
      </div>
      <div className="room-body">
        <div className="room-top">
          <H className="room-name">
            <Link to={`/kamar/${room.slug}`}>{room.name}</Link>
          </H>
          <span className="rating" title="Nilai contoh, bukan ulasan tamu sungguhan">
            ★ {room.rating.toFixed(1).replace('.', ',')} <small>contoh</small>
          </span>
        </div>
        <p className="room-meta">
          {room.bed} · {room.capacity} tamu · {room.size} m² · {room.view}
        </p>
        <ul className="fac-mini" aria-label="Fasilitas utama">
          {room.facilities.slice(0, 4).map((f) => (
            <li key={f}>
              <Icon name={FAC_ICON[f]} size={16} />
              {FACILITIES[f]}
            </li>
          ))}
        </ul>
        <div className="room-foot">
          <p className="price">
            <strong>{rupiah(room.price)}</strong> <span>/ malam</span>
          </p>
          <Link className="btn btn-ghost btn-sm" to={`/kamar/${room.slug}`} aria-label={`Lihat detail ${room.name}`}>
            Detail <Icon name="arrowR" size={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}
