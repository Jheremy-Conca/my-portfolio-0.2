import { ref, onMounted, onUnmounted } from 'vue'

const API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=-11.88&longitude=-77.02&current=temperature_2m,wind_speed_10m,weather_code,is_day'

export function useWeather() {
  const temperature = ref(null)
  const localTime = ref('')
  // Tipo de cielo para el ícono animado: sol, luna, nublado, lluvia...
  const weatherKind = ref('loading')
  // Código WMO crudo, para el texto de la condición (despejado, garúa, lluvia...)
  const weatherCode = ref(null)
  // madrugada | amanecer | manana | mediodia | tarde | anochecer | noche
  const period = ref('manana')

  let timeTimer = null

  const updateTime = () => {
    localTime.value = new Date().toLocaleTimeString('es-ES', {
      timeZone: 'America/Lima',
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Códigos WMO de Open-Meteo → tipo de ícono
  const setWeatherKind = (code, isDay) => {
    const dia = isDay !== 0
    weatherCode.value = code
    if (code === 0) weatherKind.value = dia ? 'sun' : 'moon'
    else if (code === 1 || code === 2)
      weatherKind.value = dia ? 'partly-day' : 'partly-night'
    else if (code === 45 || code === 48) weatherKind.value = 'fog'
    else if (code >= 95) weatherKind.value = 'storm'
    else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82))
      weatherKind.value = 'rain'
    else weatherKind.value = 'cloud'
  }

  // Momento del día según la hora de Lima (no la del visitante)
  const setPeriod = () => {
    const hour = Number(
      new Date().toLocaleString('en-US', {
        timeZone: 'America/Lima',
        hour: 'numeric',
        hour12: false,
      }),
    ) % 24
    if (hour < 5) period.value = 'madrugada'
    else if (hour < 7) period.value = 'amanecer'
    else if (hour < 12) period.value = 'manana'
    else if (hour < 15) period.value = 'mediodia'
    else if (hour < 18) period.value = 'tarde'
    else if (hour < 19) period.value = 'anochecer'
    else period.value = 'noche'
  }

  const fetchWeather = async () => {
    try {
      const res = await fetch(API_URL)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      temperature.value = data.current.temperature_2m
      updateTime()
      setWeatherKind(data.current.weather_code, data.current.is_day)
    } catch (error) {
      console.error('Error al obtener datos del clima:', error)
    }
  }

  onMounted(() => {
    fetchWeather()
    updateTime()
    setPeriod()
    timeTimer = setInterval(() => {
      updateTime()
      setPeriod()
    }, 60000)
  })

  onUnmounted(() => {
    if (timeTimer) {
      clearInterval(timeTimer)
      timeTimer = null
    }
  })

  return {
    temperature,
    localTime,
    weatherKind,
    weatherCode,
    period,
    fetchWeather,
  }
}
