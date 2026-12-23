<template>
  <BaseCard
    bg="rgba(38, 61, 122, 0.774)"
    class="discord-card"
    :class="statusClass"
  >
    <div class="discord-content">
      <span class="discord-tile">
        <BrandIcon name="discord" class="discord-logo" />
        <span class="discord-shine" />
        <span class="status-indicator"></span>
      </span>
      <h3 class="discord-title">{{ t.discordTitle }}</h3>
      <p class="discord-status-text">
        <template v-if="presence === null">{{ t.discordLoading }}</template>
        <template v-else>{{ presenceMessage }}</template>
      </p>
    </div>
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue'
import { computed, onMounted, onUnmounted } from 'vue'
import BrandIcon from '../ui/BrandIcon.vue'
import { useDiscord } from '../../composables/useDiscord'
import { useLocale } from '../../composables/useLocale'

const { presence, fetchDiscordStatus, statusClass } = useDiscord()
const { t } = useLocale()

const presenceMessage = computed(() => {
  switch (presence.value) {
    case 'online':
      return t.value.discordOnline
    case 'idle':
      return t.value.discordIdle
    case 'dnd':
      return t.value.discordDnd
    case 'offline':
      return t.value.discordOffline
    default:
      return t.value.discordUnknown
  }
})

let intervalId
onMounted(() => {
  fetchDiscordStatus()
  intervalId = setInterval(fetchDiscordStatus, 30000)
})
onUnmounted(() => clearInterval(intervalId))
</script>

<style scoped>
.discord-card {
  display: flex;
  justify-content: center;
  align-items: center;
  /* 👇 Agregamos el fondo directamente aquí */
  background-color: rgba(38, 61, 122, 0.774);
  border-radius: 12px; /* Opcional: para que tenga bordes redondeados bonitos */
}

.discord-content {
  text-align: center;
  padding: 24px;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.discord-tile {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(72px, 7vw, 96px);
  aspect-ratio: 1;
  border-radius: 28%;
  background: linear-gradient(145deg, #7983f5 0%, #5865f2 55%, #3c45c9 100%);
  box-shadow:
    0 12px 24px -8px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.discord-card:hover .discord-tile {
  transform: translateY(-4px) rotate(-6deg) scale(1.06);
}

.discord-logo {
  width: 54%;
  height: 54%;
  color: #fff;
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.25));
}

.discord-shine {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(
    160deg,
    rgba(255, 255, 255, 0.35) 0%,
    rgba(255, 255, 255, 0.08) 45%,
    transparent 46%
  );
  pointer-events: none;
}

.discord-title {
  font-size: 22px;
  font-weight: 600;
  margin: 0;
}

.discord-status-text {
  font-size: 15px;
  opacity: 0.9;
  max-width: 240px;
}

.status-indicator {
  position: absolute;
  right: -5px;
  bottom: -5px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 4px solid #1f2b55;
}

:global(.theme-dark .status-indicator) {
  border-color: #0f1715;
  background-color: #43b581;
  z-index: 1;
}

.online .status-indicator {
  background-color: #43b581;
}
.idle .status-indicator {
  background-color: #faa61a;
}
.dnd .status-indicator {
  background-color: #f04747;
}
.offline .status-indicator {
  background-color: #747f8d;
}
</style>
