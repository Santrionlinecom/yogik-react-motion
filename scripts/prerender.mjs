// Prerender tiap rute ke HTML statis supaya tampilan pertama tidak menunggu JS.
// /kamar -> kamar.html (Cloudflare Pages menyajikannya di /kamar tanpa garis miring akhir).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const { render, metaFor, PRERENDER_ROUTES } = await import(path.join(root, 'dist-ssr/entry-server.js'))
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const BASE = 'https://demo-react.santrionline.com'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(url, canonical) {
  const meta = metaFor(url)
  let html = template.replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`)
  html = html
    .replace(/<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(meta.description)}"`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(meta.title)}"`)
    .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(meta.description)}"`)
  if (canonical) {
    html = html
      .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${BASE}${url}"`)
      .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${BASE}${url}"`)
  } else {
    html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, '<meta name="robots" content="noindex" />')
  }
  return html
}

const write = (out, html) => {
  const file = path.join(dist, out)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  console.log('prerendered', out, html.length, 'bytes')
}

for (const url of PRERENDER_ROUTES) {
  write(url === '/' ? 'index.html' : `${url.slice(1)}.html`, page(url, true))
}
write('404.html', page('/tidak-ada-halaman-ini', false))

const urls = PRERENDER_ROUTES.filter((u) => !['/pesan', '/pesanan', '/favorit'].includes(u))
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${BASE}${u}</loc></url>`).join('\n')}\n</urlset>\n`,
)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
