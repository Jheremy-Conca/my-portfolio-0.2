// src/composables/useDiscord.js
import { ref, computed } from 'vue'

export function useDiscord(discordId = '761025313412218921') {
  // presence: null mientras carga, luego 'online' | 'idle' | 'dnd' | 'offline'
  // o 'unavailable' si Lanyard no conoce la cuenta (no está en su servidor)
  const presence = ref(null)
  const profileUrl = `https://discord.com/users/${discordId}`

  const fetchDiscordStatus = async () => {
    // Si Lanyard ya dijo que no conoce la cuenta, no se vuelve a preguntar
    if (presence.value === 'unavailable') return
    try {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${discordId}`)
      if (res.status === 404) {
        presence.value = 'unavailable'
        return
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      presence.value = data.data.discord_status
    } catch (e) {
      console.warn('No se pudo obtener presencia de Discord:', e.message)
      presence.value = 'offline'
    }
  }

  const statusClass = computed(() => presence.value || 'offline')

  return {
    presence,
    profileUrl,
    fetchDiscordStatus,
    statusClass,
  }
}
