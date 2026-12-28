// Estudio de caso de Finanzas (app de finanzas personales).
// Lo muestra la vista /projects/finanzas (views/ProjectDetail.vue).
// Las capturas usan datos de ejemplo.
import portada from '../../assets/projects/finanzas/caso/portada.webp'
import inicio from '../../assets/projects/finanzas/caso/inicio.webp'
import anotarGasto from '../../assets/projects/finanzas/caso/anotar-gasto.webp'
import metas from '../../assets/projects/finanzas/caso/metas.webp'
import corregirSaldo from '../../assets/projects/finanzas/caso/corregir-saldo.webp'
import plan from '../../assets/projects/finanzas/caso/plan.webp'
import prestamo from '../../assets/projects/finanzas/caso/prestamo.webp'
import movimientos from '../../assets/projects/finanzas/caso/movimientos.webp'
import reportes from '../../assets/projects/finanzas/caso/reportes.webp'
import categorias from '../../assets/projects/finanzas/caso/categorias.webp'
import respaldo from '../../assets/projects/finanzas/caso/respaldo.webp'
import inicioOscuro from '../../assets/projects/finanzas/caso/inicio-oscuro.webp'
import escritorio from '../../assets/projects/finanzas/caso/escritorio.webp'
import swagger from '../../assets/projects/finanzas/caso/swagger.webp'

export default {
  slug: 'finanzas',
  title: 'Finanzas',
  client: 'Proyecto personal',
  cover: portada,
  stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Nuxt 4', 'PWA'],
  es: {
    status: 'En uso personal',
    summary:
      'App de finanzas personales para el celular: anoto un gasto en segundos, veo cuánto puedo gastar este mes y sigo mis fondos de ahorro, metas y préstamo. La uso a diario.',
    facts: [
      { label: 'Usuario', value: 'Yo mismo: una sola cuenta' },
      { label: 'Tipo', value: 'PWA instalable en el celular' },
      { label: 'Mi rol', value: 'Diseño y desarrollo completo' },
      {
        label: 'Pruebas',
        value: '159 automatizadas (95 en la API, 64 en la web)',
      },
    ],
    problem: {
      intro:
        'Llevaba mis cuentas en hojas de cálculo y notas, y no me daban respuestas claras:',
      items: [
        'No sabía cuánto podía gastar en lo que quedaba del mes sin tocar mis ahorros.',
        'Mover dinero a un fondo de ahorro se confundía con un gasto.',
        'Corregir un saldo a mano borraba el rastro de por qué cambió.',
        'No había forma de comparar lo que planeaba cada mes con lo que realmente pasaba.',
        'Anotar un gasto en el celular tomaba demasiados pasos, así que dejaba de hacerlo.',
      ],
    },
    solution: {
      intro:
        'Hice una API en NestJS con reglas estrictas para el dinero y una PWA en Nuxt pensada para usarse con una mano.',
      modules: [
        {
          icon: 'mdi:wallet-outline',
          name: 'Fondos y metas',
          text: 'El dinero se reparte en fondos (disponible, gastos personales, emergencia…). Cada saldo se calcula desde los movimientos y cada meta muestra su avance y el mes estimado.',
        },
        {
          icon: 'mdi:swap-horizontal',
          name: 'Movimientos',
          text: 'Gastos, ingresos, transferencias entre fondos, pagos del préstamo y ajustes. Se buscan, filtran, editan y eliminan.',
        },
        {
          icon: 'mdi:calendar-check',
          name: 'Día de pago y plan',
          text: 'Ingreso el sueldo, la app propone el reparto del mes, lo ajusto y lo confirmo. Después compara lo planeado con lo real.',
        },
        {
          icon: 'mdi:bank-outline',
          name: 'Préstamo',
          text: 'Pagos, deuda restante, fecha estimada de término e interés opcional.',
        },
        {
          icon: 'mdi:chart-donut',
          name: 'Reportes',
          text: 'Gastos por categoría de cada mes y evolución del ahorro, en gráfico y en tabla.',
        },
        {
          icon: 'mdi:database-export-outline',
          name: 'Respaldo',
          text: 'Exportación a JSON y CSV, y restauración desde el JSON en una sola transacción.',
        },
      ],
    },
    useCases: [
      {
        who: 'Al gastar en la calle',
        what: 'Abro la app instalada, toco "Anotar gasto" y en menos de 10 segundos queda registrado, con la última categoría usada primero.',
      },
      {
        who: 'El día de pago',
        what: 'Ingreso lo que cobré, reviso el reparto propuesto entre fondos y metas, y lo confirmo. Si falta o sobra dinero, me avisa.',
      },
      {
        who: 'A fin de mes',
        what: 'Comparo el plan con lo real y reviso en qué categorías gasté más.',
      },
      {
        who: 'Cuando un saldo no cuadra',
        what: 'Registro un ajuste con su motivo en vez de editar el número, así queda el rastro.',
      },
    ],
    challenges: [
      {
        problem: 'Los decimales generan errores de redondeo con el dinero.',
        solution:
          'Todo el dinero se guarda y viaja como enteros en céntimos (S/ 12.50 = 1250). Solo se convierte a soles al mostrarlo o al leer lo que escribo.',
      },
      {
        problem: 'Un saldo editable termina sin coincidir con la historia.',
        solution:
          'No existe una columna de saldo: se calcula sumando entradas y restando salidas. Para corregirlo hay un movimiento de ajuste con nota obligatoria.',
      },
      {
        problem: 'Datos inválidos podían colarse por un error en el código.',
        solution:
          'La propia base de datos rechaza movimientos inválidos con reglas CHECK (monto ≤ 0 o forma incorrecta según el tipo).',
      },
      {
        problem:
          'La cookie de sesión SameSite=Strict no funciona si la web y la API están en dominios distintos, y no quería pagar un dominio.',
        solution:
          'La API sirve también la web compilada desde el mismo origen, así la cookie funciona en el plan gratis de Render.',
      },
      {
        problem: 'Mantener los tipos del frontend iguales a la API.',
        solution:
          'La API exporta su esquema OpenAPI y el cliente HTTP del frontend se genera a partir de él con @hey-api/openapi-ts.',
      },
      {
        problem: 'Comprobar que el plan de ahorro de todo el año cierra bien.',
        solution:
          'Una prueba de integración confirma los 12 meses del plan 2027, hace las compras previstas y verifica los saldos finales de cada fondo y la deuda en cero.',
      },
    ],
    architecture: [
      'PWA en Nuxt 4 con TypeScript, instalable y con modo claro y oscuro.',
      'API REST en NestJS con Prisma 7 sobre PostgreSQL, documentada con OpenAPI.',
      'La API entrega también la web compilada: un solo origen en Render y la base en Supabase, sin comprar dominio.',
      'El service worker guarda solo el cascarón de la app; los datos financieros siempre vienen de la red.',
    ],
    security: [
      'Contraseña con Argon2id (mínimo 12 caracteres) y un solo usuario, sin registro público.',
      'Sesión en cookie httpOnly, SameSite=Strict y Secure; en la base solo se guarda el hash del token.',
      'Protección CSRF con cabecera X-CSRF-Token y comprobación de Origin.',
      'Límite de 5 intentos de login por IP cada 15 minutos, cabeceras con Helmet y validación estricta.',
      'CSV protegido contra fórmulas de Excel. Sin conexión a bancos ni datos de tarjetas.',
    ],
    operations: [
      '26 pruebas unitarias y 69 de integración contra una base de pruebas separada.',
      '64 pruebas en la web con Vitest y Vue Test Utils.',
      'TypeScript estricto, oxlint y ESLint.',
      'Migraciones de Prisma y respaldo JSON para restaurar todo en una transacción.',
    ],
    stackGroups: [
      {
        name: 'Backend',
        items: [
          'NestJS',
          'TypeScript',
          'Prisma 7',
          'PostgreSQL',
          'Argon2id',
          'Helmet',
          'OpenAPI',
        ],
      },
      {
        name: 'Frontend',
        items: [
          'Nuxt 4',
          'Vue 3',
          'TypeScript',
          'Tailwind CSS 4',
          'PWA',
          '@hey-api/openapi-ts',
        ],
      },
      { name: 'Pruebas', items: ['Vitest', 'Vue Test Utils', 'Pruebas e2e'] },
      {
        name: 'Infraestructura',
        items: ['Render', 'Supabase', 'Docker (desarrollo)'],
      },
    ],
    pending: [
      'Sin conexión se ve la app, pero no los datos: a propósito, no se guarda información financiera en el celular.',
      'El plan gratis de Render se duerme y el primer acceso tarda cerca de un minuto.',
      'El plan gratis de Supabase no hace copias automáticas: hay que descargar el respaldo JSON con regularidad.',
    ],
    gallery: [
      { src: inicio, caption: 'Inicio: cuánto puedo gastar', phone: true },
      { src: anotarGasto, caption: 'Anotar un gasto', phone: true },
      { src: metas, caption: 'Fondos y metas', phone: true },
      { src: plan, caption: 'Plan frente a lo real', phone: true },
      { src: prestamo, caption: 'Préstamo', phone: true },
      { src: movimientos, caption: 'Movimientos', phone: true },
      { src: reportes, caption: 'Reportes', phone: true },
      {
        src: corregirSaldo,
        caption: 'Corregir un saldo con motivo',
        phone: true,
      },
      { src: categorias, caption: 'Categorías', phone: true },
      { src: respaldo, caption: 'Respaldo', phone: true },
      { src: inicioOscuro, caption: 'Modo oscuro', phone: true },
      { src: escritorio, caption: 'En la computadora' },
      { src: swagger, caption: 'Documentación de la API (Swagger)' },
    ],
  },
  en: {
    status: 'In personal use',
    summary:
      'Personal finance app for my phone: I log an expense in seconds, see how much I can spend this month and track my savings funds, goals and loan. I use it every day.',
    facts: [
      { label: 'User', value: 'Me: a single account' },
      { label: 'Type', value: 'Installable PWA for the phone' },
      { label: 'My role', value: 'Full design and development' },
      {
        label: 'Tests',
        value: '159 automated (95 in the API, 64 in the web app)',
      },
    ],
    problem: {
      intro:
        "I kept my accounts in spreadsheets and notes, and they didn't give me clear answers:",
      items: [
        'I did not know how much I could spend for the rest of the month without touching my savings.',
        'Moving money into a savings fund got mixed up with spending.',
        'Fixing a balance by hand erased the trail of why it changed.',
        'There was no way to compare what I planned each month with what actually happened.',
        'Logging an expense on the phone took too many steps, so I stopped doing it.',
      ],
    },
    solution: {
      intro:
        'I built a NestJS API with strict money rules and a Nuxt PWA designed for one-handed use.',
      modules: [
        {
          icon: 'mdi:wallet-outline',
          name: 'Funds and goals',
          text: 'Money is split into funds (available, personal spending, emergency…). Each balance is calculated from movements and each goal shows its progress and estimated month.',
        },
        {
          icon: 'mdi:swap-horizontal',
          name: 'Movements',
          text: 'Expenses, income, transfers between funds, loan payments and adjustments. They can be searched, filtered, edited and deleted.',
        },
        {
          icon: 'mdi:calendar-check',
          name: 'Payday and plan',
          text: "I enter my salary, the app proposes the month's split, I adjust it and confirm. Then it compares the plan with what really happened.",
        },
        {
          icon: 'mdi:bank-outline',
          name: 'Loan',
          text: 'Payments, remaining debt, estimated payoff date and optional interest.',
        },
        {
          icon: 'mdi:chart-donut',
          name: 'Reports',
          text: 'Spending by category each month and savings over time, as a chart and a table.',
        },
        {
          icon: 'mdi:database-export-outline',
          name: 'Backup',
          text: 'Export to JSON and CSV, and restore from the JSON in a single transaction.',
        },
      ],
    },
    useCases: [
      {
        who: 'Spending on the go',
        what: 'I open the installed app, tap "Log expense" and it is saved in under 10 seconds, with the last category used first.',
      },
      {
        who: 'On payday',
        what: 'I enter what I was paid, review the proposed split between funds and goals, and confirm it. If money is missing or left over, it warns me.',
      },
      {
        who: 'At the end of the month',
        what: 'I compare the plan with what happened and check which categories I spent most on.',
      },
      {
        who: "When a balance doesn't match",
        what: 'I record an adjustment with a reason instead of editing the number, so the trail stays.',
      },
    ],
    challenges: [
      {
        problem: 'Decimals cause rounding errors with money.',
        solution:
          'All money is stored and sent as integer cents (S/ 12.50 = 1250). It is only converted to soles for display or when reading what I type.',
      },
      {
        problem: 'An editable balance ends up not matching the history.',
        solution:
          'There is no balance column: it is calculated by adding inflows and subtracting outflows. To fix it there is an adjustment movement with a required note.',
      },
      {
        problem: 'Invalid data could slip in through a bug in the code.',
        solution:
          'The database itself rejects invalid movements with CHECK rules (amount ≤ 0 or the wrong shape for the type).',
      },
      {
        problem:
          "A SameSite=Strict session cookie doesn't work if the web app and API are on different domains, and I didn't want to pay for a domain.",
        solution:
          "The API also serves the built web app from the same origin, so the cookie works on Render's free plan.",
      },
      {
        problem: 'Keeping frontend types in sync with the API.',
        solution:
          "The API exports its OpenAPI schema and the frontend's HTTP client is generated from it with @hey-api/openapi-ts.",
      },
      {
        problem: "Checking that the whole year's savings plan adds up.",
        solution:
          "An integration test confirms all 12 months of the 2027 plan, makes the planned purchases and checks each fund's final balance and zero debt.",
      },
    ],
    architecture: [
      'Nuxt 4 PWA in TypeScript, installable, with light and dark mode.',
      'NestJS REST API with Prisma 7 on PostgreSQL, documented with OpenAPI.',
      'The API also serves the built web app: a single origin on Render and the database on Supabase, no domain purchase needed.',
      'The service worker caches only the app shell; financial data always comes from the network.',
    ],
    security: [
      'Argon2id password (at least 12 characters) and a single user, with no public sign-up.',
      'Session in an httpOnly, SameSite=Strict, Secure cookie; only the token hash is stored in the database.',
      'CSRF protection with an X-CSRF-Token header and Origin checks.',
      'Login limited to 5 attempts per IP every 15 minutes, Helmet headers and strict validation.',
      'CSV protected against Excel formulas. No bank connections or card data.',
    ],
    operations: [
      '26 unit tests and 69 integration tests against a separate test database.',
      '64 web app tests with Vitest and Vue Test Utils.',
      'Strict TypeScript, oxlint and ESLint.',
      'Prisma migrations and a JSON backup to restore everything in one transaction.',
    ],
    stackGroups: [
      {
        name: 'Backend',
        items: [
          'NestJS',
          'TypeScript',
          'Prisma 7',
          'PostgreSQL',
          'Argon2id',
          'Helmet',
          'OpenAPI',
        ],
      },
      {
        name: 'Frontend',
        items: [
          'Nuxt 4',
          'Vue 3',
          'TypeScript',
          'Tailwind CSS 4',
          'PWA',
          '@hey-api/openapi-ts',
        ],
      },
      { name: 'Testing', items: ['Vitest', 'Vue Test Utils', 'e2e tests'] },
      {
        name: 'Infrastructure',
        items: ['Render', 'Supabase', 'Docker (development)'],
      },
    ],
    pending: [
      'Offline you see the app but not the data: on purpose, no financial information is stored on the phone.',
      "Render's free plan sleeps, and the first visit takes about a minute.",
      "Supabase's free plan has no automatic backups: the JSON backup has to be downloaded regularly.",
    ],
    gallery: [
      { src: inicio, caption: 'Home: how much I can spend', phone: true },
      { src: anotarGasto, caption: 'Logging an expense', phone: true },
      { src: metas, caption: 'Funds and goals', phone: true },
      { src: plan, caption: 'Plan versus actual', phone: true },
      { src: prestamo, caption: 'Loan', phone: true },
      { src: movimientos, caption: 'Movements', phone: true },
      { src: reportes, caption: 'Reports', phone: true },
      {
        src: corregirSaldo,
        caption: 'Fixing a balance with a reason',
        phone: true,
      },
      { src: categorias, caption: 'Categories', phone: true },
      { src: respaldo, caption: 'Backup', phone: true },
      { src: inicioOscuro, caption: 'Dark mode', phone: true },
      { src: escritorio, caption: 'On a computer' },
      { src: swagger, caption: 'API documentation (Swagger)' },
    ],
  },
}
