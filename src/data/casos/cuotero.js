// Estudio de caso de Cuotero (cobranza de ventas a cuotas).
// Lo muestra la vista /projects/cuotero (views/ProjectDetail.vue).
// Las capturas usan clientes inventados.
import hero from '../../assets/projects/cuotero/caso/hero.webp'
import cobranza from '../../assets/projects/cuotero/caso/cobranza.webp'
import pago from '../../assets/projects/cuotero/caso/pago.webp'
import clientes from '../../assets/projects/cuotero/caso/clientes.webp'
import pedido from '../../assets/projects/cuotero/caso/pedido.webp'
import nuevo from '../../assets/projects/cuotero/caso/nuevo.webp'
import productos from '../../assets/projects/cuotero/caso/productos.webp'
import login from '../../assets/projects/cuotero/caso/login.webp'
import excel from '../../assets/projects/cuotero/caso/excel-clientes.webp'

export default {
  slug: 'cuotero',
  title: 'Cuotero',
  client: 'Comercial "Flores" · Carabayllo, Lima',
  cover: hero,
  stack: ['Nuxt 4', 'PWA', 'Hono', 'Cloudflare Workers', 'Prisma', 'Supabase'],
  es: {
    status: 'En producción',
    summary:
      'App de cobranza de ventas a cuotas para una tienda. El cobrador la usa en la calle desde el celular: sabe a quién cobrar hoy, registra un pago en tres toques y sigue funcionando sin señal.',
    facts: [
      { label: 'Cliente', value: 'Comercial "Flores"' },
      { label: 'Tipo', value: 'PWA en producción, un solo usuario' },
      {
        label: 'Mi rol',
        value: 'Desarrollo full stack: API, PWA y despliegue',
      },
      {
        label: 'Piezas',
        value: 'API en Cloudflare Workers · PWA en Cloudflare Pages',
      },
    ],
    problem: {
      intro:
        'Las ventas a cuotas se anotaban en tarjetas de papel, una por cliente. Eso traía problemas concretos:',
      items: [
        'Para saber a quién cobrar cada día había que revisar todas las tarjetas a mano.',
        'Los atrasos y las promesas de pago ("le pago el viernes") se perdían o dependían de la memoria.',
        'Si una tarjeta se perdía o mojaba, se perdía la deuda de ese cliente.',
        'No había un resumen de cuánto se había vendido, cobrado y cuánto faltaba cobrar.',
        'En la calle la señal es mala, así que una app que solo funciona con internet no servía.',
      ],
    },
    solution: {
      intro:
        'Construí una PWA pensada para usarse con una mano en el celular, y una API que calcula saldos, calendario de cobro y atrasos.',
      modules: [
        {
          icon: 'mdi:calendar-today',
          name: 'Cobranza del día',
          text: 'Atrasados, a quién le toca hoy, promesas para hoy y próximas promesas, agrupado por cliente, con filtro por zona y el total sugerido del día.',
        },
        {
          icon: 'mdi:cash-check',
          name: 'Pagos',
          text: 'Un pago en tres toques ("Pagó" → monto → "Registrar"), de cualquier monto hasta el saldo. Al llegar a cero el pedido pasa solo a pagado.',
        },
        {
          icon: 'mdi:phone-message-outline',
          name: 'Seguimientos',
          text: 'No respondió, sin fecha o prometió pagar con fecha. La promesa vence sola si no llega el pago.',
        },
        {
          icon: 'mdi:card-account-details-outline',
          name: 'Clientes y pedidos',
          text: 'Cobro semanal, quincenal o mensual. Pedidos con varios productos del catálogo, y productos que se suman a un pedido en curso.',
        },
        {
          icon: 'mdi:camera-outline',
          name: 'Migrar tarjetas',
          text: 'Las tarjetas de papel ya empezadas se pasan con su saldo actual, el próximo cobro y una foto de la tarjeta.',
        },
        {
          icon: 'mdi:microsoft-excel',
          name: 'Respaldo',
          text: 'Todo el negocio en un Excel que se arma en el mismo celular, y una copia de seguridad completa cada noche.',
        },
      ],
    },
    useCases: [
      {
        who: 'Cobrador en la calle',
        what: 'Abre la app, ve a quién le toca cobrar hoy en su zona y registra cada pago aunque no tenga señal.',
      },
      {
        who: 'Dueño de la tienda',
        what: 'Registra los pedidos nuevos, revisa la deuda de cada cliente y descarga el Excel cada semana.',
      },
      {
        who: 'Cliente que pide más plazo',
        what: 'Su promesa de pago queda anotada con fecha y aparece en la cobranza de ese día.',
      },
      {
        who: 'Cliente que se lleva algo más',
        what: 'El producto se suma a su pedido actual: sube el saldo y se puede ajustar la cuota.',
      },
    ],
    challenges: [
      {
        problem: 'El cobrador pierde la señal a mitad de la ruta.',
        solution:
          'La PWA guarda la última copia de cada pantalla y deja los pagos en una cola que se envía al volver la conexión, con un candado para no mandar nunca el mismo pago dos veces.',
      },
      {
        problem:
          'Un saldo guardado se desincroniza al corregir o borrar pagos.',
        solution:
          'El saldo nunca se guarda: siempre se calcula desde la venta, los productos agregados y los pagos. Corregir un pago recalcula todo solo.',
      },
      {
        problem:
          'Pagos con fecha anterior a un producto agregado podían dejar el saldo negativo en el pasado.',
        solution:
          'La API revisa toda la línea de tiempo del pedido y rechaza cualquier cambio que deje el saldo negativo en algún momento.',
      },
      {
        problem:
          'El servidor está en otra zona horaria y "hoy" no era el mismo día que en Lima.',
        solution:
          'Las fechas viajan como texto AAAA-MM-DD y "hoy" siempre se calcula en hora de Lima, nunca con la hora del servidor.',
      },
      {
        problem:
          'Conectar Cloudflare Workers a Postgres sin agotar conexiones.',
        solution:
          'La API usa Prisma con Hyperdrive, el pool de conexiones de Cloudflare, hacia el Postgres de Supabase.',
      },
      {
        problem: 'Generar un Excel con formato sin un servidor de archivos.',
        solution:
          'El .xlsx se arma en el celular con un escritor OOXML propio y fflate: encabezados con filtros, deuda resaltada y atrasos en rojo.',
      },
    ],
    architecture: [
      'PWA en Nuxt 4 (SPA estática con service worker) publicada en Cloudflare Pages.',
      'API REST en Hono sobre Cloudflare Workers, con Prisma 7 y Hyperdrive hacia Postgres de Supabase.',
      'La lógica del negocio está separada de Hono y Prisma, y se prueba con un repositorio en memoria sin base de datos.',
      'Fotos y copias de seguridad en buckets privados de Supabase Storage, con URLs firmadas de corta duración.',
    ],
    security: [
      'Solo entra el correo del dueño (Supabase Auth) y el registro público está desactivado.',
      'Row Level Security sin acceso para la clave pública: la base solo se usa desde la API.',
      'Entradas validadas con Zod y errores en español sin detalles internos.',
      'CORS solo para la dirección de la web. Sin secretos ni datos reales en los repositorios.',
    ],
    operations: [
      'Pruebas con node --test: lógica de cobranza y rutas, sin necesitar base de datos.',
      'Copia de seguridad automática cada noche a las 3:00 a. m. (hora de Lima), guardando 35 días.',
      'Restauración con un comando, dentro de una transacción: si algo falla, la base queda como estaba.',
      'La web avisa en rojo si la última copia tiene más de dos días.',
    ],
    stackGroups: [
      {
        name: 'Frontend',
        items: [
          'Nuxt 4',
          'Vue 3',
          'shadcn-vue',
          'Tailwind CSS 4',
          'PWA',
          'fflate',
        ],
      },
      {
        name: 'Backend',
        items: ['Hono', 'Prisma 7', 'Zod 4', 'JavaScript (ESM)'],
      },
      {
        name: 'Datos',
        items: ['Supabase Postgres', 'Supabase Auth', 'Supabase Storage'],
      },
      {
        name: 'Infraestructura',
        items: [
          'Cloudflare Workers',
          'Cloudflare Pages',
          'Hyperdrive',
          'Cron Triggers',
        ],
      },
    ],
    pending: [
      'Control de stock: hoy solo hay catálogo y líneas de pedido; el inventario está diseñado pero no implementado.',
      'Por decisión del negocio no hay recibos, avisos por WhatsApp ni intereses.',
      'Un solo usuario: no hay cuentas separadas para varios cobradores.',
    ],
    gallery: [
      { src: cobranza, caption: 'Cobranza de hoy', phone: true },
      { src: pago, caption: 'Registrar un pago', phone: true },
      { src: pedido, caption: 'Ficha del pedido', phone: true },
      { src: clientes, caption: 'Clientes y su deuda', phone: true },
      { src: nuevo, caption: 'Nuevo pedido', phone: true },
      { src: productos, caption: 'Catálogo de productos', phone: true },
      { src: login, caption: 'Ingreso', phone: true },
      {
        src: excel,
        caption: 'Hoja Clientes del Excel de respaldo',
        full: true,
      },
    ],
  },
  en: {
    status: 'In production',
    summary:
      'Installment sales collection app for a store. The collector uses it on the street from a phone: who to collect from today, a payment in three taps, and it keeps working with no signal.',
    facts: [
      { label: 'Client', value: 'Comercial "Flores"' },
      { label: 'Type', value: 'PWA in production, single user' },
      {
        label: 'My role',
        value: 'Full stack development: API, PWA and deployment',
      },
      {
        label: 'Parts',
        value: 'API on Cloudflare Workers · PWA on Cloudflare Pages',
      },
    ],
    problem: {
      intro:
        'Installment sales were written on paper cards, one per customer. That caused real problems:',
      items: [
        'Knowing who to collect from each day meant going through every card by hand.',
        'Late payments and promises ("I\'ll pay on Friday") got lost or depended on memory.',
        "If a card got lost or wet, that customer's debt was lost too.",
        'There was no summary of how much had been sold, collected and was still owed.',
        'Signal on the street is poor, so an app that only works online was not an option.',
      ],
    },
    solution: {
      intro:
        'I built a PWA designed to be used one-handed on a phone, and an API that calculates balances, the collection schedule and late payments.',
      modules: [
        {
          icon: 'mdi:calendar-today',
          name: "Today's collection",
          text: 'Late payments, who is due today, promises for today and upcoming promises, grouped by customer, with a zone filter and a suggested total for the day.',
        },
        {
          icon: 'mdi:cash-check',
          name: 'Payments',
          text: 'A payment in three taps ("Paid" → amount → "Save"), any amount up to the balance. At zero the order is marked as paid automatically.',
        },
        {
          icon: 'mdi:phone-message-outline',
          name: 'Follow-ups',
          text: 'No answer, no date, or promised to pay on a date. The promise expires on its own if the payment does not arrive.',
        },
        {
          icon: 'mdi:card-account-details-outline',
          name: 'Customers and orders',
          text: 'Weekly, biweekly or monthly collection. Orders with several catalog products, and products added to an order in progress.',
        },
        {
          icon: 'mdi:camera-outline',
          name: 'Card migration',
          text: 'Paper cards already in progress are moved over with their current balance, next collection date and a photo of the card.',
        },
        {
          icon: 'mdi:microsoft-excel',
          name: 'Backup',
          text: 'The whole business in an Excel file built on the phone itself, plus a full backup every night.',
        },
      ],
    },
    useCases: [
      {
        who: 'Collector on the street',
        what: 'Opens the app, sees who is due today in their zone and records each payment even with no signal.',
      },
      {
        who: 'Store owner',
        what: "Records new orders, checks each customer's debt and downloads the Excel file every week.",
      },
      {
        who: 'Customer asking for more time',
        what: "Their promise to pay is saved with a date and shows up in that day's collection.",
      },
      {
        who: 'Customer taking something else',
        what: 'The product is added to their current order: the balance goes up and the installment can be adjusted.',
      },
    ],
    challenges: [
      {
        problem: 'The collector loses signal halfway through the route.',
        solution:
          'The PWA keeps the latest copy of each screen and queues payments to send when the connection returns, with a lock so the same payment is never sent twice.',
      },
      {
        problem:
          'A stored balance gets out of sync when payments are corrected or deleted.',
        solution:
          'The balance is never stored: it is always calculated from the sale, added products and payments. Correcting a payment recalculates everything.',
      },
      {
        problem:
          'Payments dated before an added product could make the balance negative in the past.',
        solution:
          "The API checks the order's whole timeline and rejects any change that would make the balance negative at any point.",
      },
      {
        problem:
          'The server runs in another time zone, so "today" was not the same day as in Lima.',
        solution:
          'Dates travel as YYYY-MM-DD text and "today" is always calculated in Lima time, never with the server clock.',
      },
      {
        problem:
          'Connecting Cloudflare Workers to Postgres without running out of connections.',
        solution:
          "The API uses Prisma with Hyperdrive, Cloudflare's connection pool, to Supabase Postgres.",
      },
      {
        problem: 'Generating a formatted Excel file without a file server.',
        solution:
          'The .xlsx is built on the phone with a custom OOXML writer and fflate: filtered headers, highlighted debt and late payments in red.',
      },
    ],
    architecture: [
      'Nuxt 4 PWA (static SPA with a service worker) published on Cloudflare Pages.',
      'Hono REST API on Cloudflare Workers, with Prisma 7 and Hyperdrive to Supabase Postgres.',
      'Business logic is kept apart from Hono and Prisma and tested with an in-memory repository, no database needed.',
      'Photos and backups in private Supabase Storage buckets, with short-lived signed URLs.',
    ],
    security: [
      "Only the owner's email can sign in (Supabase Auth) and public sign-up is disabled.",
      'Row Level Security with no access for the public key: the database is only used through the API.',
      'Inputs validated with Zod, and errors in Spanish without internal details.',
      'CORS only for the web address. No secrets or real data in the repositories.',
    ],
    operations: [
      'Tests with node --test: collection logic and routes, no database needed.',
      'Automatic backup every night at 3:00 a.m. (Lima time), keeping 35 days.',
      'Restore with one command, inside a transaction: if anything fails, the database stays as it was.',
      'The web app warns in red if the latest backup is more than two days old.',
    ],
    stackGroups: [
      {
        name: 'Frontend',
        items: [
          'Nuxt 4',
          'Vue 3',
          'shadcn-vue',
          'Tailwind CSS 4',
          'PWA',
          'fflate',
        ],
      },
      {
        name: 'Backend',
        items: ['Hono', 'Prisma 7', 'Zod 4', 'JavaScript (ESM)'],
      },
      {
        name: 'Data',
        items: ['Supabase Postgres', 'Supabase Auth', 'Supabase Storage'],
      },
      {
        name: 'Infrastructure',
        items: [
          'Cloudflare Workers',
          'Cloudflare Pages',
          'Hyperdrive',
          'Cron Triggers',
        ],
      },
    ],
    pending: [
      'Stock control: today there is only a catalog and order lines; inventory is designed but not built yet.',
      'By business decision there are no receipts, WhatsApp reminders or interest.',
      'Single user: there are no separate accounts for several collectors.',
    ],
    gallery: [
      { src: cobranza, caption: "Today's collection", phone: true },
      { src: pago, caption: 'Recording a payment', phone: true },
      { src: pedido, caption: 'Order details', phone: true },
      { src: clientes, caption: 'Customers and their debt', phone: true },
      { src: nuevo, caption: 'New order', phone: true },
      { src: productos, caption: 'Product catalog', phone: true },
      { src: login, caption: 'Sign in', phone: true },
      {
        src: excel,
        caption: 'Customers sheet of the backup Excel file',
        full: true,
      },
    ],
  },
}
