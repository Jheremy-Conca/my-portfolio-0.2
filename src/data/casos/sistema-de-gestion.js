// Estudio de caso completo del Sistema de Gestión de Excellence Chemical.
// Lo muestra la vista /projects/sistema-de-gestion (views/ProjectDetail.vue).
// Las capturas usan datos de ejemplo.
import inicio from '../../assets/projects/chemical/caso/inicio.webp'
import inicioOscuro from '../../assets/projects/chemical/chemical.webp'
import login from '../../assets/projects/chemical/caso/login.webp'
import lotes from '../../assets/projects/chemical/caso/lotes.webp'
import generarEtiqueta from '../../assets/projects/chemical/caso/generar-etiqueta.webp'
import pedidos from '../../assets/projects/chemical/caso/pedidos.webp'
import pedidosIndicadores from '../../assets/projects/chemical/caso/pedidos-indicadores.webp'
import kpisIso from '../../assets/projects/chemical/caso/kpis-iso.webp'
import kpisObsoleto from '../../assets/projects/chemical/caso/kpis-obsoleto.webp'
import kpisPorLeer from '../../assets/projects/chemical/caso/kpis-por-leer.webp'
import kpisListaMaestra from '../../assets/projects/chemical/caso/kpis-lista-maestra.webp'
import kpisLecturas from '../../assets/projects/chemical/caso/kpis-lecturas.webp'
import arquitectura from '../../assets/projects/chemical/caso/arquitectura.webp'
import etiquetaRombo from '../../assets/projects/chemical/caso/etiqueta-con-rombo.webp'
import etiquetaEstandar from '../../assets/projects/chemical/caso/etiqueta-estandar.webp'
import etiquetaNavidad from '../../assets/projects/chemical/caso/etiqueta-estandar-navidad.webp'
import etiquetaCompleta from '../../assets/projects/chemical/caso/etiqueta-completa-rombo-85.webp'
import etiquetaRotulo from '../../assets/projects/chemical/caso/etiqueta-rotulo-20x10.webp'

export default {
  slug: 'sistema-de-gestion',
  title: 'Sistema de Gestión',
  client: 'Excellence Chemical S.A.C.',
  cover: inicio,
  // Captura del sistema en tema oscuro, para el tema oscuro del portafolio
  coverDark: inicioOscuro,
  stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Supabase', 'Nuxt 4', 'TypeScript'],
  es: {
    status: 'En producción',
    summary:
      'Sistema de gestión para una empresa química: etiquetado de insumos con QR, documentación ISO, KPIs, pedidos y cotizaciones, con un agente que imprime en una impresora térmica.',
    facts: [
      { label: 'Cliente', value: 'Excellence Chemical S.A.C.' },
      { label: 'Tipo', value: 'Sistema interno en producción' },
      { label: 'Mi rol', value: 'Desarrollo full stack: API, panel web y agente de impresión' },
      { label: 'Piezas', value: 'API REST · Aplicación web · Agente de Windows' },
    ],
    problem: {
      intro:
        'Antes del sistema, los procesos de la empresa vivían en Excel, Google Drive y correos sueltos. Eso traía problemas concretos:',
      items: [
        'Las etiquetas de los insumos se armaban a mano, sin un formato único ni forma de verificar de qué lote venía cada envase.',
        'Los documentos ISO estaban en carpetas compartidas: no había control de quién podía verlos o descargarlos, ni registro de quién los leyó.',
        'Los documentos que dejaban de estar vigentes se borraban o se mezclaban con los actuales, y nadie llevaba la revisión anual.',
        'No había forma de medir cuánto tardaba un pedido en cada etapa ni si se cumplía el tiempo de entrega.',
        'Las fechas de las cotizaciones se podían editar después, así que los indicadores comerciales no eran confiables.',
      ],
    },
    solution: {
      intro:
        'Construí un sistema con tres piezas que trabajan juntas: una API REST, una aplicación web y un agente que imprime en la PC que tiene la impresora.',
      modules: [
        {
          icon: 'mdi:tag-outline',
          name: 'Etiquetado',
          text: 'Fabricantes, proveedores y productos con su ficha de seguridad. El sistema lee los datos GHS del PDF, con OCR si es un escaneo. Lotes con su COA, plantillas, vista previa e impresión de etiquetas con rombo NFPA 704 y un QR verificable.',
        },
        {
          icon: 'mdi:folder-lock-outline',
          name: 'KPIs y documentación ISO',
          text: 'Carpetas por año y por proceso, con cinco permisos independientes (ver, descargar, adjuntar, editar, eliminar). Visores de PDF, Word, Excel y PowerPoint en el navegador, paso a Obsoleto con motivo, lista maestra, revisión anual, confirmación de lectura y registro de actividad. Pensado para la cláusula 7.5 de ISO 9001.',
        },
        {
          icon: 'mdi:truck-delivery-outline',
          name: 'Pedidos',
          text: 'Cada pedido pasa por etapas (recibido → preparación → salida → entrega). El estado se calcula de las fechas, hay un enlace público de seguimiento y un indicador de tiempo de entrega que se exporta a PDF y Excel.',
        },
        {
          icon: 'mdi:briefcase-outline',
          name: 'Cotizaciones',
          text: 'Seguimiento del proceso comercial con fechas protegidas, auditoría contra la edición retroactiva y alertas de integridad.',
        },
        {
          icon: 'mdi:bell-outline',
          name: 'Alertas',
          text: 'Bandeja de notificaciones internas y Web Push por pedidos y cotizaciones demorados, un resumen diario y avisos semanales de documentos ISO por revisar o por leer.',
        },
        {
          icon: 'mdi:account-lock-outline',
          name: 'Usuarios y seguridad',
          text: 'Permisos por módulo, desactivación de cuentas, enlaces de recuperación, verificación en dos pasos (TOTP) y auditoría de cada cambio.',
        },
      ],
    },
    useCases: [
      {
        who: 'Almacén / producción',
        what: 'Elige el lote, ve la vista previa de la etiqueta y la manda a imprimir. El agente la imprime en la Epson en segundos.',
      },
      {
        who: 'Cliente que recibe el producto',
        what: 'Escanea el QR del envase y abre una página pública con la trazabilidad de esa etiqueta, el COA y la ficha de seguridad.',
      },
      {
        who: 'Responsable de calidad (ISO)',
        what: 'Sube documentos, los pasa a Obsoleto con un motivo, revisa la lista maestra y ve quién leyó cada documento.',
      },
      {
        who: 'Personal con acceso de solo lectura',
        what: 'Abre los documentos dentro del sistema y confirma su lectura, sin poder descargarlos ni imprimirlos.',
      },
      {
        who: 'Logística',
        what: 'Registra las etapas de cada pedido y comparte un enlace de seguimiento con el cliente.',
      },
      {
        who: 'Gerencia y ventas',
        what: 'Revisa indicadores de tiempo de entrega y del proceso comercial, y los exporta a PDF o Excel.',
      },
    ],
    challenges: [
      {
        problem:
          'Desde algunas redes de Perú no se puede acceder a onrender.com, donde está la API.',
        solution:
          'El frontend corre en un Cloudflare Worker que reenvía /api y /supabase. Nadie llama a Render directamente y el proxy se autentica con un token propio.',
      },
      {
        problem:
          'Imprimir desde un sistema en la nube en una impresora conectada a una PC de la oficina, sin abrir puertos.',
        solution:
          'Un agente de Windows consulta cada 3 segundos los trabajos pendientes, dibuja la etiqueta con Handlebars y Puppeteer a 360 dpi, la imprime con PowerShell y GDI+ y reporta el resultado.',
      },
      {
        problem:
          'Un servicio de Windows no ve las impresoras del usuario.',
        solution:
          'El agente arranca como tarea programada al iniciar sesión, se reinicia si se cae, rota sus logs y nunca abre dos instancias.',
      },
      {
        problem:
          'Si la impresora se queda sin papel o tinta, los trabajos fallaban.',
        solution:
          'El agente informa el estado de la impresora cada 15 segundos. Si hay un problema, el sistema avisa y deja los trabajos en espera en vez de marcarlos como error.',
      },
      {
        problem:
          'El rótulo de 20 × 10 cm es más ancho que lo que acepta la Epson (108 mm).',
        solution: 'Esas plantillas se imprimen giradas 90°, con el sentido configurable.',
      },
      {
        problem:
          'Algunas personas debían poder leer documentos ISO, pero no descargarlos ni reenviarlos.',
        solution:
          'El visor recibe los bytes detrás de la sesión, sin un enlace que funcione fuera del sistema, y bloquea clic derecho, guardar e imprimir para quien solo puede ver.',
      },
      {
        problem: 'Los PowerPoint no se pueden mostrar en el navegador.',
        solution:
          'El backend los convierte a PDF con LibreOffice la primera vez y los guarda, así se ven con el mismo visor de PDF.',
      },
      {
        problem: 'Muchas fichas de seguridad llegaban escaneadas.',
        solution:
          'La lectura automática de datos GHS usa pdftoppm y Tesseract cuando el PDF no tiene texto.',
      },
      {
        problem:
          'Que una ruta nueva quedara sin protección por olvido.',
        solution:
          'Un test recorre todas las rutas de la API y hace fallar la CI si alguna queda sin guard de sesión o sin permiso.',
      },
    ],
    security: [
      'Row Level Security activo en todas las tablas: la clave pública de Supabase no da acceso a los datos.',
      'Permisos verificados en el servidor, no solo ocultos en la interfaz.',
      'Verificación en dos pasos (TOTP), que puede exigirse a los administradores.',
      'Auditoría de permisos, cuentas, fechas de cotizaciones y actividad sobre documentos.',
      'Límite de peticiones por IP y QR con un token imposible de adivinar, con fecha de vencimiento.',
      'El agente de impresión se autentica con un token comparado en tiempo constante.',
    ],
    operations: [
      'CI en GitHub Actions: pruebas y build en cada push.',
      'Chequeo de salud cada 15 minutos que avisa si el servidor o la base fallan.',
      'Respaldo diario de la base y los archivos en Backblaze B2, con pruebas de restauración registradas.',
      'Despliegue automático: Render construye la API desde Docker y Cloudflare publica el frontend.',
    ],
    architecture: [
      'Aplicación web (SPA) servida por un Cloudflare Worker, que actúa de proxy hacia la API y Supabase.',
      'API REST en NestJS sobre Render, con PostgreSQL, Auth y Storage de Supabase.',
      'El backend no dibuja etiquetas: encola el trabajo y el agente lo dibuja e imprime en la PC con la Epson.',
    ],
    stackGroups: [
      { name: 'Backend', items: ['NestJS 11', 'TypeScript', 'Prisma 7', 'PostgreSQL', 'class-validator', 'Zod', '@nestjs/schedule'] },
      { name: 'Frontend', items: ['Nuxt 4', 'Vue 3.5', 'shadcn-nuxt', 'Tailwind CSS 4', 'TanStack Query', 'vee-validate'] },
      { name: 'Servicios', items: ['Supabase Auth', 'Supabase Storage', 'Web Push', 'Backblaze B2'] },
      { name: 'Documentos', items: ['pdf.js', 'docx-preview', 'ExcelJS', 'jsPDF', 'LibreOffice', 'Tesseract OCR'] },
      { name: 'Agente', items: ['Node.js', 'Puppeteer', 'Handlebars', 'PowerShell', 'GDI+'] },
      { name: 'Infraestructura', items: ['Cloudflare Workers', 'Render', 'Docker', 'GitHub Actions'] },
    ],
    pending: [
      'Los archivos .doc y .xls antiguos no tienen visor: solo se pueden descargar.',
      'Windows no informa qué color de tinta falta; eso todavía se revisa en el monitor de Epson.',
      'La PC de la impresora debe tener la sesión iniciada para que el agente funcione.',
      'El bloqueo de descarga es disuasivo: lo que llega al navegador se puede capturar con una captura de pantalla.',
    ],
    gallery: [
      { src: inicio, caption: 'Panel de inicio' },
      { src: login, caption: 'Inicio de sesión' },
      { src: lotes, caption: 'Lotes con su COA' },
      { src: generarEtiqueta, caption: 'Vista previa de la etiqueta antes de imprimir' },
      { src: pedidos, caption: 'Pedidos por etapa' },
      { src: pedidosIndicadores, caption: 'Indicador de tiempo de entrega' },
      { src: kpisIso, caption: 'Documentación ISO por año' },
      { src: kpisObsoleto, caption: 'Carpeta de documentos obsoletos' },
      { src: kpisPorLeer, caption: 'Documentos pendientes de lectura' },
      { src: kpisListaMaestra, caption: 'Lista maestra con revisión anual' },
      { src: kpisLecturas, caption: 'Quién leyó cada documento' },
    ],
    labels: [
      { src: etiquetaRombo, caption: 'Etiqueta con rombo NFPA 704 (10 × 6 cm)' },
      { src: etiquetaEstandar, caption: 'Etiqueta estándar (10 × 6 cm)' },
      { src: etiquetaNavidad, caption: 'Versión navideña (10 × 6 cm)' },
      { src: etiquetaCompleta, caption: 'Etiqueta completa con rombo (10 × 8.5 cm)' },
      { src: etiquetaRotulo, caption: 'Rótulo de 20 × 10 cm, impreso girado' },
    ],
    architectureImage: arquitectura,
  },
  en: {
    status: 'In production',
    summary:
      'Management system for a chemical company: QR labeling of supplies, ISO documentation, KPIs, orders and quotes, plus an agent that prints to a thermal printer.',
    facts: [
      { label: 'Client', value: 'Excellence Chemical S.A.C.' },
      { label: 'Type', value: 'Internal system in production' },
      { label: 'My role', value: 'Full stack development: API, web app and print agent' },
      { label: 'Parts', value: 'REST API · Web app · Windows agent' },
    ],
    problem: {
      intro:
        "Before the system, the company's processes lived in Excel, Google Drive and loose emails. That caused real problems:",
      items: [
        'Supply labels were made by hand, with no single format and no way to verify which batch each container came from.',
        'ISO documents sat in shared folders: no control over who could view or download them, and no record of who read them.',
        'Documents that were no longer valid got deleted or mixed with current ones, and nobody tracked the yearly review.',
        'There was no way to measure how long an order spent in each stage or whether delivery times were met.',
        'Quote dates could be edited afterwards, so sales indicators were not reliable.',
      ],
    },
    solution: {
      intro:
        'I built a system with three parts that work together: a REST API, a web app and an agent that prints from the PC connected to the printer.',
      modules: [
        { icon: 'mdi:tag-outline', name: 'Labeling', text: 'Manufacturers, suppliers and products with their safety data sheet. The system reads GHS data from the PDF, with OCR for scans. Batches with their COA, templates, preview and printing of labels with an NFPA 704 diamond and a verifiable QR code.' },
        { icon: 'mdi:folder-lock-outline', name: 'KPIs and ISO documents', text: 'Folders per year and process, with five independent permissions (view, download, upload, edit, delete). In-browser viewers for PDF, Word, Excel and PowerPoint, move to Obsolete with a reason, master list, yearly review, read confirmation and an activity log. Built for ISO 9001 clause 7.5.' },
        { icon: 'mdi:truck-delivery-outline', name: 'Orders', text: 'Each order goes through stages (received → preparing → shipped → delivered). Status is derived from dates, with a public tracking link and a delivery time indicator exported to PDF and Excel.' },
        { icon: 'mdi:briefcase-outline', name: 'Quotes', text: 'Sales process tracking with protected dates, auditing against retroactive edits and integrity alerts.' },
        { icon: 'mdi:bell-outline', name: 'Alerts', text: 'Internal inbox and Web Push for delayed orders and quotes, a daily summary and weekly reminders for ISO documents to review or read.' },
        { icon: 'mdi:account-lock-outline', name: 'Users and security', text: 'Per-module permissions, account deactivation, recovery links, two-step verification (TOTP) and an audit trail for every change.' },
      ],
    },
    useCases: [
      { who: 'Warehouse / production', what: 'Picks the batch, previews the label and sends it to print. The agent prints it on the Epson in seconds.' },
      { who: 'Customer receiving the product', what: "Scans the container's QR and opens a public page with that label's traceability, the COA and the safety data sheet." },
      { who: 'Quality manager (ISO)', what: 'Uploads documents, moves them to Obsolete with a reason, reviews the master list and sees who read each document.' },
      { who: 'Read-only staff', what: 'Opens documents inside the system and confirms reading them, without being able to download or print them.' },
      { who: 'Logistics', what: 'Records the stages of each order and shares a tracking link with the customer.' },
      { who: 'Management and sales', what: 'Reviews delivery time and sales indicators and exports them to PDF or Excel.' },
    ],
    challenges: [
      { problem: 'Some networks in Peru cannot reach onrender.com, where the API runs.', solution: 'The frontend runs on a Cloudflare Worker that forwards /api and /supabase. Nobody calls Render directly, and the proxy authenticates with its own token.' },
      { problem: 'Printing from a cloud system to a printer attached to an office PC, without opening ports.', solution: 'A Windows agent polls pending jobs every 3 seconds, renders the label with Handlebars and Puppeteer at 360 dpi, prints it with PowerShell and GDI+ and reports the result.' },
      { problem: "A Windows service can't see the user's printers.", solution: 'The agent starts as a scheduled task at login, restarts if it crashes, rotates its logs and never opens two instances.' },
      { problem: 'Jobs failed when the printer ran out of paper or ink.', solution: 'The agent reports printer status every 15 seconds. If there is a problem, the system warns and keeps jobs waiting instead of marking them as errors.' },
      { problem: 'The 20 × 10 cm label is wider than the Epson accepts (108 mm).', solution: 'Those templates print rotated 90°, with a configurable direction.' },
      { problem: 'Some people had to read ISO documents but not download or forward them.', solution: 'The viewer gets the bytes behind the session, with no link that works outside the system, and blocks right-click, save and print for view-only users.' },
      { problem: "PowerPoint files can't be shown in the browser.", solution: 'The backend converts them to PDF with LibreOffice the first time and stores the result, so they open in the same PDF viewer.' },
      { problem: 'Many safety data sheets arrived scanned.', solution: 'Automatic GHS data extraction uses pdftoppm and Tesseract when the PDF has no text.' },
      { problem: 'A new route being left unprotected by mistake.', solution: 'A test walks every API route and fails CI if any lacks a session guard or a permission.' },
    ],
    security: [
      "Row Level Security on every table: Supabase's public key gives no access to data.",
      'Permissions checked on the server, not just hidden in the UI.',
      'Two-step verification (TOTP), which can be required for admins.',
      'Audit trail for permissions, accounts, quote dates and document activity.',
      'Per-IP rate limiting and QR codes with an unguessable token and an expiry date.',
      'The print agent authenticates with a token compared in constant time.',
    ],
    operations: [
      'CI on GitHub Actions: tests and build on every push.',
      'Health check every 15 minutes that alerts if the server or database fails.',
      'Daily backup of the database and files to Backblaze B2, with logged restore tests.',
      'Automatic deploys: Render builds the API from Docker and Cloudflare publishes the frontend.',
    ],
    architecture: [
      'Web app (SPA) served by a Cloudflare Worker that proxies to the API and Supabase.',
      'NestJS REST API on Render, with Supabase PostgreSQL, Auth and Storage.',
      "The backend doesn't draw labels: it queues the job and the agent draws and prints it on the PC with the Epson.",
    ],
    stackGroups: [
      { name: 'Backend', items: ['NestJS 11', 'TypeScript', 'Prisma 7', 'PostgreSQL', 'class-validator', 'Zod', '@nestjs/schedule'] },
      { name: 'Frontend', items: ['Nuxt 4', 'Vue 3.5', 'shadcn-nuxt', 'Tailwind CSS 4', 'TanStack Query', 'vee-validate'] },
      { name: 'Services', items: ['Supabase Auth', 'Supabase Storage', 'Web Push', 'Backblaze B2'] },
      { name: 'Documents', items: ['pdf.js', 'docx-preview', 'ExcelJS', 'jsPDF', 'LibreOffice', 'Tesseract OCR'] },
      { name: 'Agent', items: ['Node.js', 'Puppeteer', 'Handlebars', 'PowerShell', 'GDI+'] },
      { name: 'Infrastructure', items: ['Cloudflare Workers', 'Render', 'Docker', 'GitHub Actions'] },
    ],
    pending: [
      'Old .doc and .xls files have no viewer: they can only be downloaded.',
      "Windows doesn't report which ink color is missing; that is still checked in the Epson monitor.",
      "The printer's PC must stay logged in for the agent to work.",
      'Download blocking is a deterrent: whatever reaches the browser can still be screenshotted.',
    ],
    gallery: [
      { src: inicio, caption: 'Home dashboard' },
      { src: login, caption: 'Sign in' },
      { src: lotes, caption: 'Batches with their COA' },
      { src: generarEtiqueta, caption: 'Label preview before printing' },
      { src: pedidos, caption: 'Orders by stage' },
      { src: pedidosIndicadores, caption: 'Delivery time indicator' },
      { src: kpisIso, caption: 'ISO documents by year' },
      { src: kpisObsoleto, caption: 'Obsolete documents folder' },
      { src: kpisPorLeer, caption: 'Documents pending reading' },
      { src: kpisListaMaestra, caption: 'Master list with yearly review' },
      { src: kpisLecturas, caption: 'Who read each document' },
    ],
    labels: [
      { src: etiquetaRombo, caption: 'Label with NFPA 704 diamond (10 × 6 cm)' },
      { src: etiquetaEstandar, caption: 'Standard label (10 × 6 cm)' },
      { src: etiquetaNavidad, caption: 'Christmas version (10 × 6 cm)' },
      { src: etiquetaCompleta, caption: 'Full label with diamond (10 × 8.5 cm)' },
      { src: etiquetaRotulo, caption: '20 × 10 cm sign, printed rotated' },
    ],
    architectureImage: arquitectura,
  },
}
