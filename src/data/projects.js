// Lista de proyectos del portafolio (vista /projects).
import gestionRolesImg from '../assets/projects/gestion-roles/usuarios.webp'
import gestionAcademicaImg from '../assets/projects/gestion-academica/dashboard.webp'
import clinicaAmbulatoriaImg from '../assets/projects/clinica-ambulatoria/menu-principal.webp'
import salesDashboardImg from '../assets/projects/sales-live-dashboard/dashboard.webp'
import cercayaImg from '../assets/projects/cercaya/mapa.webp'
import ecommerceImg from '../assets/projects/ecommerce/dashboard.webp'
import reservafyImg from '../assets/projects/reservafy/dashboard.webp'
import etiquetadoImg from '../assets/projects/chemical/chemical.webp'
import cuoteroImg from '../assets/projects/cuotero/portada.webp'
import finanzasImg from '../assets/projects/finanzas/portada.webp'
import cafeteriaImg from '../assets/projects/cafeteria/resumen.webp'
import lotivaImg from '../assets/projects/lotiva/caso/proformas.webp'
import peregrinoImg from '../assets/projects/peregrino/juego.webp'

export const projects = [
  {
    title: 'Sistema de Gestión — Excellence Chemical S.A.C.',
    description:
      'Sistema en producción para una empresa química: etiquetado de insumos con QR, documentación ISO, KPIs, pedidos y cotizaciones. API en NestJS, panel en Nuxt y un agente que imprime en una impresora térmica.',
    image: etiquetadoImg,
    repos: [
      {
        label: 'Frontend',
        url: 'https://github.com/ExcellenceChemical-Sistemas/Sistema-de-Etiquetado-v2-Frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/ExcellenceChemical-Sistemas/Sistema-de-Etiquetado-v2-Backend',
      },
      {
        label: 'Agente de impresión',
        url: 'https://github.com/ExcellenceChemical-Sistemas/agente-impresion',
      },
    ],
    stack: [
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Supabase',
      'Nuxt 4',
      'Vue 3',
      'Tailwind',
      'TanStack Query',
      'Node.js',
      'TypeScript',
      'Puppeteer',
      'PowerShell/GDI+',
    ],
    accentColor: '#7552a1',
    // Página con el proyecto completo (views/ProjectDetail.vue).
    caseRoute: '/projects/sistema-de-gestion',
  },
  {
    title: 'Cuotero — Cobranza de ventas a cuotas',
    description:
      'Sistema de cobranza de ventas a cuotas para una tienda. Incluye una PWA para que el cobrador registre pagos en la calle desde el celular, que funciona sin conexión. API en Hono sobre Cloudflare, con datos en Supabase.',
    image: cuoteroImg,
    demoUrl: '',
    repos: [
      {
        label: 'Frontend',
        url: 'https://github.com/Jheremy-Conca/Cuotero-frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/Jheremy-Conca/Cuotero-backend',
      },
    ],
    stack: ['Nuxt 4', 'PWA', 'Hono', 'Cloudflare', 'Supabase', 'TypeScript'],
    accentColor: '#f59e0b',
    caseRoute: '/projects/cuotero',
  },
  {
    title: 'Finanzas — App de finanzas personales',
    description:
      'App de finanzas personales con metas y fondos de ahorro. API en NestJS con TypeScript y Prisma, y 159 pruebas automatizadas entre la API y la web.',
    image: finanzasImg,
    demoUrl: '',
    repos: [
      {
        label: 'Frontend',
        url: 'https://github.com/Jheremy-Conca/-App-personal-finanzas-frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/Jheremy-Conca/-App-personal-finanzas-backend',
      },
    ],
    stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Nuxt 4', 'Vitest'],
    accentColor: '#22c55e',
    caseRoute: '/projects/finanzas',
  },
  {
    title: 'Café Central — Pedidos por QR',
    description:
      'Sistema de pedidos para cafeterías: el cliente pide escaneando el QR de su mesa y paga con Yape o Plin, y el negocio sigue los pedidos en paneles en tiempo real con Supabase Realtime.',
    image: cafeteriaImg,
    demoUrl: '',
    repos: [
      {
        label: 'Frontend',
        url: 'https://github.com/Jheremy-Conca/cafeteria-frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/Jheremy-Conca/cafeteria-backend',
      },
    ],
    stack: ['NestJS', 'Supabase', 'Supabase Realtime', 'Nuxt UI', 'Nuxt 4'],
    accentColor: '#a16207',
    caseRoute: '/projects/cafe-central',
  },
  {
    title: 'Lotiva — ERP para insumos químicos (en desarrollo)',
    description:
      'ERP para una distribuidora de insumos químicos: proformas, inventario por lotes y vencimientos, compras, pedidos, despacho y factura y boleta. Monorepo con NestJS y Next.js, datos aislados con RLS y más de 700 pruebas automatizadas.',
    image: lotivaImg,
    demoUrl: '',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'React', 'shadcn/ui'],
    accentColor: '#0e7490',
    caseRoute: '/projects/lotiva',
  },
  {
    title: 'El Peregrino — Juego pixel art (en desarrollo)',
    description:
      'Juego pixel art para estudiar doctrina adventista de forma entretenida. Hecho con Phaser 3 dentro de Nuxt, instalable como PWA y jugable sin conexión.',
    image: peregrinoImg,
    demoUrl: 'https://jheremy-conca.github.io/PEREGRINO/',
    repoUrl: 'https://github.com/Jheremy-Conca/PEREGRINO',
    stack: ['Phaser 3', 'Nuxt', 'PWA'],
    accentColor: '#8b5cf6',
  },
  {
    title: 'Reservafy — SaaS de Reservas Online',
    description:
      'SaaS de reservas de citas para spas, consultorios y peluquerías. Los clientes reservan sin crear cuenta y pagan con MercadoPago o Yape; el negocio gestiona todo desde un panel con calendario.',
    image: reservafyImg,
    demoUrl: 'https://frontend-xi-cyan-95.vercel.app',
    repoUrl: 'https://github.com/Jheremy-Conca/reservafy',
    stack: [
      'Nuxt 3',
      'Tailwind',
      'shadcn-vue',
      'Node.js',
      'Express',
      'Prisma',
      'Supabase',
      'JWT',
      'MercadoPago',
    ],
    accentColor: '#ec4899',
  },
  {
    title: 'Ecommerce — Tienda + Panel de Administrador',
    description:
      'Tienda online con carrito, pago real con Stripe y boleta en PDF automática. Incluye un panel de administrador con gráficos hechos en SVG puro, gestión de productos, categorías y pedidos.',
    image: ecommerceImg,
    demoUrl: 'https://ecommerce-seven-theta-17.vercel.app',
    repoUrl: 'https://github.com/Jheremy-Conca/ECOMMERCE',
    stack: [
      'Nuxt 3',
      'Pinia',
      'Tailwind',
      'Node.js',
      'Express',
      'Prisma',
      'Supabase',
      'Stripe',
      'Cloudinary',
    ],
    accentColor: '#00d68f',
  },
  {
    title: 'Sistema de Gestión de Roles y Usuarios',
    description:
      'Sistema Full Stack para gestión de usuarios, roles y permisos. Incluye autenticación JWT, recuperación de contraseña por email, control de acceso basado en permisos y modo oscuro.',
    image: gestionRolesImg,
    demoUrl: 'https://gestion-roles-jheremydev.netlify.app',
    repoUrl: 'https://github.com/Jheremy-Conca/gestion-roles',
    stack: [
      'Vue 3',
      'Vite',
      'Pinia',
      'Node.js',
      'Express',
      'PostgreSQL',
      'JWT',
    ],
    accentColor: '#7c5cff',
  },
  {
    title: 'Sistema de Gestión Académica',
    description:
      'Sistema Full Stack para la administración de alumnos, profesores, cursos, salones e inscripciones. Incluye autenticación JWT con filtros personalizados, formularios reactivos y exportación de datos a Excel.',
    image: gestionAcademicaImg,
    demoUrl: '',
    repos: [
      {
        label: 'Frontend',
        url: 'https://github.com/Jheremy-Conca/frontend-gestion-inscripciones',
      },
      {
        label: 'Backend',
        url: 'https://github.com/Jheremy-Conca/backend-gestion-inscripciones',
      },
    ],
    stack: [
      'Angular',
      'TypeScript',
      'RxJS',
      'Bootstrap 5',
      'Spring Boot',
      'Spring Security',
      'MySQL',
    ],
    accentColor: '#2ecc71',
  },
  {
    title: 'Sistema de Gestión Clínica Ambulatoria',
    description:
      'Aplicación de escritorio en Java (Swing) para una clínica: pacientes, médicos, citas, diagnósticos y comprobantes de pago en PDF. Arquitectura MVC con DAOs y base de datos MySQL.',
    image: clinicaAmbulatoriaImg,
    demoUrl: '',
    repoUrl: 'https://github.com/Jheremy-Conca/PROJECT-POO-CLINICA-INNOVACION',
    stack: ['Java', 'Swing', 'MySQL', 'JDBC', 'OpenPDF', 'MVC'],
    accentColor: '#2980b9',
  },
  {
    title: 'Sales Live Dashboard',
    description:
      'Dashboard de ventas en tiempo real. El backend genera ventas simuladas cada 3 segundos, las persiste en PostgreSQL (Neon) vía Prisma, y las transmite en vivo al frontend por Socket.IO.',
    image: salesDashboardImg,
    demoUrl: 'https://sales-livedashboard.netlify.app',
    repoUrl: 'https://github.com/Jheremy-Conca/sales-live-dashboard',
    stack: [
      'Vue 3',
      'Pinia',
      'Chart.js',
      'Node.js',
      'Express',
      'Socket.IO',
      'PostgreSQL',
      'Prisma',
    ],
    accentColor: '#f39c12',
  },
  {
    title: 'Cercaya',
    description:
      'Plataforma de lugares y reseñas: registra lugares, califícalos con fotos y encuentra los más cercanos a tu ubicación con PostGIS. Mapa interactivo con Leaflet e imágenes en Cloudinary.',
    image: cercayaImg,
    demoUrl: 'https://cercaya.netlify.app',
    repoUrl: 'https://github.com/Jheremy-Conca/cercaya',
    stack: [
      'Vue 3',
      'Vite',
      'Pinia',
      'Leaflet',
      'Node.js',
      'Express',
      'Sequelize',
      'PostgreSQL',
      'PostGIS',
      'JWT',
      'Cloudinary',
    ],
    accentColor: '#e74c3c',
  },
]
