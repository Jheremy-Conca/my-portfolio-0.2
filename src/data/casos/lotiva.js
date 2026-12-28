// Estudio de caso de Lotiva (ERP en desarrollo).
// Lo muestra la vista /projects/lotiva (views/ProjectDetail.vue).
// El repositorio es privado: no se enlaza ni se nombra a la empresa cliente.
// Las capturas son del ambiente local con empresas y productos ficticios.
import proformas from '../../assets/projects/lotiva/caso/proformas.webp'
import proformasOscuro from '../../assets/projects/lotiva/caso/proformas-oscuro.webp'
import proforma from '../../assets/projects/lotiva/caso/proforma.webp'
import pedido from '../../assets/projects/lotiva/caso/pedido.webp'
import factura from '../../assets/projects/lotiva/caso/factura.webp'
import facturaPdf from '../../assets/projects/lotiva/caso/factura-pdf.webp'
import lotes from '../../assets/projects/lotiva/caso/lotes.webp'
import stock from '../../assets/projects/lotiva/caso/stock.webp'
import roles from '../../assets/projects/lotiva/caso/roles.webp'

export default {
  slug: 'lotiva',
  title: 'Lotiva',
  client: 'ERP para una empresa de insumos químicos',
  cover: proformas,
  coverDark: proformasOscuro,
  stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'React', 'TypeScript'],
  es: {
    status: 'En desarrollo',
    summary:
      'ERP a medida para una distribuidora de insumos químicos, cosméticos y gastronómicos en Perú: ventas, inventario por lotes, compras, despacho y facturación en un solo sistema.',
    facts: [
      { label: 'Tipo', value: 'ERP interno para una sola empresa' },
      { label: 'Estado', value: 'Módulos principales funcionando, en pruebas' },
      {
        label: 'Mi rol',
        value: 'Diseño y desarrollo full stack: API, web y base de datos',
      },
      { label: 'Pruebas', value: 'Más de 700 automatizadas' },
    ],
    problem: {
      intro:
        'La empresa vende cientos de insumos con lote y fecha de vencimiento, y su día a día estaba repartido entre hojas de cálculo y sistemas que no se hablaban:',
      items: [
        'Las proformas, los pedidos y el stock vivían en lugares distintos y había que cuadrarlos a mano.',
        'No había forma fácil de saber qué lote despachar primero ni qué estaba por vencer.',
        'Los descuentos a clientes no tenían un tope ni quedaba registro de quién los aprobaba.',
        'El costo real de cada producto se perdía entre compras en soles y en dólares.',
        'Los clientes que pedían cotización y no recibían respuesta se olvidaban.',
      ],
    },
    solution: {
      intro:
        'Diseñé un ERP modular que sigue el flujo real de la empresa: proforma → pedido → despacho → comprobante, con el inventario por lotes en el centro.',
      modules: [
        {
          icon: 'mdi:file-document-edit-outline',
          name: 'Proformas y solicitudes',
          text: 'Proformas con PDF, precio de referencia por cliente y mensaje listo para WhatsApp. Bandeja de solicitudes por vendedor con la próxima acción.',
        },
        {
          icon: 'mdi:percent-outline',
          name: 'Descuentos y avisos',
          text: 'Descuento por línea con motivo obligatorio y tope de la empresa; lo que pasa del tope necesita aprobación. Avisos de clientes sin atender.',
        },
        {
          icon: 'mdi:package-variant-closed',
          name: 'Inventario por lotes',
          text: 'Varios almacenes, lotes con vencimiento, kardex, ajustes, transferencias y fraccionamiento. El stock nunca queda negativo.',
        },
        {
          icon: 'mdi:cart-arrow-down',
          name: 'Compras',
          text: 'Proveedores, órdenes de compra y recepciones con lote, vencimiento y factura del proveedor. Costo promedio ponderado en soles.',
        },
        {
          icon: 'mdi:truck-delivery-outline',
          name: 'Pedidos y despacho',
          text: 'El pedido aprobado reserva stock. El despacho propone primero el lote que vence antes, admite entregas parciales y no deja salir un lote vencido.',
        },
        {
          icon: 'mdi:receipt-text-outline',
          name: 'Factura y boleta',
          text: 'Desde el despacho preparado: contado o crédito con cuotas y límite por cliente, series sin saltos y PDF A4. El envío a SUNAT es la siguiente etapa.',
        },
      ],
    },
    useCases: [
      {
        who: 'Vendedor',
        what: 'Registra lo que pidió un cliente, arma la proforma con su precio de referencia y la envía por WhatsApp.',
      },
      {
        who: 'Encargado de área',
        what: 'Aprueba descuentos que pasan del tope y los pedidos, que reservan el stock.',
      },
      {
        who: 'Almacén',
        what: 'Prepara el despacho con los lotes que propone el sistema y lo marca como despachado.',
      },
      {
        who: 'Administración',
        what: 'Emite la factura o boleta, revisa el stock valorizado y la auditoría de cambios.',
      },
    ],
    challenges: [
      {
        problem:
          'Los datos de una empresa no pueden verse desde otra, ni por un error en el código.',
        solution:
          'Aislamiento en dos capas: la API filtra por la empresa de la sesión y PostgreSQL lo vuelve a exigir con RLS. La conexión de la API no puede saltarse RLS y se niega a arrancar si pudiera.',
      },
      {
        problem:
          'Con decimales de JavaScript, 0.1 + 0.2 no da 0.3, y en montos eso es un error real.',
        solution:
          'Montos, precios y cantidades con Decimal en la base y en el código, y como texto en la API. Cada monto guarda su moneda y cada cantidad su unidad.',
      },
      {
        problem:
          'Dos personas emitiendo a la vez no pueden repetir ni saltar un número de factura.',
        solution:
          'El siguiente número se toma dentro de la misma transacción que crea el comprobante, y un índice único impide facturar dos veces el mismo despacho.',
      },
      {
        problem:
          'Despachar el lote equivocado deja producto vencido en el almacén.',
        solution:
          'El despacho propone los lotes por vencimiento (primero el que vence antes), permite cambiarlos y rechaza cualquier lote vencido.',
      },
      {
        problem:
          'Un ambiente de prueba conectado por error a la base real podría borrar datos.',
        solution:
          'La base guarda una marca de ambiente que no se puede cambiar; la API y el worker no arrancan si su ambiente no coincide.',
      },
      {
        problem: 'Ocultar un botón no impide que alguien llame a la API.',
        solution:
          'Roles con permisos editables y validados en cada operación de la API. Cada cambio queda en una auditoría que no se puede editar ni borrar.',
      },
    ],
    architecture: [
      'Monorepo con pnpm: web en Next.js, API en NestJS, worker con pg-boss y un paquete compartido con los esquemas Zod.',
      'Monolito modular: una sola API con un módulo por área (clientes, productos, proformas, inventario, compras, pedidos, facturación, auditoría).',
      'Toda regla de negocio vive en la API. La web solo muestra datos y usa Supabase únicamente para iniciar sesión.',
      'PostgreSQL en Supabase con Prisma, en un esquema propio que no se publica en la API web de Supabase.',
      'PDF generados en el servidor con PDFKit. Alojamiento en Render (web, API y worker).',
    ],
    security: [
      'Ingreso solo por invitación (Supabase Auth); nadie puede registrarse solo.',
      'Empresa tomada siempre de la sesión validada, nunca de un dato enviado por el navegador.',
      'Permisos revisados en la API en cada operación, no solo en la pantalla.',
      'Sentry configurado para no enviar datos personales ni secretos.',
    ],
    operations: [
      'CI en GitHub Actions: formato, typecheck, lint, pruebas, integración con PostgreSQL real y build.',
      'Pruebas de integración que levantan la base desde cero con las migraciones.',
      'Pruebas de navegador con Playwright sobre el flujo completo.',
      'Respaldo y restauración comprobados, y decisiones técnicas documentadas una por una.',
    ],
    stackGroups: [
      {
        name: 'Frontend',
        items: [
          'Next.js (App Router)',
          'React',
          'Tailwind CSS 4',
          'shadcn/ui',
          'TanStack Query',
          'React Hook Form',
        ],
      },
      {
        name: 'Backend',
        items: ['NestJS', 'Prisma', 'Zod', 'pg-boss', 'PDFKit', 'TypeScript'],
      },
      {
        name: 'Datos',
        items: ['PostgreSQL', 'Supabase Auth', 'Supabase Storage', 'RLS'],
      },
      {
        name: 'Calidad e infraestructura',
        items: ['Vitest', 'Playwright', 'GitHub Actions', 'Render', 'Sentry'],
      },
    ],
    pending: [
      'Envío de facturas y boletas a SUNAT mediante un PSE (siguiente etapa).',
      'Notas de crédito y guías de remisión.',
      'Puesta en producción con la base propia de la empresa.',
    ],
    gallery: [
      { src: proforma, caption: 'Proforma emitida' },
      { src: pedido, caption: 'Pedido despachado' },
      { src: factura, caption: 'Factura desde el despacho' },
      { src: facturaPdf, caption: 'PDF de la factura (prueba)' },
      { src: lotes, caption: 'Lotes y vencimientos' },
      { src: stock, caption: 'Stock con costo promedio' },
      { src: roles, caption: 'Roles y permisos' },
    ],
  },
  en: {
    status: 'In development',
    summary:
      'Custom ERP for a distributor of chemical, cosmetic and food-grade supplies in Peru: sales, batch inventory, purchasing, dispatch and invoicing in a single system.',
    facts: [
      { label: 'Type', value: 'Internal ERP for a single company' },
      { label: 'Status', value: 'Core modules working, in testing' },
      {
        label: 'My role',
        value: 'Full stack design and development: API, web and database',
      },
      { label: 'Tests', value: 'Over 700 automated' },
    ],
    problem: {
      intro:
        'The company sells hundreds of supplies with batch numbers and expiry dates, and its daily work was spread across spreadsheets and systems that did not talk to each other:',
      items: [
        'Quotes, orders and stock lived in different places and had to be reconciled by hand.',
        'There was no easy way to know which batch to ship first or what was about to expire.',
        'Customer discounts had no limit and no record of who approved them.',
        'The real cost of each product got lost between purchases in soles and in dollars.',
        'Customers who asked for a quote and got no answer were forgotten.',
      ],
    },
    solution: {
      intro:
        'I designed a modular ERP that follows the company’s real flow: quote → order → dispatch → invoice, with batch inventory at its core.',
      modules: [
        {
          icon: 'mdi:file-document-edit-outline',
          name: 'Quotes and requests',
          text: 'Quotes with PDF, a reference price per customer and a message ready for WhatsApp. A request inbox per salesperson with the next action.',
        },
        {
          icon: 'mdi:percent-outline',
          name: 'Discounts and alerts',
          text: 'Per-line discount with a required reason and a company limit; anything above it needs approval. Alerts for customers waiting for an answer.',
        },
        {
          icon: 'mdi:package-variant-closed',
          name: 'Batch inventory',
          text: 'Several warehouses, batches with expiry dates, stock ledger, adjustments, transfers and repackaging. Stock never goes negative.',
        },
        {
          icon: 'mdi:cart-arrow-down',
          name: 'Purchasing',
          text: 'Suppliers, purchase orders and receipts with batch, expiry date and supplier invoice. Weighted average cost in soles.',
        },
        {
          icon: 'mdi:truck-delivery-outline',
          name: 'Orders and dispatch',
          text: 'An approved order reserves stock. Dispatch suggests the batch that expires first, allows partial deliveries and never ships an expired batch.',
        },
        {
          icon: 'mdi:receipt-text-outline',
          name: 'Invoices and receipts',
          text: 'Issued from a prepared dispatch: cash or credit with installments and a per-customer limit, gap-free numbering and A4 PDF. Sending to SUNAT is the next stage.',
        },
      ],
    },
    useCases: [
      {
        who: 'Salesperson',
        what: 'Records what a customer asked for, builds the quote with their reference price and sends it by WhatsApp.',
      },
      {
        who: 'Area manager',
        what: 'Approves discounts above the limit and orders, which reserve stock.',
      },
      {
        who: 'Warehouse',
        what: 'Prepares the dispatch with the batches the system suggests and marks it as shipped.',
      },
      {
        who: 'Administration',
        what: 'Issues the invoice or receipt, reviews valued stock and the audit log.',
      },
    ],
    challenges: [
      {
        problem:
          'One company’s data must never be visible to another, not even through a bug.',
        solution:
          'Two layers of isolation: the API filters by the session’s company and PostgreSQL enforces it again with RLS. The API’s connection cannot bypass RLS and refuses to start if it could.',
      },
      {
        problem:
          'With JavaScript numbers, 0.1 + 0.2 is not 0.3, and with money that is a real bug.',
        solution:
          'Amounts, prices and quantities use Decimal in the database and in code, and travel as text in the API. Every amount stores its currency and every quantity its unit.',
      },
      {
        problem:
          'Two people issuing at the same time must not repeat or skip an invoice number.',
        solution:
          'The next number is taken inside the same transaction that creates the invoice, and a unique index prevents invoicing the same dispatch twice.',
      },
      {
        problem:
          'Shipping the wrong batch leaves expired product in the warehouse.',
        solution:
          'Dispatch suggests batches by expiry date (first to expire goes first), lets you change them and rejects any expired batch.',
      },
      {
        problem:
          'A test environment connected to the real database by mistake could destroy data.',
        solution:
          'The database stores an environment mark that cannot be changed; the API and worker do not start if their environment does not match.',
      },
      {
        problem: 'Hiding a button does not stop someone from calling the API.',
        solution:
          'Roles with editable permissions checked on every API operation. Every change goes to an audit log that cannot be edited or deleted.',
      },
    ],
    architecture: [
      'pnpm monorepo: Next.js web app, NestJS API, pg-boss worker and a shared package with the Zod schemas.',
      'Modular monolith: a single API with one module per area (customers, products, quotes, inventory, purchasing, orders, invoicing, audit).',
      'All business rules live in the API. The web app only displays data and uses Supabase only to sign in.',
      'PostgreSQL on Supabase with Prisma, in its own schema that is not exposed through Supabase’s web API.',
      'Server-side PDFs with PDFKit. Hosted on Render (web, API and worker).',
    ],
    security: [
      'Sign-in by invitation only (Supabase Auth); nobody can sign up alone.',
      'The company always comes from the validated session, never from data sent by the browser.',
      'Permissions checked in the API on every operation, not only on screen.',
      'Sentry set up to never send personal data or secrets.',
    ],
    operations: [
      'CI on GitHub Actions: formatting, typecheck, lint, tests, integration with a real PostgreSQL and build.',
      'Integration tests that build the database from scratch with the migrations.',
      'Browser tests with Playwright over the full flow.',
      'Backup and restore verified, and each technical decision documented.',
    ],
    stackGroups: [
      {
        name: 'Frontend',
        items: [
          'Next.js (App Router)',
          'React',
          'Tailwind CSS 4',
          'shadcn/ui',
          'TanStack Query',
          'React Hook Form',
        ],
      },
      {
        name: 'Backend',
        items: ['NestJS', 'Prisma', 'Zod', 'pg-boss', 'PDFKit', 'TypeScript'],
      },
      {
        name: 'Data',
        items: ['PostgreSQL', 'Supabase Auth', 'Supabase Storage', 'RLS'],
      },
      {
        name: 'Quality and infrastructure',
        items: ['Vitest', 'Playwright', 'GitHub Actions', 'Render', 'Sentry'],
      },
    ],
    pending: [
      'Sending invoices and receipts to SUNAT through an e-invoicing provider (next stage).',
      'Credit notes and shipping guides.',
      'Go-live with the company’s own production database.',
    ],
    gallery: [
      { src: proforma, caption: 'Issued quote' },
      { src: pedido, caption: 'Shipped order' },
      { src: factura, caption: 'Invoice from the dispatch' },
      { src: facturaPdf, caption: 'Invoice PDF (test)' },
      { src: lotes, caption: 'Batches and expiry dates' },
      { src: stock, caption: 'Stock with average cost' },
      { src: roles, caption: 'Roles and permissions' },
    ],
  },
}
