// Prerender each route to static HTML so the first paint does not wait for JS.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const { render } = await import(path.join(root, 'dist-ssr/entry-server.js'))
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const BASE = 'https://yogik-react-motion.pages.dev'

const routes = [
  { url: '/', out: 'index.html' },
  {
    url: '/proyek',
    out: 'proyek/index.html',
    title: 'Proyek · Yogik Pratama Aprilian (demo React)',
    description: 'Detail proyek Yogik Pratama Aprilian: SantriOnline, situs layanan, plugin open-source hermes-memory-tidy, dan juara 1 lomba SEO 2019.',
  },
]

for (const r of routes) {
  let html = template.replace('<div id="root"></div>', `<div id="root">${render(r.url)}</div>`)
  if (r.title) {
    html = html
      .replace(/<title>.*?<\/title>/, `<title>${r.title}</title>`)
      .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${r.description}"`)
      .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${BASE}${r.url}"`)
      .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${BASE}${r.url}"`)
  }
  const file = path.join(dist, r.out)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  console.log('prerendered', r.url, '->', r.out, html.length, 'bytes')
}
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
