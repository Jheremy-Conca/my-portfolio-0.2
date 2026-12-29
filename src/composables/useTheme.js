import { ref, watch, nextTick } from 'vue'

const STORAGE_KEY = 'portfolio-bg-color'
const MODE_KEY = 'portfolio-mode'

// Paleta de fondos disponible desde el selector de color.
export const BG_PRESETS = [
  { id: 'noche', es: 'Noche', en: 'Night', value: '#0a030f' },
  { id: 'ciruela', es: 'Ciruela', en: 'Plum', value: '#1d0b27' },
  { id: 'abismo', es: 'Abismo', en: 'Abyss', value: '#0a1220' },
  { id: 'bosque', es: 'Bosque', en: 'Forest', value: '#0b1a14' },
  { id: 'carbon', es: 'Carbón', en: 'Charcoal', value: '#0d0d0f' },
  { id: 'vino', es: 'Vino', en: 'Wine', value: '#1a0b10' },
]

const DEFAULT_BG = BG_PRESETS[0].value

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_BG
  } catch {
    return DEFAULT_BG
  }
}

// Estado a nivel de módulo: el color de fondo es único para toda la app,
// así evitamos que cada vista mute `document.body` por su cuenta.
const bgColor = ref(readStored())

// Tema: 'light' (morado) o 'dark' (oscuro con verde azulado)
function readMode() {
  try {
    return localStorage.getItem(MODE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}
const mode = ref(readMode())
let started = false

function applyMode(value) {
  document.documentElement.classList.toggle('theme-dark', value === 'dark')
}

function setMode(value) {
  mode.value = value === 'dark' ? 'dark' : 'light'
  try {
    localStorage.setItem(MODE_KEY, mode.value)
  } catch {
    /* almacenamiento no disponible: se aplica igual en memoria */
  }
}

// Cambio de tema animado: el modo nuevo se abre en círculo desde el botón
// (View Transitions). Así nunca se ve la página a medio cambiar. Sin soporte
// o con movimiento reducido, cambia directo.
async function esperarRetrato() {
  const img = document.querySelector('.about-card img')
  if (!img?.decode) return
  await Promise.race([
    img.decode().catch(() => {}),
    new Promise((r) => setTimeout(r, 250)),
  ])
}

function toggleMode(evento) {
  const siguiente = mode.value === 'dark' ? 'light' : 'dark'
  const reducido = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)',
  ).matches
  if (!document.startViewTransition || reducido) {
    setMode(siguiente)
    return
  }

  const boton = evento?.currentTarget?.getBoundingClientRect?.()
  const x = boton ? boton.left + boton.width / 2 : window.innerWidth - 60
  const y = boton ? boton.top + boton.height / 2 : 40
  const radio = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  const transicion = document.startViewTransition(async () => {
    setMode(siguiente)
    applyMode(siguiente)
    await nextTick()
    await esperarRetrato()
  })
  transicion.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radio}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 600,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    .catch(() => {})
}

function applyBg(color) {
  document.documentElement.style.setProperty('--bg-color', color)
}

function setBgColor(color) {
  bgColor.value = color
  try {
    localStorage.setItem(STORAGE_KEY, color)
  } catch {
    /* almacenamiento no disponible: se aplica igual en memoria */
  }
}

export function useTheme() {
  if (!started) {
    applyBg(bgColor.value)
    watch(bgColor, applyBg)
    applyMode(mode.value)
    watch(mode, applyMode)
    started = true
  }
  return {
    bgColor,
    setBgColor,
    presets: BG_PRESETS,
    mode,
    setMode,
    toggleMode,
  }
}
