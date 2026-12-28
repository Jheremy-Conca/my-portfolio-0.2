// Estudio de caso de Café Central (pedidos por QR para cafeterías).
// Lo muestra la vista /projects/cafe-central (views/ProjectDetail.vue).
// Las capturas usan datos de demostración.
import portada from '../../assets/projects/cafeteria/caso/portada.webp'
import clienteCarta from '../../assets/projects/cafeteria/caso/cliente-carta.webp'
import clientePago from '../../assets/projects/cafeteria/caso/cliente-pago.webp'
import mesero from '../../assets/projects/cafeteria/caso/mesero.webp'
import barra from '../../assets/projects/cafeteria/caso/barra.webp'
import adminResumen from '../../assets/projects/cafeteria/caso/admin-resumen.webp'
import adminCarta from '../../assets/projects/cafeteria/caso/admin-carta.webp'
import adminMesas from '../../assets/projects/cafeteria/caso/admin-mesas.webp'
import adminClub from '../../assets/projects/cafeteria/caso/admin-club.webp'
import login from '../../assets/projects/cafeteria/caso/login.webp'

export default {
  slug: 'cafe-central',
  title: 'Café Central',
  client: 'Pedidos por QR para cafeterías',
  cover: portada,
  stack: [
    'NestJS',
    'Zod',
    'Supabase Realtime',
    'Nuxt',
    'Tailwind CSS 4',
    'Pinia',
  ],
  es: {
    status: 'Listo para piloto',
    summary:
      'Sistema de pedidos para cafeterías: el cliente escanea el QR de su mesa, pide y paga con Yape o Plin desde su celular, sin crear cuenta. El personal atiende en paneles en tiempo real y la administración ve ventas y cuellos de botella.',
    facts: [
      { label: 'Tipo', value: 'Aplicación web para un local con mesas' },
      { label: 'Estado', value: 'Lista para una prueba piloto' },
      { label: 'Mi rol', value: 'Desarrollo full stack: API y web' },
      { label: 'Roles', value: 'Cliente · Mesero · Barra · Administración' },
    ],
    problem: {
      intro:
        'En una cafetería con mesas, la toma de pedidos tradicional tiene varios cuellos de botella:',
      items: [
        'El cliente espera a que un mesero se acerque para pedir y otra vez para pagar.',
        'Los pedidos anotados a mano llegan mal a la barra o se pierden en horas punta.',
        'Nadie sabe en qué etapa se demora el servicio: tomar el pedido, prepararlo o servirlo.',
        'Los pagos por Yape o Plin se confirman de palabra y no quedan registrados.',
        'No hay forma de volver a invitar a los clientes que dejaron de venir.',
      ],
    },
    solution: {
      intro:
        'Construí una API en NestJS y una web en Nuxt con cuatro vistas, una para cada persona que participa en el pedido.',
      modules: [
        {
          icon: 'mdi:qrcode-scan',
          name: 'Carta por QR',
          text: 'Cada mesa tiene su QR. El cliente ve la carta por categorías, con opciones y precios, arma el pedido y lo envía sin crear cuenta.',
        },
        {
          icon: 'mdi:progress-clock',
          name: 'Pedido en vivo',
          text: 'Recibido, confirmado, en preparación, listo, servido y cerrado. El cliente y el personal ven cada cambio sin recargar la página.',
        },
        {
          icon: 'mdi:cellphone-check',
          name: 'Pagos',
          text: 'Por Yape o Plin directo (el cliente avisa y el personal confirma) o en caja. También hay un webhook firmado listo para una pasarela.',
        },
        {
          icon: 'mdi:bell-ring-outline',
          name: 'Llamar al mesero',
          text: 'Un botón desde la mesa avisa solo al mesero asignado a esa mesa.',
        },
        {
          icon: 'mdi:chart-timeline-variant',
          name: 'Métricas',
          text: 'Ventas, pedidos por día y hora, lo más pedido, tiempo por etapa, el cuello de botella del servicio y alertas de pedidos atrasados.',
        },
        {
          icon: 'mdi:email-heart-outline',
          name: 'Club de visitas',
          text: 'Campañas por correo para clientes inactivos, con consentimiento, códigos de canje de un solo uso y baja firmada.',
        },
      ],
    },
    useCases: [
      {
        who: 'Cliente en la mesa',
        what: 'Escanea el QR, pide, sigue el estado de su pedido en vivo y paga por Yape o Plin sin esperar al mesero.',
      },
      {
        who: 'Mesero',
        what: 'Ve solo los pedidos de sus mesas, confirma, sirve, cobra en caja o confirma un pago por Yape, y recibe las llamadas de sus mesas.',
      },
      {
        who: 'Barra y cocina',
        what: 'Trabaja con una cola de preparación que muestra cuánto lleva esperando cada pedido.',
      },
      {
        who: 'Administración',
        what: 'Revisa ventas y tiempos por etapa, y gestiona la carta, las mesas con sus QR, el personal y el club.',
      },
    ],
    challenges: [
      {
        problem:
          'Un doble toque en "Enviar" podía crear el mismo pedido dos veces.',
        solution:
          'Cada pedido lleva una clave de idempotencia y hay un límite de 5 pedidos por minuto por mesa.',
      },
      {
        problem: 'El navegador del cliente podría mandar precios modificados.',
        solution:
          'La API ignora los precios que llegan y los toma siempre de la base de datos.',
      },
      {
        problem:
          'Mostrar pedidos en tiempo real sin exponer datos por la conexión en vivo.',
        solution:
          'Supabase Realtime solo avisa que algo cambió; la web pide los datos a la API, que revisa los permisos. Al volver la conexión recupera el estado.',
      },
      {
        problem: 'Saber dónde se demora el servicio.',
        solution:
          'Cada cambio de estado queda registrado. Las métricas calculan el tiempo por etapa, lo comparan con un umbral y marcan el cuello de botella, agrupando las horas en hora de Lima.',
      },
      {
        problem:
          'Confirmar pagos por Yape o Plin sin pagar comisiones a una pasarela.',
        solution:
          'El cliente declara que pagó, el pedido queda pendiente y el mesero lo confirma o rechaza después de ver el dinero en su celular.',
      },
      {
        problem: 'Enviar correos de reactivación sin comprar un dominio.',
        solution:
          'La API puede mandar los correos por un webhook a n8n con Gmail, o por Resend si hay dominio. Solo escribe a clientes con consentimiento y nunca dos campañas en 14 días.',
      },
    ],
    architecture: [
      'Web en Nuxt con Tailwind CSS 4 y Pinia, publicada en Cloudflare Workers.',
      'API REST en NestJS 11 con validación Zod, desplegada en Render.',
      'Supabase para Postgres con RLS, autenticación del personal y avisos en tiempo real.',
      'Los esquemas Zod se comparten entre la API y la web para validar igual en los dos lados.',
    ],
    security: [
      'Un guard global exige sesión salvo en las rutas públicas, y el rol se lee de la tabla del personal.',
      'Sesiones validadas con JWKS (jose) y Row Level Security en la base.',
      'Cada mesero solo ve y atiende los pedidos de sus mesas.',
      'Webhook de pagos firmado con HMAC-SHA256 y enlaces de baja firmados.',
      'Los QR se pueden rotar si uno se filtra.',
    ],
    operations: [
      'Pruebas con Jest en la API (57 casos) y con Vitest en la web.',
      'Chequeo de tipos con TypeScript en los dos repositorios.',
      'Datos de demostración: 30 días de pedidos para probar las métricas.',
      'Guía de prueba piloto con el personal antes de abrir al público.',
    ],
    stackGroups: [
      {
        name: 'Backend',
        items: [
          'NestJS 11',
          'TypeScript',
          'Zod',
          'jose',
          'Jest',
          'Sentry (opcional)',
        ],
      },
      {
        name: 'Frontend',
        items: ['Nuxt', 'Vue 3', 'Tailwind CSS 4', 'Pinia', 'Vitest'],
      },
      {
        name: 'Datos',
        items: ['Supabase Postgres', 'Supabase Auth', 'Supabase Realtime'],
      },
      {
        name: 'Infraestructura',
        items: ['Cloudflare Workers', 'Render', 'n8n o Resend'],
      },
    ],
    pending: [
      'Falta la prueba piloto con personal real antes de abrir al público.',
      'El cobro en línea con pasarela todavía no está elegido.',
      'El envío real de correos (n8n o Resend), la marca y el logo definitivos.',
      'La API en el plan gratis de Render tarda en la primera carga tras un rato sin uso.',
    ],
    gallery: [
      { src: clienteCarta, caption: 'Carta del cliente', phone: true },
      { src: clientePago, caption: 'Pago con Yape o Plin', phone: true },
      { src: mesero, caption: 'Panel del mesero', phone: true },
      { src: barra, caption: 'Cola de la barra' },
      { src: adminResumen, caption: 'Resumen de administración' },
      { src: adminCarta, caption: 'Gestión de la carta' },
      { src: adminMesas, caption: 'Mesas y QR' },
      { src: adminClub, caption: 'Club de visitas' },
      { src: login, caption: 'Ingreso del personal' },
    ],
  },
  en: {
    status: 'Ready for a pilot',
    summary:
      'Ordering system for coffee shops: customers scan their table QR, order and pay with Yape or Plin from their phone, with no account. Staff work on real-time panels and management sees sales and bottlenecks.',
    facts: [
      { label: 'Type', value: 'Web app for a venue with tables' },
      { label: 'Status', value: 'Ready for a pilot test' },
      { label: 'My role', value: 'Full stack development: API and web' },
      { label: 'Roles', value: 'Customer · Waiter · Bar · Management' },
    ],
    problem: {
      intro:
        'In a coffee shop with tables, traditional ordering has several bottlenecks:',
      items: [
        'Customers wait for a waiter to come over to order, and again to pay.',
        'Handwritten orders reach the bar wrong or get lost at rush hour.',
        'Nobody knows which stage slows service down: taking the order, preparing it or serving it.',
        'Yape or Plin payments are confirmed verbally and never recorded.',
        'There is no way to invite back customers who stopped coming.',
      ],
    },
    solution: {
      intro:
        'I built a NestJS API and a Nuxt web app with four views, one for each person involved in an order.',
      modules: [
        {
          icon: 'mdi:qrcode-scan',
          name: 'QR menu',
          text: 'Each table has its QR. Customers see the menu by category, with options and prices, build the order and send it without an account.',
        },
        {
          icon: 'mdi:progress-clock',
          name: 'Live orders',
          text: 'Received, confirmed, preparing, ready, served and closed. Customers and staff see every change without reloading the page.',
        },
        {
          icon: 'mdi:cellphone-check',
          name: 'Payments',
          text: 'Direct Yape or Plin (the customer reports it and staff confirm) or at the counter. There is also a signed webhook ready for a payment gateway.',
        },
        {
          icon: 'mdi:bell-ring-outline',
          name: 'Call the waiter',
          text: 'A button at the table notifies only the waiter assigned to it.',
        },
        {
          icon: 'mdi:chart-timeline-variant',
          name: 'Metrics',
          text: 'Sales, orders by day and hour, top items, time per stage, the service bottleneck and alerts for late orders.',
        },
        {
          icon: 'mdi:email-heart-outline',
          name: 'Visitors club',
          text: 'Email campaigns for inactive customers, with consent, single-use redeem codes and a signed unsubscribe link.',
        },
      ],
    },
    useCases: [
      {
        who: 'Customer at the table',
        what: 'Scans the QR, orders, follows the order live and pays with Yape or Plin without waiting for a waiter.',
      },
      {
        who: 'Waiter',
        what: 'Sees only the orders for their tables, confirms, serves, takes payment at the counter or confirms a Yape payment, and gets calls from their tables.',
      },
      {
        who: 'Bar and kitchen',
        what: 'Works from a preparation queue that shows how long each order has been waiting.',
      },
      {
        who: 'Management',
        what: 'Reviews sales and time per stage, and manages the menu, tables with their QR codes, staff and the club.',
      },
    ],
    challenges: [
      {
        problem: 'A double tap on "Send" could create the same order twice.',
        solution:
          'Each order carries an idempotency key and there is a limit of 5 orders per minute per table.',
      },
      {
        problem: "The customer's browser could send tampered prices.",
        solution:
          'The API ignores incoming prices and always takes them from the database.',
      },
      {
        problem:
          'Showing orders in real time without exposing data over the live connection.',
        solution:
          'Supabase Realtime only signals that something changed; the web app fetches the data from the API, which checks permissions. When the connection returns it recovers the state.',
      },
      {
        problem: 'Knowing where service slows down.',
        solution:
          'Every status change is logged. Metrics calculate the time per stage, compare it with a threshold and flag the bottleneck, grouping hours in Lima time.',
      },
      {
        problem:
          'Confirming Yape or Plin payments without paying gateway fees.',
        solution:
          'The customer reports the payment, the order stays pending and the waiter confirms or rejects it after seeing the money on their phone.',
      },
      {
        problem: 'Sending win-back emails without buying a domain.',
        solution:
          'The API can send emails through a webhook to n8n with Gmail, or through Resend if there is a domain. It only writes to customers who consented and never sends two campaigns within 14 days.',
      },
    ],
    architecture: [
      'Nuxt web app with Tailwind CSS 4 and Pinia, published on Cloudflare Workers.',
      'NestJS 11 REST API with Zod validation, deployed on Render.',
      'Supabase for Postgres with RLS, staff authentication and real-time notifications.',
      'Zod schemas are shared between the API and the web app so both sides validate the same way.',
    ],
    security: [
      'A global guard requires a session except on public routes, and the role is read from the staff table.',
      'Sessions validated with JWKS (jose) and Row Level Security in the database.',
      'Each waiter only sees and handles the orders for their own tables.',
      'Payment webhook signed with HMAC-SHA256, and signed unsubscribe links.',
      'QR codes can be rotated if one leaks.',
    ],
    operations: [
      'Jest tests in the API (57 cases) and Vitest in the web app.',
      'TypeScript type checks in both repositories.',
      'Demo data: 30 days of orders to try out the metrics.',
      'A pilot test guide with staff before opening to the public.',
    ],
    stackGroups: [
      {
        name: 'Backend',
        items: [
          'NestJS 11',
          'TypeScript',
          'Zod',
          'jose',
          'Jest',
          'Sentry (optional)',
        ],
      },
      {
        name: 'Frontend',
        items: ['Nuxt', 'Vue 3', 'Tailwind CSS 4', 'Pinia', 'Vitest'],
      },
      {
        name: 'Data',
        items: ['Supabase Postgres', 'Supabase Auth', 'Supabase Realtime'],
      },
      {
        name: 'Infrastructure',
        items: ['Cloudflare Workers', 'Render', 'n8n or Resend'],
      },
    ],
    pending: [
      'The pilot test with real staff before opening to the public is still pending.',
      'The online payment gateway has not been chosen yet.',
      'Real email sending (n8n or Resend), and the final brand and logo.',
      "The API on Render's free plan is slow on the first load after a while without use.",
    ],
    gallery: [
      { src: clienteCarta, caption: "Customer's menu", phone: true },
      { src: clientePago, caption: 'Paying with Yape or Plin', phone: true },
      { src: mesero, caption: "Waiter's panel", phone: true },
      { src: barra, caption: 'Bar queue' },
      { src: adminResumen, caption: 'Management overview' },
      { src: adminCarta, caption: 'Menu management' },
      { src: adminMesas, caption: 'Tables and QR codes' },
      { src: adminClub, caption: 'Visitors club' },
      { src: login, caption: 'Staff sign in' },
    ],
  },
}
