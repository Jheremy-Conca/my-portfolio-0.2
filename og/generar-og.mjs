// Genera las imágenes de vista previa (1200x630) para redes:
// public/og-inicio.jpg (inicio) y public/og/<slug>.jpg (cada proyecto).
// Uso: node og/generar-og.mjs (necesita Playwright con Chromium instalado).
import { mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { URL, fileURLToPath } from 'node:url'
import { paginas } from './paginas.mjs'

const require = createRequire(import.meta.url)
// require() también encuentra un Playwright instalado de forma global.
const { chromium } = require('playwright')

const raiz = fileURLToPath(new URL('..', import.meta.url))
const fuente = (paquete, archivo) =>
  'data:font/woff2;base64,' +
  readFileSync(
    require.resolve(`@fontsource-variable/${paquete}/files/${archivo}`),
  ).toString('base64')
const comoDato = (ruta) =>
  'data:image/webp;base64,' + readFileSync(raiz + ruta).toString('base64')
const escapar = (t) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const estilos = `
@font-face { font-family: Inter; src: url(${fuente('inter', 'inter-latin-wght-normal.woff2')}); font-weight: 100 900; }
@font-face { font-family: Grotesk; src: url(${fuente('space-grotesk', 'space-grotesk-latin-wght-normal.woff2')}); font-weight: 300 700; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; font-family: Inter, sans-serif; color: #fff;
  background: radial-gradient(circle at 92% 8%, #3d2b78 0%, transparent 45%),
              radial-gradient(circle at 0% 100%, #0d4a45 0%, transparent 45%), #0a080e; }
.marca { font-family: Grotesk; font-weight: 700; letter-spacing: .08em; color: #5eead4; font-size: 22px; text-transform: uppercase; }
.chips { display: flex; gap: 12px; flex-wrap: wrap; }
.chip { padding: 10px 20px; border-radius: 999px; background: rgba(255,255,255,.08);
  border: 1px solid rgba(255,255,255,.18); font-weight: 600; font-size: 20px; }
.dominio { font-family: Grotesk; color: rgba(255,255,255,.55); font-size: 24px; }
`

const inicio = `<style>${estilos}
.caja { position: relative; padding: 78px 0 64px 80px; height: 100%; display: flex; flex-direction: column; }
.texto { position: relative; z-index: 1; max-width: 640px; display: flex; flex-direction: column; height: 100%; }
h1 { font-family: Grotesk; font-size: 96px; line-height: 1; font-weight: 700; letter-spacing: -.02em; margin: 20px 0 22px; }
p { font-size: 28px; color: rgba(255,255,255,.78); line-height: 1.45; }
.pie { margin-top: auto; }
.chips { margin-bottom: 20px; }
.retrato { position: absolute; right: 10px; bottom: 0; height: 600px; }
</style>
<div class="caja">
  <img class="retrato" src="${comoDato('public/retrato-polo-blanco.webp')}" alt="" />
  <div class="texto">
    <div class="marca">Desarrollador full stack · Lima, Perú</div>
    <h1>Jheremy Conca</h1>
    <p>Aplicaciones de principio a fin que resuelven problemas de negocios reales.</p>
    <div class="pie">
      <div class="chips">${['NestJS', 'Nuxt', 'TypeScript', 'Supabase'].map((c) => `<span class="chip">${c}</span>`).join('')}</div>
      <span class="dominio">jheremydev.pages.dev</span>
    </div>
  </div>
</div>`

const proyecto = (p) => `<style>${estilos}
.caja { display: grid; grid-template-columns: 560px 1fr; height: 100%; }
.texto { padding: 64px 40px 56px 70px; display: flex; flex-direction: column; }
.estado { display: inline-flex; align-items: center; gap: 10px; margin-top: 26px; font-weight: 600; font-size: 20px;
  padding: 8px 16px; border-radius: 999px; background: rgba(94,234,212,.12); color: #99f6e4; align-self: flex-start; }
.estado::before { content: ''; width: 10px; height: 10px; border-radius: 50%; background: #34d399; }
h1 { font-family: Grotesk; font-size: 70px; line-height: 1.02; font-weight: 700; letter-spacing: -.02em; margin: 18px 0 10px; }
.cliente { font-family: Grotesk; font-size: 28px; color: #c4b5fd; font-weight: 600; }
.lema { font-size: 25px; line-height: 1.4; color: rgba(255,255,255,.75); margin-top: 20px; }
.pie { margin-top: auto; }
.chips { margin-bottom: 22px; }
.chip { font-size: 18px; padding: 8px 16px; }
.captura { padding: 56px 0 56px 0; display: flex; align-items: center; }
.captura img { width: 680px; height: 518px; object-fit: cover; object-position: left top;
  border-radius: 18px 0 0 18px; border: 1px solid rgba(255,255,255,.15); border-right: 0;
  box-shadow: 0 30px 60px rgba(0,0,0,.5); background: #fff; }
</style>
<div class="caja">
  <div class="texto">
    <div class="marca">Jheremy Conca · Proyecto</div>
    <span class="estado">${escapar(p.estado)}</span>
    <h1>${escapar(p.nombre)}</h1>
    <div class="cliente">${escapar(p.cliente)}</div>
    <p class="lema">${escapar(p.lema)}</p>
    <div class="pie">
      <div class="chips">${p.stack.map((c) => `<span class="chip">${escapar(c)}</span>`).join('')}</div>
      <span class="dominio">jheremydev.pages.dev</span>
    </div>
  </div>
  <div class="captura"><img src="${comoDato(p.portada)}" alt="" /></div>
</div>`

mkdirSync(raiz + 'public/og', { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
const sacar = async (html, salida) => {
  await page.setContent(
    `<!doctype html><meta charset="utf-8"><body>${html}</body>`,
    {
      waitUntil: 'load',
    },
  )
  await page.evaluate(() => globalThis.document.fonts.ready)
  await page.screenshot({ path: raiz + salida, type: 'jpeg', quality: 88 })
}
await sacar(inicio, 'public/og-inicio.jpg')
for (const p of paginas) await sacar(proyecto(p), `public/og/${p.slug}.jpg`)
await browser.close()
