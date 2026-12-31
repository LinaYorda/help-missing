import { readdirSync, writeFileSync } from 'node:fs'
import { SITE_URL } from '../src/constants.js'

const distDir = 'dist'

const htmlFiles = readdirSync(distDir, { recursive: true }).filter(
  (file) => file.endsWith('.html') && file !== '404.html',
)

const urls = htmlFiles.map((file) => {
  if (file === 'index.html') return '/'
  const path = file.replace(/\.html$/, '').replace(/\/index$/, '')
  return `/${path}`
})

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')}
</urlset>
`

writeFileSync(`${distDir}/sitemap.xml`, xml)
