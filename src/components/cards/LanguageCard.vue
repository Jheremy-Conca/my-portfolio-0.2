<template>
  <button
    class="lang-card"
    :class="{ 'lang-card--en': locale === 'en' }"
    :aria-label="t.langAria"
    @click="toggleLang"
  >
    <span class="lang-card__flags" aria-hidden="true">
      <!-- Perú -->
      <svg
        class="flag"
        :class="{ 'flag--active': locale === 'es' }"
        viewBox="0 0 36 36"
      >
        <clipPath id="flag-pe"><circle cx="18" cy="18" r="18" /></clipPath>
        <g clip-path="url(#flag-pe)">
          <rect width="36" height="36" fill="#fff" />
          <rect width="12" height="36" fill="#d91023" />
          <rect x="24" width="12" height="36" fill="#d91023" />
        </g>
      </svg>
      <!-- Estados Unidos -->
      <svg
        class="flag"
        :class="{ 'flag--active': locale === 'en' }"
        viewBox="0 0 36 36"
      >
        <clipPath id="flag-us"><circle cx="18" cy="18" r="18" /></clipPath>
        <g clip-path="url(#flag-us)">
          <rect width="36" height="36" fill="#fff" />
          <g fill="#b22234">
            <rect y="0" width="36" height="2.77" />
            <rect y="5.54" width="36" height="2.77" />
            <rect y="11.08" width="36" height="2.77" />
            <rect y="16.62" width="36" height="2.77" />
            <rect y="22.16" width="36" height="2.77" />
            <rect y="27.7" width="36" height="2.77" />
            <rect y="33.24" width="36" height="2.77" />
          </g>
          <rect width="16" height="19.4" fill="#3c3b6e" />
          <g fill="#fff">
            <circle cx="4" cy="4" r="1.1" />
            <circle cx="9" cy="4" r="1.1" />
            <circle cx="6.5" cy="8" r="1.1" />
            <circle cx="11.5" cy="8" r="1.1" />
            <circle cx="4" cy="12" r="1.1" />
            <circle cx="9" cy="12" r="1.1" />
            <circle cx="6.5" cy="16" r="1.1" />
            <circle cx="11.5" cy="16" r="1.1" />
          </g>
        </g>
      </svg>
    </span>

    <span class="lang-card__switch" aria-hidden="true">
      <span class="lang-card__pill" />
      <span class="lang-card__opt" :class="{ on: locale === 'es' }">ES</span>
      <span class="lang-card__opt" :class="{ on: locale === 'en' }">EN</span>
    </span>

    <span class="lang-card__hint">{{ t.langHint }}</span>
  </button>
</template>

<script setup>
import { useLocale } from '../../composables/useLocale'

const { locale, toggleLang, t } = useLocale()
</script>

<style scoped>
.lang-card {
  width: 100%;
  height: 100%;
  min-height: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  padding: 1.2rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 18px;
  cursor: pointer;
  background:
    radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.18), transparent 55%),
    linear-gradient(135deg, #6d28d9 0%, #312e81 100%);
  color: #fff;
  font: inherit;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background 0.4s ease;
}

.lang-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 26px -8px rgba(124, 58, 237, 0.7);
}

.lang-card--en {
  background:
    radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.18), transparent 55%),
    linear-gradient(135deg, #1d4ed8 0%, #1e1b4b 100%);
}

.lang-card--en:hover {
  box-shadow: 0 10px 26px -8px rgba(37, 99, 235, 0.7);
}

/* Banderas superpuestas: la del idioma activo va adelante */
.lang-card__flags {
  position: relative;
  width: 84px;
  height: 56px;
}

.flag {
  position: absolute;
  top: 0;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
  transition:
    transform 0.35s ease,
    opacity 0.35s ease;
  opacity: 0.55;
  transform: scale(0.82);
}

.flag:first-child {
  left: 0;
}

.flag:last-child {
  right: 0;
}

.flag--active {
  opacity: 1;
  transform: scale(1);
  z-index: 1;
}

.lang-card:hover .flag--active {
  transform: scale(1.06) rotate(-6deg);
}

/* Interruptor ES / EN */
.lang-card__switch {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 104px;
  padding: 3px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.lang-card__pill {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 3px;
  width: calc(50% - 3px);
  border-radius: 999px;
  background: #fff;
  transition: transform 0.3s ease;
}

.lang-card--en .lang-card__pill {
  transform: translateX(100%);
}

.lang-card__opt {
  position: relative;
  z-index: 1;
  padding: 4px 0;
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-align: center;
  color: rgba(255, 255, 255, 0.75);
  transition: color 0.3s ease;
}

.lang-card__opt.on {
  color: #312e81;
}

.lang-card__hint {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.75);
}
:global(.theme-dark .lang-card) {
  background:
    radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.1), transparent 55%),
    linear-gradient(135deg, #134e4a 0%, #0f1715 100%);
  border-color: rgba(94, 234, 212, 0.2);
}

:global(.theme-dark .lang-card--en) {
  background:
    radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.1), transparent 55%),
    linear-gradient(135deg, #115e59 0%, #0f1715 100%);
}

:global(.theme-dark .lang-card:hover) {
  box-shadow: 0 10px 26px -8px rgba(45, 212, 191, 0.55);
}

:global(.theme-dark .lang-card__opt.on) {
  color: #134e4a;
}
</style>
