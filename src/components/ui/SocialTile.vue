<template>
  <a
    class="social"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :aria-label="`${title} ${handle}`"
  >
    <BrandIcon name="open" class="social__open" />

    <span class="social__tile" :style="{ background: tileBg }">
      <BrandIcon :name="icon" class="social__logo" />
      <span class="social__shine" />
      <slot name="badge" />
    </span>

    <span class="social__title">{{ title }}</span>
    <span v-if="handle" class="social__handle">{{ handle }}</span>
    <slot />
  </a>
</template>

<script setup>
import BrandIcon from './BrandIcon.vue'

defineProps({
  icon: { type: String, required: true },
  tileBg: { type: String, required: true },
  href: { type: String, required: true },
  title: { type: String, required: true },
  handle: { type: String, default: '' },
  external: { type: Boolean, default: true },
})
</script>

<style scoped>
.social {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 18px;
  color: #fff;
  text-decoration: none;
  text-align: center;
}

.social__open {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 20px;
  height: 20px;
  color: rgba(255, 255, 255, 0.6);
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.social:hover .social__open {
  color: #fff;
  transform: translate(2px, -2px);
}

.social__tile {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(72px, 7vw, 96px);
  aspect-ratio: 1;
  margin-bottom: 8px;
  border-radius: 28%;
  overflow: hidden;
  box-shadow:
    0 12px 24px -8px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.social:hover .social__tile {
  transform: translateY(-4px) rotate(-6deg) scale(1.06);
}

.social__logo {
  position: relative;
  z-index: 1;
  width: 52%;
  height: 52%;
  color: #fff;
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.25));
}

/* Brillo de vidrio en la mitad de arriba */
.social__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    160deg,
    rgba(255, 255, 255, 0.35) 0%,
    rgba(255, 255, 255, 0.08) 45%,
    transparent 46%
  );
  pointer-events: none;
}

.social__title {
  font-family: var(--font-display);
  font-size: clamp(1rem, 1.4vw, 1.2rem);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.social__handle {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.7);
  overflow-wrap: anywhere;
}
</style>
