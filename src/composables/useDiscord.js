// src/composables/useDiscord.js
import { computed } from 'vue'
import { useLanyard, DISCORD_ID } from './useLanyard'

export function useDiscord() {
  const { status, data, start } = useLanyard()

  // presence: null mientras carga, luego 'online' | 'idle' | 'dnd' | 'offline'
  // o 'unavailable' si Lanyard no conoce la cuenta (no está en su servidor)
  const presence = computed(() => {
    if (status.value === 'unavailable') return 'unavailable'
    if (status.value === 'error') return 'offline'
    return data.value?.discord_status ?? null
  })
  const profileUrl = `https://discord.com/users/${DISCORD_ID}`

  // La presencia llega en tiempo real; llamarlo varias veces no abre más conexiones
  const fetchDiscordStatus = start

  const statusClass = computed(() => presence.value || 'offline')

  return {
    presence,
    profileUrl,
    fetchDiscordStatus,
    statusClass,
  }
}
