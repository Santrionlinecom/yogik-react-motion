import { MEASURED, type Scores } from '../data'

const LABELS: [keyof Scores, string][] = [
  ['performance', 'Performa'],
  ['accessibility', 'Aksesibilitas'],
  ['bestPractices', 'Praktik terbaik'],
  ['seo', 'SEO'],
]

function Row({ title, s }: { title: string; s: Scores | null }) {
  return (
    <div className="score-card">
      <h3>{title}</h3>
      <div className="gauges">
        {LABELS.map(([k, label]) => {
          const v = s ? s[k] : null
          const cls = v == null ? 'na' : v >= 90 ? '' : 'mid'
          return (
            <div className="gauge" key={k}>
              <strong className={cls}>{v ?? '–'}</strong>
              {label}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function ScoreBoard() {
  return (
    <>
      <div className="scores">
        <Row title="Mobile" s={MEASURED.mobile} />
        <Row title="Desktop" s={MEASURED.desktop} />
      </div>
      <p className="note">
        {MEASURED.date
          ? `Skor Lighthouse halaman beranda demo ini, diukur dengan ${MEASURED.tool} pada ${MEASURED.date}. Ini data lab (simulasi perangkat), bukan data pengunjung nyata, dan bisa bergeser beberapa poin antar pengukuran.`
          : 'Skor belum diukur.'}
      </p>
    </>
  )
}
