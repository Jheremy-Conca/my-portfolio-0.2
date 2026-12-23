<template>
  <button
    class="lang-card"
    :class="{ 'lang-card--en': locale === 'en' }"
    :aria-label="t.langAria"
    @click="toggleLang"
  >
    <span class="lang-card__flag">{{ locale === 'es' ? '🇵🇪' : '🇺🇸' }}</span>
    <span class="lang-card__text">
      <span class="lang-card__current">{{
        locale === 'es' ? 'ES' : 'EN'
      }}</span>
      <span class="lang-card__hint">{{ t.langHint }}</span>
    </span>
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
  align-items: center;
  gap: 0.7rem;
  padding: 1rem 1.1rem;
  border: none;
  border-radius: 18px;
  cursor: pointer;
  background: linear-gradient(150deg, rgba(167, 139, 250, 0.34) 0%, #0f1715 70%);
  border: 1px solid rgba(167, 139, 250, 0.3);
  color: #fff;
  transition:
    transform 0.2s ease,
    filter 0.2s ease;
}

.lang-card:hover {
  transform: translateY(-3px);
  filter: brightness(1.1);
}

.lang-card--en {
  background: linear-gradient(150deg, rgba(56, 189, 248, 0.34) 0%, #0f1715 70%);
  border: 1px solid rgba(56, 189, 248, 0.3);
}

.lang-card__flag {
  font-size: 1.8rem;
  line-height: 1;
}

.lang-card__text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.15rem;
}

.lang-card__current {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.lang-card__hint {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.7);
}
</style>
