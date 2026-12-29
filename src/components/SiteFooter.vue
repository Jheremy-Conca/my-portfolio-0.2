<script setup>
import JwLogo from './JwLogo.vue'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()
const anio = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <img
      src="/sticker.webp"
      alt=""
      width="68"
      height="62"
      loading="lazy"
      decoding="async"
      class="site-footer__sticker"
    />
    <div class="site-footer__texto">
      <p class="site-footer__autor">
        {{ t.footerMadeBy }} <strong>Jheremy Conca</strong>
      </p>
      <p class="site-footer__meta">© {{ anio }} · Lima, Perú</p>
    </div>
    <JwLogo :size="60" :detalles="false" />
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

.site-footer__sticker {
  width: 68px;
  height: auto;
  transform: rotate(-6deg);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.site-footer:hover .site-footer__sticker {
  transform: rotate(6deg) scale(1.12);
}

@media (prefers-reduced-motion: reduce) {
  .site-footer__sticker {
    transition: none;
  }
}

.site-footer__texto p {
  margin: 0;
  line-height: 1.4;
}

.site-footer__autor {
  font-size: 0.95rem;
}

.site-footer__autor strong {
  white-space: nowrap;
}

@media (max-width: 420px) {
  .site-footer {
    gap: 0.6rem;
    padding-inline: 12px;
  }

  .site-footer__autor {
    font-size: 0.85rem;
  }
}

.site-footer__meta {
  font-size: 0.8rem;
  opacity: 0.6;
}
</style>
