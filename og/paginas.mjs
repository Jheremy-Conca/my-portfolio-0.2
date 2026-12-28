// Vista previa para redes (LinkedIn, WhatsApp, X) de cada página de proyecto.
// Lo usan og/generar-og.mjs (imágenes en public/og/*.jpg) y el plugin de vite.config.js,
// que escribe dist/projects/<slug>.html con estas etiquetas, porque los robots de
// las redes no ejecutan JavaScript. Al cambiar un caso en src/data/casos/, revisar aquí.
export const SITE_URL = 'https://jheremydev.pages.dev'

export const paginas = [
  {
    slug: 'sistema-de-gestion',
    titulo: 'Sistema de Gestión — Excellence Chemical S.A.C. | Jheremy Conca',
    nombre: 'Sistema de Gestión',
    cliente: 'Excellence Chemical S.A.C.',
    estado: 'En producción',
    lema: 'Etiquetado con QR, documentación ISO, KPIs, pedidos y cotizaciones.',
    descripcion:
      'Sistema de gestión para una empresa química: etiquetado de insumos con QR, documentación ISO, KPIs, pedidos y cotizaciones, con un agente que imprime en una impresora térmica.',
    portada: 'src/assets/projects/chemical/caso/inicio.webp',
    stack: ['NestJS', 'Prisma', 'Nuxt 4'],
  },
  {
    slug: 'cuotero',
    titulo: 'Cuotero — Cobranza de ventas a cuotas | Jheremy Conca',
    nombre: 'Cuotero',
    cliente: 'Cobranza de ventas a cuotas',
    estado: 'En producción',
    lema: 'PWA para cobrar en la calle desde el celular, incluso sin señal.',
    descripcion:
      'App de cobranza de ventas a cuotas para una tienda. El cobrador la usa en la calle desde el celular: sabe a quién cobrar hoy, registra un pago en tres toques y sigue funcionando sin señal.',
    portada: 'src/assets/projects/cuotero/caso/hero.webp',
    stack: ['Nuxt 4', 'PWA', 'Hono', 'Cloudflare'],
  },
  {
    slug: 'finanzas',
    titulo: 'Finanzas — App de finanzas personales | Jheremy Conca',
    nombre: 'Finanzas',
    cliente: 'App de finanzas personales',
    estado: 'En uso personal',
    lema: 'Gastos, fondos de ahorro y metas, con 159 pruebas automatizadas.',
    descripcion:
      'App de finanzas personales para el celular: anoto un gasto en segundos, veo cuánto puedo gastar este mes y sigo mis fondos de ahorro, metas y préstamo. La uso a diario.',
    portada: 'src/assets/projects/finanzas/caso/portada.webp',
    stack: ['NestJS', 'Prisma', 'Nuxt 4', 'Vitest'],
  },
  {
    slug: 'cafe-central',
    titulo: 'Café Central — Pedidos por QR para cafeterías | Jheremy Conca',
    nombre: 'Café Central',
    cliente: 'Pedidos por QR para cafeterías',
    estado: 'Listo para piloto',
    lema: 'Pedido desde la mesa, pago con Yape o Plin y paneles en tiempo real.',
    descripcion:
      'Sistema de pedidos para cafeterías: el cliente escanea el QR de su mesa, pide y paga con Yape o Plin desde su celular, sin crear cuenta. El personal atiende en paneles en tiempo real y la administración ve ventas y cuellos de botella.',
    portada: 'src/assets/projects/cafeteria/caso/portada.webp',
    stack: ['NestJS', 'Supabase Realtime', 'Nuxt 4'],
  },
  {
    slug: 'lotiva',
    titulo: 'Lotiva — ERP para una empresa de insumos químicos | Jheremy Conca',
    nombre: 'Lotiva',
    cliente: 'ERP para insumos químicos',
    estado: 'En desarrollo',
    lema: 'Ventas, inventario por lotes, compras, despacho y facturación.',
    descripcion:
      'ERP a medida para una distribuidora de insumos químicos, cosméticos y gastronómicos en Perú: ventas, inventario por lotes, compras, despacho y facturación en un solo sistema.',
    portada: 'src/assets/projects/lotiva/caso/proformas.webp',
    stack: ['NestJS', 'Next.js', 'Prisma'],
  },
]
