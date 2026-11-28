export const SITE = {
  name: 'Yogik Pratama Aprilian',
  role: 'Web developer berbantuan AI',
  city: 'Batu, Jawa Timur',
  thisDemo: 'React (Vite + TypeScript) + Motion',
  repo: 'https://github.com/Santrionlinecom/yogik-react-motion',
  otherDemo: { label: 'Demo Next.js', url: 'https://yogik-next-motion.pages.dev/' },
  otherRepo: 'https://github.com/Santrionlinecom/yogik-next-motion',
  contact: 'https://masyogik.santrionline.com/',
}

export type Project = {
  slug: string
  title: string
  tag: string
  summary: string
  url: string
  urlLabel: string
  points: string[]
  stack: string[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'santrionline',
    title: 'SantriOnline',
    tag: 'Platform pendidikan',
    summary: 'Platform pendidikan Islam: kitab, kursus, dan kegiatan santri dalam satu aplikasi web.',
    url: 'https://app.santrionline.com/',
    urlLabel: 'app.santrionline.com',
    points: [
      'Aplikasi web penuh dengan akun pengguna, konten belajar, dan dasbor.',
      'Dikerjakan bertahap: tiap perubahan lewat cabang, pemeriksaan otomatis, lalu rilis.',
      'Tampilan diuji di lebar layar HP (390 px) sebelum rilis.',
    ],
    stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS'],
  },
  {
    slug: 'masyogik',
    title: 'Situs layanan Mas Yogik',
    tag: 'Situs layanan',
    summary: 'Situs profil dan layanan jasa pembuatan web: daftar layanan, demo, dan formulir kontak.',
    url: 'https://masyogik.santrionline.com/',
    urlLabel: 'masyogik.santrionline.com',
    points: [
      'Halaman ringan tanpa framework berat agar cepat dibuka di jaringan seluler.',
      'Formulir kontak dengan penyaring spam sederhana.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    slug: 'memory-tidy',
    title: 'hermes-memory-tidy',
    tag: 'Open source',
    summary: 'Plugin komunitas untuk Hermes Agent: menemukan catatan memori yang berulang dan merapikannya tanpa menghilangkan fakta.',
    url: 'https://github.com/Santrionlinecom/hermes-memory-tidy',
    urlLabel: 'GitHub: hermes-memory-tidy',
    points: [
      'Ditulis dalam Python tanpa dependensi pihak ketiga, lisensi MIT.',
      'Dilengkapi tes otomatis dan dokumentasi cara kerja serta batasannya.',
    ],
    stack: ['Python', 'Plugin', 'MIT'],
  },
  {
    slug: 'seo-2019',
    title: 'Juara 1 Lomba SEO 2019',
    tag: 'Prestasi',
    summary: 'Juara 1 lomba SEO yang diadakan Pusdiklat Pemendagri (lembaga pelatihan swasta) pada 2019, dengan artikel di jagoanbranding.com.',
    url: '',
    urlLabel: 'jagoanbranding.com',
    points: [
      'Menulis dan mengoptimalkan artikel agar naik di hasil pencarian untuk kata kunci lomba.',
      'Dari sini saya terbiasa memperhatikan judul, struktur heading, dan kecepatan halaman.',
    ],
    stack: ['SEO', 'Penulisan konten'],
  },
]

export type Scores = { performance: number; accessibility: number; bestPractices: number; seo: number }

// Diisi setelah pengukuran nyata (lihat bagian Performa).
export const MEASURED: { tool: string; date: string; mobile: Scores | null; desktop: Scores | null } = {
  tool: 'PageSpeed Insights (pagespeed.web.dev)',
  date: '28 November 2026',
  mobile: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
  desktop: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
}
