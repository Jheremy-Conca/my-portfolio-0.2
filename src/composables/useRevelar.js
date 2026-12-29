import { onMounted, onBeforeUnmount } from 'vue'

// Animación de entrada: cada hijo del contenedor aparece (sube y se aclara)
// cuando entra en pantalla. Los que aparecen juntos lo hacen en cascada.
// Espera a que se vaya la pantalla de carga, si está visible.
export function useRevelar(contenedor, { paso = 70, maxRetraso = 420 } = {}) {
  let observer
  let alSalirSplash

  function iniciar() {
    const el = contenedor.value
    if (!el) return
    const hijos = [...el.children]

    const reducido = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reducido || !('IntersectionObserver' in window)) return

    hijos.forEach((h) => h.classList.add('por-revelar'))

    observer = new IntersectionObserver(
      (entradas) => {
        const visibles = entradas
          .filter((e) => e.isIntersecting)
          .map((e) => e.target)
          .sort((a, b) => hijos.indexOf(a) - hijos.indexOf(b))
        visibles.forEach((h, i) => {
          h.style.setProperty(
            '--retraso',
            `${Math.min(i * paso, maxRetraso)}ms`,
          )
          h.classList.remove('por-revelar')
          h.classList.add('revelado')
          observer.unobserve(h)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    hijos.forEach((h) => observer.observe(h))
  }

  onMounted(() => {
    const splash = document.getElementById('splash')
    if (splash && !splash.classList.contains('sp-fuera')) {
      alSalirSplash = () => iniciar()
      window.addEventListener('splash-fuera', alSalirSplash, { once: true })
    } else {
      iniciar()
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    if (alSalirSplash) window.removeEventListener('splash-fuera', alSalirSplash)
  })
}
