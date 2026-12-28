<template>
  <router-link
    :to="`/projects/${caso.slug}`"
    class="featured-link"
    :aria-label="`${t.featuredSeeMore}: ${caso.title}`"
  >
    <BaseCard class="featured-card">
      <Icon icon="mdi:arrow-right" class="featured-card__arrow" />

      <div class="featured-card__body">
        <div class="featured-card__meta">
          <span class="featured-card__label">{{ t.featuredLabel }}</span>
          <span class="featured-card__status">
            <span class="featured-card__dot" />
            {{ texto.status }}
          </span>
        </div>

        <h2 class="featured-card__title">
          {{ caso.title }}
          <span class="featured-card__client">{{ caso.client }}</span>
        </h2>
        <p class="featured-card__desc">{{ texto.summary }}</p>

        <div class="featured-card__stack">
          <span
            v-for="tech in caso.stack.slice(0, 5)"
            :key="tech"
            class="featured-card__badge"
          >
            {{ tech }}
          </span>
        </div>

        <p class="featured-card__also">
          {{ t.featuredAlso }}
          <strong>Cuotero</strong> · <strong>Finanzas</strong> ·
          <strong>Café Central</strong> · <strong>Lotiva</strong>
        </p>
      </div>

      <div class="featured-card__shot">
        <img :src="portada" :alt="caso.title" loading="lazy" />
      </div>
    </BaseCard>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import BaseCard from '../ui/BaseCard.vue'
import { useLocale } from '../../composables/useLocale'
import { useTheme } from '../../composables/useTheme'
import caso from '../../data/casos/sistema-de-gestion'

const { t, locale } = useLocale()
const texto = computed(() => caso[locale.value] ?? caso.es)

const { mode } = useTheme()
const portada = computed(() =>
  mode.value === 'dark' ? caso.coverDark : caso.cover,
)
</script>

<style scoped>
.featured-link {
  display: block;
  color: inherit;
  text-decoration: none;
  height: 100%;
}

.featured-card {
  display: flex;
  gap: 28px;
  padding: 28px 30px;
  color: #fff;
  cursor: pointer;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.featured-link:hover .featured-card {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.5);
}

.featured-card__arrow {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 30px;
  height: 30px;
  color: #d3d3d3;
  transition: transform 0.3s ease;
}

.featured-link:hover .featured-card__arrow {
  transform: translateX(4px);
}

.featured-card__body {
  flex: 1 1 52%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.featured-card__meta {
  /* deja espacio para la flecha de la esquina */
  padding-right: 40px;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.featured-card__label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.7);
}

.featured-card__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

.featured-card__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--status);
  box-shadow: 0 0 6px var(--status);
}

.featured-card__title {
  margin: 0;
  font-size: clamp(1.6rem, 2.6vw, 2.2rem);
  line-height: 1.15;
}

.featured-card__client {
  display: block;
  margin-top: 4px;
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 600;
  color: var(--accent-soft);
}

.featured-card__desc {
  margin: 0;
  font-size: clamp(15px, 1.4vw, 17px);
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.88);
}

.featured-card__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.featured-card__badge {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.22);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.featured-card__also {
  margin: auto 0 0;
  padding-top: 6px;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
}

.featured-card__also strong {
  color: #fff;
}

.featured-card__shot {
  flex: 1 1 48%;
  min-width: 0;
  display: flex;
  align-items: center;
}

.featured-card__shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: left top;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 12px 30px rgba(10, 3, 15, 0.55);
  transition: transform 0.4s ease;
}

:global(.theme-dark .featured-card__shot img) {
  border-color: rgba(94, 234, 212, 0.25);
  box-shadow: 0 10px 34px -8px rgba(45, 212, 191, 0.55);
}

:global(.theme-dark .featured-card__status) {
  background: rgba(45, 212, 191, 0.14);
  color: #5eead4;
}

.featured-link:hover .featured-card__shot img {
  transform: scale(1.02);
}

@media (max-width: 768px) {
  .featured-card {
    flex-direction: column;
    padding: 24px 22px;
  }
  .featured-card__shot img {
    height: auto;
  }
}
</style>
