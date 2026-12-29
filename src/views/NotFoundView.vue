<template>
  <div class="not-found">
    <JwLogo :size="150" class="not-found__logo" />
    <p class="not-found__code">404</p>
    <h1 class="not-found__title">{{ t.notFoundTitle }}</h1>
    <p class="not-found__desc">{{ t.notFoundDesc }}</p>
    <router-link to="/" class="not-found__btn">
      {{ t.backHome }}
    </router-link>
  </div>
</template>

<script setup>
import JwLogo from '../components/JwLogo.vue'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()
</script>

<style scoped>
.not-found {
  min-height: calc(100vh - 120px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #fff;
  padding: 2rem;
}

.not-found__logo {
  margin-bottom: 1.25rem;
}

.not-found__code {
  font-size: 5.5rem;
  font-weight: 800;
  margin: 0;
  background: linear-gradient(
    135deg,
    var(--accent-strong) 0%,
    var(--surface-deep) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  line-height: 1;
}

.not-found__title {
  font-size: 1.6rem;
  font-weight: 700;
  margin: 0.8rem 0 0.4rem;
}

.not-found__desc {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.95rem;
  margin: 0 0 1.8rem;
  max-width: 360px;
}

.not-found__btn {
  padding: 0.6rem 1.3rem;
  border-radius: 999px;
  background: var(--accent-strong);
  color: #0a080e;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  transition:
    transform 0.15s ease,
    opacity 0.15s ease;
}

.not-found__btn:hover {
  transform: scale(1.05);
  opacity: 0.9;
}
</style>
