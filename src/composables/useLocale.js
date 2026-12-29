import { ref, computed } from 'vue'

const STORAGE_KEY = 'portfolio-locale'

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY) || 'es'
  } catch {
    return 'es'
  }
}

const locale = ref(readStored())

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, locale.value)
  } catch {
    /* almacenamiento no disponible */
  }
}

function toggleLang() {
  locale.value = locale.value === 'es' ? 'en' : 'es'
  persist()
}

function setLocale(next) {
  if (next !== 'es' && next !== 'en') return
  locale.value = next
  persist()
}

const dictionary = {
  es: {
    // About / Home
    greeting: '👋 Hola, soy',
    bio: 'Desarrollador full stack en Lima, Perú. Construyo aplicaciones de principio a fin que ya resuelven problemas de negocios reales: etiquetado industrial, cobranza a cuotas y pedidos en cafeterías.',
    age: 'EDAD',
    years: 'AÑOS',

    // ProjectsCard (bento) + vista Proyectos
    projectsTitle: 'Proyectos y pruebas',
    projectsDesc:
      'Aquí podrás encontrar algunos de mis proyectos, pruebas o experimentos.',
    projectsSubtitle:
      'Aquí encontrarás algunos de mis proyectos y experimentos.',
    filterAll: 'Todos',
    filterSeeLess: 'Ver menos',
    filterMore: 'más',
    projectsEmpty: 'No hay proyectos con esa tecnología todavía.',
    projectDemo: 'Ver demo',
    projectCode: 'Código',
    projectCaseStudy: 'Estudio de caso',

    // Tarjeta de proyecto destacado (home) y página del proyecto
    featuredLabel: 'Proyecto destacado',
    featuredAlso: 'También:',
    featuredSeeMore: 'Ver el proyecto completo',
    projectSeeCase: 'Ver proyecto completo',
    caseBack: '← Volver a proyectos',
    caseProblem: 'El problema',
    caseSolution: 'La solución',
    caseUseCases: 'Casos de uso',
    caseChallenges: 'Retos técnicos y cómo los resolví',
    caseProblemLabel: 'Problema',
    caseSolutionLabel: 'Solución',
    caseArchitecture: 'Arquitectura',
    caseSecurity: 'Seguridad',
    caseOperations: 'Calidad y operación',
    caseStack: 'Tecnologías',
    caseGallery: 'Capturas del sistema',
    caseLabels: 'Etiquetas que imprime',
    casePending: 'Pendientes y limitaciones',
    caseSampleData: 'Las capturas usan datos de ejemplo.',
    caseClose: 'Cerrar',

    // GitHub
    githubTitle: 'Github',
    githubDesc: 'Mi perfil de GitHub, donde subo mis proyectos.',

    // Clima
    weatherClear: 'Despejado',
    weatherPartly: 'Parcialmente nublado',
    weatherCloudy: 'Nublado',
    weatherFog: 'Neblina',
    weatherDrizzle: 'Garúa',
    weatherRain: 'Lluvia',
    weatherStorm: 'Tormenta',

    // Discord
    ctrlDark: 'Tema oscuro',
    ctrlLight: 'Tema claro',
    discordTitle: 'Discord',
    discordLoading: 'Cargando estado...',
    discordOnline: 'En línea',
    discordIdle: 'Ausente',
    discordDnd: 'No molestar',
    discordOffline: 'Desconectado',
    discordUnknown: 'Desconocido',
    discordContact: 'Escríbeme por Discord',
    discordAria: 'Abrir mi perfil de Discord',

    // Spotify / Last.fm
    spotifyLoading: 'Cargando última canción escuchada...',
    spotifyNowPlaying: 'Escuchando ahora',
    spotifyRecent: 'Escuchando recientemente',
    spotifyOfflineTitle: 'Actualmente desconectado',
    spotifyOfflineSubtitle:
      'No hay reproducciones recientes. ¡Regresa más tarde! 😴',

    // CV
    cvTitle: 'Mi CV',
    cvHint: 'Descargar PDF',
    cvAria: 'Descargar CV',

    // Idioma
    langHint: 'Cambiar a inglés',
    langAria: 'Cambiar a inglés',

    // Navegación / 404
    // SEO: título y descripción de cada página
    seoHomeTitle: 'Jheremy Conca — Desarrollador Full Stack en Lima, Perú',
    seoHomeDesc:
      'Portafolio de Jheremy Conca, desarrollador full stack en Lima, Perú. Sistemas en producción con NestJS, Nuxt, TypeScript y Supabase: etiquetado industrial, cobranza a cuotas y pedidos por QR.',
    seoProjectsTitle: 'Proyectos — Jheremy Conca',
    seoProjectsDesc:
      'Proyectos de Jheremy Conca: sistemas en producción, SaaS, ecommerce y experimentos con NestJS, Nuxt, Vue, Supabase y TypeScript.',
    seoNotFoundTitle: 'Página no encontrada — Jheremy Conca',

    backHome: '← Volver al inicio',
    logoAria: 'Ir al inicio',
    footerMadeBy: 'Hecho por',
    notFoundTitle: 'Esta ruta no existe',
    notFoundDesc:
      'Parece que seguiste un enlace roto, o escribiste mal la dirección.',

    // Barra de controles
    ctrlLanguage: 'Idioma',
    ctrlBgColor: 'Color de fondo',
  },
  en: {
    greeting: "👋 Hi, I'm",
    bio: 'Full stack developer based in Lima, Peru. I build applications end to end that already solve real business problems: industrial labeling, installment collections and café ordering.',
    age: 'AGE',
    years: 'YEARS',

    projectsTitle: 'Projects & experiments',
    projectsDesc: "Here you'll find some of my projects, tests or experiments.",
    projectsSubtitle: "Here you'll find some of my projects and experiments.",
    filterAll: 'All',
    filterSeeLess: 'See less',
    filterMore: 'more',
    projectsEmpty: 'No projects with that technology yet.',
    projectDemo: 'View demo',
    projectCode: 'Code',
    projectCaseStudy: 'Case study',
    // Featured project card (home) and project page
    featuredLabel: 'Featured project',
    featuredAlso: 'Also:',
    featuredSeeMore: 'See the full project',
    projectSeeCase: 'See full project',
    caseBack: '← Back to projects',
    caseProblem: 'The problem',
    caseSolution: 'The solution',
    caseUseCases: 'Use cases',
    caseChallenges: 'Technical challenges and how I solved them',
    caseProblemLabel: 'Problem',
    caseSolutionLabel: 'Solution',
    caseArchitecture: 'Architecture',
    caseSecurity: 'Security',
    caseOperations: 'Quality and operations',
    caseStack: 'Tech stack',
    caseGallery: 'System screenshots',
    caseLabels: 'Labels it prints',
    casePending: 'Pending work and limitations',
    caseSampleData: 'Screenshots use sample data.',
    caseClose: 'Close',

    // Featured project card (home)

    githubTitle: 'Github',
    githubDesc: 'My GitHub profile, where I upload my projects.',

    weatherClear: 'Clear',
    weatherPartly: 'Partly cloudy',
    weatherCloudy: 'Cloudy',
    weatherFog: 'Fog',
    weatherDrizzle: 'Drizzle',
    weatherRain: 'Rain',
    weatherStorm: 'Storm',

    ctrlDark: 'Dark theme',
    ctrlLight: 'Light theme',
    discordTitle: 'Discord',
    discordLoading: 'Loading status...',
    discordOnline: 'Online',
    discordIdle: 'Idle',
    discordDnd: 'Do not disturb',
    discordOffline: 'Offline',
    discordUnknown: 'Unknown',
    discordContact: 'Message me on Discord',
    discordAria: 'Open my Discord profile',

    spotifyLoading: 'Loading last played track...',
    spotifyNowPlaying: 'Now playing',
    spotifyRecent: 'Recently played',
    spotifyOfflineTitle: 'Currently offline',
    spotifyOfflineSubtitle: 'No recent plays. Come back later! 😴',

    cvTitle: 'My Resume',
    cvHint: 'Download PDF',
    cvAria: 'Download CV',

    langHint: 'Switch to Spanish',
    langAria: 'Switch to Spanish',

    // SEO: title and description of each page
    seoHomeTitle: 'Jheremy Conca — Full Stack Developer in Lima, Peru',
    seoHomeDesc:
      'Portfolio of Jheremy Conca, a full stack developer in Lima, Peru. Production systems built with NestJS, Nuxt, TypeScript and Supabase: industrial labeling, installment collections and QR ordering.',
    seoProjectsTitle: 'Projects — Jheremy Conca',
    seoProjectsDesc:
      'Projects by Jheremy Conca: production systems, SaaS, ecommerce and experiments with NestJS, Nuxt, Vue, Supabase and TypeScript.',
    seoNotFoundTitle: 'Page not found — Jheremy Conca',

    backHome: '← Back to home',
    logoAria: 'Go to home',
    footerMadeBy: 'Made by',
    notFoundTitle: "This route doesn't exist",
    notFoundDesc:
      'Looks like you followed a broken link, or mistyped the address.',

    ctrlLanguage: 'Language',
    ctrlBgColor: 'Background color',
  },
}

const t = computed(() => dictionary[locale.value])

export function useLocale() {
  return { locale, toggleLang, setLocale, t }
}
