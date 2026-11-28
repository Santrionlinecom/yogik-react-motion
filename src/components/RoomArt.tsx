import type { Room, Scene } from '../data'

// Ilustrasi kamar buatan kode (SVG), bukan foto. Warna mengikuti palet tiap kamar.
type Props = { room: Room; scene: Scene; className?: string; label?: boolean }

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16)
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c + (amt > 0 ? (255 - c) * amt : c * amt))))
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255)
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`
}

function Mountains({ sky, mtn, night }: { sky: string; mtn: string; night?: boolean }) {
  return (
    <g>
      <rect width="400" height="260" fill={night ? '#1d2550' : sky} />
      {night ? (
        <g fill="#fff">
          {[[40, 30], [90, 60], [150, 24], [210, 52], [260, 20], [320, 44], [370, 70], [120, 90], [300, 90]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.1} opacity={0.9} />
          ))}
          <circle cx="330" cy="58" r="16" fill="#f4efd8" />
        </g>
      ) : (
        <circle cx="300" cy="72" r="24" fill={shade(sky, -0.08)} opacity="0.9" />
      )}
      <path d="M0 170 L70 96 L120 140 L190 70 L270 150 L330 104 L400 150 L400 260 L0 260Z" fill={night ? '#2d376b' : shade(mtn, 0.25)} />
      <path d="M0 200 L60 150 L130 190 L210 128 L300 196 L360 160 L400 186 L400 260 L0 260Z" fill={night ? '#38427a' : mtn} />
      <path d="M0 226 C80 206 150 236 230 214 C300 196 350 222 400 210 L400 260 L0 260Z" fill={night ? '#424d88' : shade(mtn, -0.18)} />
      {!night && <path d="M30 150 C90 140 150 160 220 146 C280 136 330 150 390 140" stroke="#fff" strokeOpacity=".55" strokeWidth="10" fill="none" strokeLinecap="round" />}
    </g>
  )
}

function Bed({ accent, twin }: { accent: string; twin?: boolean }) {
  const one = (x: number, w: number) => (
    <g>
      <rect x={x} y="150" width={w} height="16" rx="5" fill={shade(accent, -0.25)} />
      <rect x={x + 4} y="128" width={w - 8} height="30" rx="10" fill="#fff" />
      <rect x={x + 4} y="146" width={w - 8} height="34" rx="8" fill={shade(accent, 0.55)} />
      <rect x={x + 10} y="118" width={(w - 30) / 2} height="20" rx="8" fill="#f7f7f5" />
      <rect x={x + 20 + (w - 30) / 2} y="118" width={(w - 30) / 2} height="20" rx="8" fill="#f7f7f5" />
      <rect x={x} y="178" width="6" height="22" fill={shade(accent, -0.35)} />
      <rect x={x + w - 6} y="178" width="6" height="22" fill={shade(accent, -0.35)} />
    </g>
  )
  return (
    <g>
      <rect width="400" height="260" fill="#f3f1ec" />
      <rect y="196" width="400" height="64" fill="#e4ddd0" />
      <rect x="60" y="34" width="120" height="70" rx="6" fill={shade(accent, 0.75)} stroke="#fff" strokeWidth="6" />
      <path d="M66 98 L104 64 L128 84 L150 66 L176 98Z" fill={shade(accent, 0.35)} />
      <rect x="250" y="40" width="10" height="60" fill="#c9c1b2" />
      <path d="M232 40 h46 l-10 -22 h-26z" fill="#f2d48d" />
      <circle cx="255" cy="30" r="30" fill="#f6dc9b" opacity=".25" />
      {twin ? (
        <>
          {one(70, 110)}
          {one(220, 110)}
          <rect x="187" y="150" width="26" height="40" rx="4" fill={shade(accent, -0.1)} />
        </>
      ) : (
        <>
          <rect x="96" y="96" width="208" height="40" rx="10" fill={shade(accent, -0.2)} />
          {one(100, 200)}
          <rect x="316" y="154" width="34" height="42" rx="4" fill={shade(accent, -0.1)} />
          <rect x="50" y="154" width="34" height="42" rx="4" fill={shade(accent, -0.1)} />
        </>
      )}
    </g>
  )
}

function WindowScene({ room }: { room: Room }) {
  const [sky, mtn, accent] = room.palette
  return (
    <g>
      <rect width="400" height="260" fill="#efece5" />
      <svg x="70" y="26" width="260" height="170" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
        <Mountains sky={sky} mtn={mtn} />
      </svg>
      <rect x="70" y="26" width="260" height="170" fill="none" stroke="#fff" strokeWidth="10" />
      <path d="M200 26 V196 M70 111 H330" stroke="#fff" strokeWidth="6" />
      <path d="M40 18 C70 80 60 160 72 204 L40 204Z" fill={shade(accent, 0.3)} />
      <path d="M360 18 C330 80 340 160 328 204 L360 204Z" fill={shade(accent, 0.3)} />
      <rect y="204" width="400" height="56" fill="#ddd5c6" />
      <rect x="140" y="214" width="120" height="12" rx="6" fill={shade(accent, -0.1)} />
      <circle cx="268" cy="196" r="10" fill="#fff" />
      <rect x="262" y="196" width="12" height="20" rx="3" fill="#fff" />
    </g>
  )
}

function Balcony({ room }: { room: Room }) {
  const [sky, mtn, accent] = room.palette
  return (
    <g>
      <Mountains sky={sky} mtn={mtn} />
      <rect y="200" width="400" height="60" fill={shade(accent, -0.3)} />
      <g stroke="#fff" strokeOpacity=".9" strokeWidth="4">
        <path d="M0 170 H400" />
        {Array.from({ length: 21 }, (_, i) => (
          <path key={i} d={`M${i * 20} 170 V200`} />
        ))}
      </g>
      <rect x="60" y="206" width="70" height="10" rx="5" fill="#fff" opacity=".85" />
      <path d="M262 210 h40 l-6 30 h-28z" fill="#f4efe6" />
      <path d="M282 208 c-4 -14 4 -22 0 -32" stroke="#fff" strokeWidth="2" fill="none" opacity=".7" />
    </g>
  )
}

function Bath({ room }: { room: Room }) {
  const accent = room.palette[2]
  return (
    <g>
      <rect width="400" height="260" fill="#eef2f1" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${i * 50} 0 V190`} stroke="#dfe6e4" strokeWidth="2" />
      ))}
      <path d="M0 95 H400" stroke="#dfe6e4" strokeWidth="2" />
      <rect y="190" width="400" height="70" fill="#d9dfdc" />
      <rect x="250" y="40" width="96" height="70" rx="10" fill={shade(accent, 0.7)} stroke="#fff" strokeWidth="5" />
      <path d="M70 150 h220 a10 10 0 0 1 10 10 v8 a40 40 0 0 1 -40 40 h-160 a40 40 0 0 1 -40 -40 v-8 a10 10 0 0 1 10 -10z" fill="#fff" stroke={shade(accent, 0.4)} strokeWidth="3" />
      <rect x="74" y="146" width="212" height="12" rx="6" fill={shade(accent, 0.55)} />
      <path d="M90 140 V110 a14 14 0 0 1 28 0" stroke="#9aa5a3" strokeWidth="5" fill="none" strokeLinecap="round" />
      {[120, 150, 180].map((x, i) => (
        <path key={x} d={`M${x} 136 c-6 -10 6 -16 0 -28`} stroke="#fff" strokeWidth="3" fill="none" opacity={0.8 - i * 0.15} />
      ))}
      <rect x="320" y="160" width="40" height="46" rx="6" fill={shade(accent, 0.2)} />
    </g>
  )
}

function Garden({ room }: { room: Room }) {
  const [sky, mtn, accent] = room.palette
  return (
    <g>
      <Mountains sky={sky} mtn={mtn} />
      <rect y="206" width="400" height="54" fill={shade(accent, 0.2)} />
      {[40, 110, 180, 250, 320, 380].map((x, i) => (
        <g key={x}>
          <rect x={x - 3} y={170 + (i % 2) * 8} width="6" height="40" fill="#6b4f35" />
          <circle cx={x} cy={160 + (i % 2) * 8} r="22" fill={shade(accent, -0.05 * (i % 3))} />
          <circle cx={x - 8} cy={154 + (i % 2) * 8} r="3.5" fill="#d4574a" />
          <circle cx={x + 9} cy={166 + (i % 2) * 8} r="3.5" fill="#d4574a" />
        </g>
      ))}
      <path d="M0 240 C120 224 260 250 400 232" stroke="#fff" strokeOpacity=".6" strokeWidth="8" fill="none" />
    </g>
  )
}

function Night({ room }: { room: Room }) {
  const accent = room.palette[2]
  return (
    <g>
      <rect width="400" height="260" fill="#ecebf2" />
      <path d="M0 0 H400 V40 L200 0Z" fill="#dcdbe7" />
      <g transform="translate(90 18) skewX(-8)">
        <svg width="220" height="120" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
          <Mountains sky="#000" mtn="#000" night />
        </svg>
        <rect width="220" height="120" fill="none" stroke="#fff" strokeWidth="8" />
        <path d="M110 0 V120" stroke="#fff" strokeWidth="5" />
      </g>
      <rect y="196" width="400" height="64" fill="#d6d3e0" />
      <rect x="110" y="150" width="180" height="14" rx="5" fill={shade(accent, -0.2)} />
      <rect x="114" y="136" width="172" height="40" rx="10" fill={shade(accent, 0.55)} />
      <rect x="126" y="124" width="70" height="20" rx="8" fill="#fff" />
      <rect x="204" y="124" width="70" height="20" rx="8" fill="#fff" />
    </g>
  )
}

export default function RoomArt({ room, scene, className, label = true }: Props) {
  const [sky, mtn, accent] = room.palette
  return (
    <div className={`art ${className ?? ''}`}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Ilustrasi ${room.name}`}>
        {scene === 'ranjang' && <Bed accent={accent} twin={room.bed === 'Twin'} />}
        {scene === 'jendela' && <WindowScene room={room} />}
        {scene === 'balkon' && <Balcony room={room} />}
        {scene === 'mandi' && <Bath room={room} />}
        {scene === 'kebun' && <Garden room={room} />}
        {scene === 'malam' && <Night room={room} />}
        {!['ranjang', 'jendela', 'balkon', 'mandi', 'kebun', 'malam'].includes(scene) && <Mountains sky={sky} mtn={mtn} />}
      </svg>
      {label && <span className="art-tag">ilustrasi</span>}
    </div>
  )
}
