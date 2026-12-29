<script setup>
import JwLogo from './JwLogo.vue'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()
</script>

<template>
  <router-link
    to="/"
    class="site-logo"
    :aria-label="t.logoAria"
    :title="t.logoAria"
  >
    <JwLogo :size="46" :detalles="false" />
  </router-link>
</template>

<style scoped>
/* Espejo de la barra de controles: arriba a la izquierda, por dentro del
   borde de las tarjetas */
.site-logo {
  position: absolute;
  top: 0.85rem;
  left: max(1.75rem, calc((100vw - 1200px) / 2 + 1.75rem));
  z-index: 50;
  display: block;
  border-radius: 50%;
  transition: transform 0.2s ease;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.35));
}

.site-logo:hover {
  transform: scale(1.08);
}

.site-logo:focus-visible {
  outline: 2px solid #ffd75e;
  outline-offset: 3px;
}

@media (max-width: 640px) {
  .site-logo {
    top: 0.8rem;
    left: 1.6rem;
  }
}
</style>
