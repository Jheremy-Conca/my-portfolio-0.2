<template>
  <BaseCard
    bg="rgba(38, 61, 122, 0.774)"
    class="discord-card"
    :class="statusClass"
  >
    <a
      :href="profileUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="discord-content"
      :aria-label="t.discordAria"
    >
      <Icon icon="mdi:discord" class="discord-icon" />
      <h3 class="discord-title">{{ t.discordTitle }}</h3>
      <p class="discord-status-text">
        <template v-if="presence === null">{{ t.discordLoading }}</template>
        <template v-else>{{ presenceMessage }}</template>
      </p>
      <!-- Sin estado real no se muestra el punto de color -->
      <span v-if="presence !== 'unavailable'" class="status-indicator"></span>
    </a>
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue'
import { computed, onMounted, onUnmounted } from 'vue'
import { Icon } from '@iconify/vue'
import { useDiscord } from '../../composables/useDiscord'
import { useLocale } from '../../composables/useLocale'

const { presence, profileUrl, fetchDiscordStatus, statusClass } = useDiscord()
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
    case 'unavailable':
      return t.value.discordContact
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
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.discord-icon {
  font-size: clamp(48px, 6vw, 64px);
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
  width: 14px;
  height: 14px;
  border-radius: 50%;
  margin-top: 10px;
  background-color: #43b581;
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
