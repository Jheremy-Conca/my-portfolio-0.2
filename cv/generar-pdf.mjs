// Genera public/cv-jheremy-conca.pdf desde cv/cv-jheremy-conca.html.
// Uso: node cv/generar-pdf.mjs (necesita Playwright con Chromium instalado).
import { URL, fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

// require() también encuentra un Playwright instalado de forma global.
const { chromium } = createRequire(import.meta.url)('playwright')

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(new URL('./cv-jheremy-conca.html', import.meta.url).href)
await page.pdf({
  path: fileURLToPath(
    new URL('../public/cv-jheremy-conca.pdf', import.meta.url),
  ),
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
})
await browser.close()
