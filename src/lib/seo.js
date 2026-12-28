// Actualiza título, descripción, URL canónica y Open Graph de la página.
// La app es una SPA, así que cada ruta llama a esto al mostrarse.
export const SITE_URL = 'https://jheremydev.netlify.app'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function setSeo({ title, description, path = '/', lang = 'es', noindex = false }) {
  const url = SITE_URL + path

  document.title = title
  document.documentElement.lang = lang

  if (description) {
    setMeta('name', 'description', description)
    setMeta('property', 'og:description', description)
    setMeta('name', 'twitter:description', description)
  }
  setMeta('property', 'og:title', title)
  setMeta('name', 'twitter:title', title)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:locale', lang === 'en' ? 'en_US' : 'es_PE')
  setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow')

  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', url)
}
