// Presencia de Discord en tiempo real vía Lanyard (https://github.com/Phineas/lanyard).
// La comparten la tarjeta de Discord (estado) y la de Spotify (canción que suena,
// que Discord conoce al instante). Una sola conexión para toda la página.
import { ref } from 'vue'

export const DISCORD_ID = '761025313412218921'
const REST_URL = `https://api.lanyard.rest/v1/users/${DISCORD_ID}`
const SOCKET_URL = 'wss://api.lanyard.rest/socket'

// status: 'loading' | 'ok' | 'unavailable' (Lanyard no conoce la cuenta) | 'error'
const status = ref('loading')
const data = ref(null)

let started = false
let socket = null
let heartbeat = null
let pollTimer = null
let retries = 0

async function fetchRest() {
  try {
    const res = await fetch(REST_URL)
    if (res.status === 404) {
      status.value = 'unavailable'
      return
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const json = await res.json()
    data.value = json.data
    status.value = 'ok'
  } catch (e) {
    console.warn('No se pudo obtener la presencia de Discord:', e.message)
    if (status.value === 'loading') status.value = 'error'
  }
}

// Si el WebSocket no está disponible, se consulta cada 15 s como respaldo
function startPolling() {
  if (pollTimer) return
  pollTimer = setInterval(fetchRest, 15000)
}

function stopPolling() {
  clearInterval(pollTimer)
  pollTimer = null
}

function connectSocket() {
  if (typeof WebSocket === 'undefined') return startPolling()
  try {
    socket = new WebSocket(SOCKET_URL)
  } catch {
    return startPolling()
  }

  socket.onmessage = (event) => {
    let msg
    try {
      msg = JSON.parse(event.data)
    } catch {
      return
    }
    // op 1: saludo con el intervalo de latido; se pide seguir a la cuenta
    if (msg.op === 1) {
      clearInterval(heartbeat)
      heartbeat = setInterval(
        () => socket?.readyState === 1 && socket.send(JSON.stringify({ op: 3 })),
        msg.d.heartbeat_interval,
      )
      socket.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_ID } }))
    }
    // op 0: estado inicial o cambio de presencia (incluye la canción de Spotify)
    if (msg.op === 0 && msg.d) {
      data.value = msg.d
      status.value = 'ok'
      retries = 0
      stopPolling()
    }
  }

  socket.onclose = () => {
    clearInterval(heartbeat)
    socket = null
    // Reconecta con espera creciente; mientras tanto, consulta por REST
    startPolling()
    retries += 1
    setTimeout(connectSocket, Math.min(30000, 2000 * retries))
  }
}

export function useLanyard() {
  const start = async () => {
    if (started) return
    started = true
    await fetchRest()
    // Si Lanyard no conoce la cuenta, no tiene sentido abrir la conexión
    if (status.value !== 'unavailable') connectSocket()
  }

  return { status, data, start }
}
