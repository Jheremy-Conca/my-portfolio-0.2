// Lista de proyectos del portafolio. La usan la vista /projects y la
// tarjeta destacada del home (FeaturedProjectCard), que muestra el que
// tiene `featured: true`.
import gestionRolesImg from '../assets/projects/gestion-roles/usuarios.png'
import gestionAcademicaImg from '../assets/projects/gestion-academica/dashboard.png'
import clinicaAmbulatoriaImg from '../assets/projects/clinica-ambulatoria/menu-principal.png'
import salesDashboardImg from '../assets/projects/sales-live-dashboard/dashboard.png'
import cercayaImg from '../assets/projects/cercaya/mapa.png'
import ecommerceImg from '../assets/projects/ecommerce/dashboard.png'
import reservafyImg from '../assets/projects/reservafy/dashboard.png'
import etiquetadoImg from '../assets/projects/chemical/chemical.png'

export const projects = [
  {
    title: 'Sistema de Gestión — Excellence Chemical S.A.C.',
    featured: true,
    description:
      'Sistema en producción para Excellence Chemical S.A.C.: etiquetado de insumos con QR, documentación ISO y KPIs, pedidos, cotizaciones y gestión de usuarios. API REST (NestJS + Prisma + PostgreSQL), panel administrativo (Nuxt/Vue) y un agente de impresión standalone que controla una impresora térmica Epson vía PowerShell/GDI+. Incluye etiquetas con rombo de seguridad NFPA 704, permisos granulares por rol y una cola de trabajos por polling para imprimir desde una laptop remota sin exponer puertos.',
    image: etiquetadoImg,
    demoUrl: 'https://sistema-de-etiquetado-v2-frontend.vercel.app',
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
    // Privado por ahora: hay que compartirlo como público desde Claude
    // (menú Compartir → "Make public") para que el enlace funcione.
    caseStudyUrl: 'https://claude.ai/artifact/P2qs7jHhKww6nGvzXVEyXZ',
    // Resumen corto para la tarjeta destacada del home.
    summary: {
      es: 'Sistema de gestión para una empresa química: etiquetado de insumos con QR, documentación ISO, KPIs, pedidos y cotizaciones, con un agente que imprime en una impresora térmica.',
      en: 'Management system for a chemical company: QR labeling of supplies, ISO documentation, KPIs, orders and quotes, plus an agent that prints to a thermal printer.',
    },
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
    accentColor: '#0d9488',
  },
  {
    title: 'Cuotero — Cobranza de ventas a cuotas',
    description:
      'Sistema de cobranza de ventas a cuotas para una tienda. Incluye una PWA para que el cobrador registre pagos en la calle desde el celular, que funciona sin conexión. API en Hono sobre Cloudflare, con datos en Supabase.',
    image: '',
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
  },
  {
    title: 'Finanzas — App de finanzas personales',
    description:
      'App de finanzas personales con metas y fondos de ahorro. Backend en NestJS con TypeScript y Prisma, respaldado por 159 pruebas automatizadas.',
    image: '',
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
  },
  {
    title: 'Café Central — Pedidos por QR',
    description:
      'Sistema de pedidos para cafeterías: el cliente pide escaneando el QR de su mesa y paga con Yape o Plin, y el negocio sigue los pedidos en paneles en tiempo real con Supabase Realtime.',
    image: '',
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
  },
  {
    title: 'El Peregrino — Juego pixel art (en desarrollo)',
    description:
      'Juego pixel art para estudiar doctrina adventista de forma entretenida. Hecho con Phaser 3 dentro de Nuxt, instalable como PWA y jugable sin conexión.',
    image: '',
    demoUrl: 'https://jheremy-conca.github.io/PEREGRINO/',
    repoUrl: 'https://github.com/Jheremy-Conca/PEREGRINO',
    stack: ['Phaser 3', 'Nuxt', 'PWA'],
    accentColor: '#8b5cf6',
  },
  {
    title: 'Reservafy — SaaS de Reservas Online',
    description:
      'SaaS multi-tenant de reservas de citas para negocios de servicios (spas, consultorios, peluquerías). Página pública de reserva sin necesidad de cuenta con cálculo de horarios disponibles, panel de administrador con dashboard y calendario, y pagos vía MercadoPago (Yape incluido) más un flujo manual de respaldo para Plin. Auth con JWT (access token + refresh en cookie httpOnly) y aislamiento de datos por negocio.',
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
      'Ecommerce Full Stack con catálogo, carrito, checkout con pago real (Stripe) y generación automática de boleta en PDF. Incluye panel de administrador completo: dashboard con gráficos (sparkline, barras, donut, todo en SVG/CSS puro sin librerías), gestión de productos con carrusel de imágenes, categorías y pedidos, todo conectado a la API real.',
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
      'Aplicación de escritorio en Java (Swing) para la gestión integral de una clínica ambulatoria: registro de pacientes, médicos y consultorios, agendamiento de citas médicas, diagnósticos y generación de comprobantes de pago (boletas/facturas) en PDF. Arquitectura MVC con DAOs, persistencia en MySQL y aplicación de los cuatro pilares de la POO.',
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
      'Plataforma de lugares y reseñas con búsqueda geoespacial: permite registrar lugares, calificarlos con reseñas y fotos, y encontrar los más cercanos según tu ubicación usando PostGIS. Incluye autenticación JWT, subida de imágenes a Cloudinary y mapa interactivo con Leaflet.',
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

export const featuredProject = projects.find((p) => p.featured) ?? projects[0]
