import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { SITE_URL, paginas } from './og/paginas.mjs'

const escaparAtributo = (t) =>
  t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Los robots de LinkedIn, WhatsApp y X no ejecutan JavaScript: leen el HTML tal cual.
// Por eso cada página de proyecto se escribe como dist/projects/<slug>.html, una copia
// de index.html con su título, descripción, URL e imagen (datos en og/paginas.mjs).
// Cloudflare Pages la sirve en /projects/<slug> y Vue Router hace el resto.
function paginasDeProyecto() {
  let salida = 'dist'
  return {
    name: 'paginas-de-proyecto',
    apply: 'build',
    configResolved(config) {
      salida = config.build.outDir
    },
    closeBundle() {
      const base = readFileSync(`${salida}/index.html`, 'utf8')
      mkdirSync(`${salida}/projects`, { recursive: true })
      for (const p of paginas) {
        const url = `${SITE_URL}/projects/${p.slug}`
        const imagen = `${SITE_URL}/og/${p.slug}.jpg`
        const titulo = escaparAtributo(p.titulo)
        const descripcion = escaparAtributo(p.descripcion)
        const reemplazos = [
          [/<title>[^<]*<\/title>/, `<title>${titulo}</title>`],
          [/(<meta\s+name="description"\s+content=")[^"]*/, `$1${descripcion}`],
          [/(<link\s+rel="canonical"\s+href=")[^"]*/, `$1${url}`],
          [/(<meta\s+property="og:type"\s+content=")[^"]*/, '$1article'],
          [/(<meta\s+property="og:url"\s+content=")[^"]*/, `$1${url}`],
          [/(<meta\s+property="og:title"\s+content=")[^"]*/, `$1${titulo}`],
          [
            /(<meta\s+property="og:description"\s+content=")[^"]*/,
            `$1${descripcion}`,
          ],
          [/(<meta\s+property="og:image"\s+content=")[^"]*/, `$1${imagen}`],
          [/(<meta\s+property="og:image:alt"\s+content=")[^"]*/, `$1${titulo}`],
          [/(<meta\s+name="twitter:image"\s+content=")[^"]*/, `$1${imagen}`],
        ]
        let html = base
        for (const [patron, valor] of reemplazos) {
          if (!patron.test(html))
            throw new Error(`index.html no tiene ${patron}`)
          html = html.replace(patron, valor)
        }
        writeFileSync(`${salida}/projects/${p.slug}.html`, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(), paginasDeProyecto()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.js'],
  },
})
