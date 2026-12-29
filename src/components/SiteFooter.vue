<script setup>
import JwLogo from './JwLogo.vue'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()
const anio = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <JwLogo :size="60" :detalles="false" />
    <div class="site-footer__texto">
      <p class="site-footer__autor">
        {{ t.footerMadeBy }} <strong>Jheremy Conca</strong>
      </p>
      <p class="site-footer__meta">© {{ anio }} · Lima, Perú</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 20px 2.5rem;
  color: rgba(255, 255, 255, 0.85);
}

.site-footer__texto p {
  margin: 0;
  line-height: 1.4;
}

.site-footer__autor {
  font-size: 0.95rem;
}

.site-footer__meta {
  font-size: 0.8rem;
  opacity: 0.6;
}
</style>
