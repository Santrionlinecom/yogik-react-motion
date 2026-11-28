import type { SVGProps } from 'react'

// Ikon garis sederhana (24×24), mengikuti warna teks.
const P: Record<string, string> = {
  home: 'M3 11 12 4l9 7M5 10v10h5v-6h4v6h5V10',
  bed: 'M3 18v-8m0 4h18v4m0-4v-2a3 3 0 0 0-3-3h-7v5M7 12.5a1.5 1.5 0 1 0 0-.01',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  spark: 'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
  cal: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 3v4m8-4v4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0',
  door: 'M6 21V4h12v17M3 21h18M14 12h.01',
  chevL: 'm15 6-6 6 6 6',
  chevR: 'm9 6 6 6-6 6',
  check: 'm5 12 5 5 9-10',
  minus: 'M6 12h12',
  plus: 'M12 6v12M6 12h12',
  x: 'M6 6l12 12M18 6 6 18',
  wifi: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01',
  cup: 'M5 8h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5zM16 9h2a2 2 0 0 1 0 4h-2M8 3v2m3-2v2',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  bath: 'M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0M7 20l-1 2m12-2 1 2',
  flame: 'M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 3-3 6-1-1-2-2-2-4-2 2-3 5-3 8a6 6 0 0 0 6 6Z',
  pot: 'M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM2 10h2m16 0h2M9 6c0-1 1-1 1-2m4 2c0-1 1-1 1-2',
  family: 'M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm8 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3 21v-5a5 5 0 0 1 10 0v5m1 0v-3a3.5 3.5 0 0 1 7 0v3',
  pool: 'M2 18c2 0 2-1.5 5-1.5S10 18 12 18s2-1.5 5-1.5 3 1.5 5 1.5M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8',
  desk: 'M3 9h18M5 9v11m14-11v11M9 9v4h6V9',
  pin: 'M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-6v-5m0-3h.01',
  sort: 'M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3',
  filter: 'M4 5h16l-6 8v6l-4-2v-4z',
  arrowR: 'M5 12h14m-6-6 6 6-6 6',
  code: 'm8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14',
  chevD: 'm6 9 6 6 6-6',
  trash: 'M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13',
}

export type IconName = keyof typeof P

export default function Icon({ name, size = 20, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
      <path d={P[name]} />
    </svg>
  )
}

export const FAC_ICON: Record<string, IconName> = {
  wifi: 'wifi', sarapan: 'cup', balkon: 'sun', bathtub: 'bath', pemanas: 'flame', dapur: 'pot', keluarga: 'family', kolam: 'pool', kerja: 'desk',
}
