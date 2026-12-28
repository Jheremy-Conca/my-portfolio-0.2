<template>
  <a class="cv-card" :href="cvPath" download :aria-label="t.cvAria">
    <span class="cv-card__icon" aria-hidden="true">
      <svg viewBox="0 0 48 56" class="cv-card__doc">
        <path
          d="M6 2h24l14 14v34a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z"
          fill="#fff"
        />
        <path d="M30 2v10a4 4 0 0 0 4 4h10z" fill="#fecaca" />
        <rect x="9" y="26" width="16" height="3" rx="1.5" fill="#fca5a5" />
        <rect x="9" y="33" width="26" height="3" rx="1.5" fill="#e5e7eb" />
        <rect x="9" y="40" width="22" height="3" rx="1.5" fill="#e5e7eb" />
        <rect x="9" y="10" width="13" height="10" rx="2.5" fill="#dc2626" />
        <text
          x="15.5"
          y="17.6"
          text-anchor="middle"
          font-size="6.2"
          font-weight="800"
          fill="#fff"
          font-family="system-ui, sans-serif"
        >
          PDF
        </text>
      </svg>
      <span class="cv-card__badge">
        <svg viewBox="0 0 24 24">
          <path
            d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </span>

    <span class="cv-card__title">{{ t.cvTitle }}</span>
    <span class="cv-card__btn">{{ t.cvHint }}</span>
  </a>
</template>

<script setup>
import { computed } from 'vue'
import { useLocale } from '../../composables/useLocale'

const { t, locale } = useLocale()

// CV en el idioma elegido (fuente en cv/, ver CLAUDE.md)
const cvPath = computed(() =>
  locale.value === 'en' ? '/cv-jheremy-conca-en.pdf' : '/cv-jheremy-conca.pdf',
)
</script>

<style scoped>
.cv-card {
  width: 100%;
  height: 100%;
  min-height: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1.2rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 18px;
  text-decoration: none;
  background:
    radial-gradient(
      circle at 30% 20%,
      rgba(255, 255, 255, 0.18),
      transparent 55%
    ),
    linear-gradient(135deg, #dc2626 0%, #7f1d1d 100%);
  color: #fff;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.cv-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 26px -8px rgba(220, 38, 38, 0.7);
}

.cv-card__icon {
  position: relative;
  width: 58px;
  height: 68px;
  transition: transform 0.35s ease;
}

.cv-card:hover .cv-card__icon {
  transform: translateY(-4px) rotate(-4deg);
}

.cv-card__doc {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.35));
}

.cv-card__badge {
  position: absolute;
  right: -10px;
  bottom: -6px;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #111827;
  color: #fff;
  border: 2px solid #fff;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
}

.cv-card__badge svg {
  width: 16px;
  height: 16px;
}

.cv-card:hover .cv-card__badge svg {
  animation: bajar 0.9s ease-in-out infinite;
}

@keyframes bajar {
  0%,
  100% {
    transform: translateY(-1px);
  }
  50% {
    transform: translateY(2px);
  }
}

.cv-card__title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.cv-card__btn {
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: background 0.2s ease;
}

.cv-card:hover .cv-card__btn {
  background: rgba(255, 255, 255, 0.95);
  color: #991b1b;
}

:global(.theme-dark .cv-card) {
  background:
    radial-gradient(
      circle at 30% 20%,
      rgba(255, 255, 255, 0.1),
      transparent 55%
    ),
    linear-gradient(135deg, #0f766e 0%, #0f1715 100%);
  border-color: rgba(94, 234, 212, 0.2);
}

:global(.theme-dark .cv-card:hover) {
  box-shadow: 0 10px 26px -8px rgba(45, 212, 191, 0.55);
}

:global(.theme-dark .cv-card:hover .cv-card__btn) {
  color: #0f766e;
}

@media (prefers-reduced-motion: reduce) {
  .cv-card:hover .cv-card__badge svg {
    animation: none;
  }
}
</style>
