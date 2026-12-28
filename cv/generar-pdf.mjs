// Genera los PDF del CV (español e inglés) en public/ desde los HTML de esta carpeta.
// Uso: node cv/generar-pdf.mjs (necesita Playwright con Chromium instalado).
import { createRequire } from 'node:module'
import { URL, fileURLToPath } from 'node:url'

// require() también encuentra un Playwright instalado de forma global.
const { chromium } = createRequire(import.meta.url)('playwright')

const archivos = ['cv-jheremy-conca', 'cv-jheremy-conca-en']

const browser = await chromium.launch()
const page = await browser.newPage()
for (const nombre of archivos) {
  await page.goto(new URL(`./${nombre}.html`, import.meta.url).href)
  await page.pdf({
    path: fileURLToPath(new URL(`../public/${nombre}.pdf`, import.meta.url)),
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  })
}
await browser.close()
