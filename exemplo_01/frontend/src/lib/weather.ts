export interface WeatherData {
  location: {
    name: string
    country?: string
    admin1?: string
    latitude: number
    longitude: number
    timezone?: string
  }
  current: {
    time: string
    temperature: number
    apparentTemperature: number
    humidity: number
    precipitation: number
    weatherCode: number
    windSpeed: number
    isDay: boolean
  }
  units: {
    temperature: string
    windSpeed: string
    humidity: string
    precipitation: string
  }
}

// Descrições dos códigos WMO usados pela Open-Meteo
const WEATHER_CODES: Record<number, string> = {
  0: 'Céu limpo',
  1: 'Predomínio de sol',
  2: 'Parcialmente nublado',
  3: 'Nublado',
  45: 'Nevoeiro',
  48: 'Nevoeiro com geada',
  51: 'Garoa leve',
  53: 'Garoa moderada',
  55: 'Garoa intensa',
  56: 'Garoa congelante leve',
  57: 'Garoa congelante intensa',
  61: 'Chuva fraca',
  63: 'Chuva moderada',
  65: 'Chuva forte',
  66: 'Chuva congelante leve',
  67: 'Chuva congelante forte',
  71: 'Neve fraca',
  73: 'Neve moderada',
  75: 'Neve forte',
  77: 'Grãos de neve',
  80: 'Pancadas de chuva fracas',
  81: 'Pancadas de chuva moderadas',
  82: 'Pancadas de chuva violentas',
  85: 'Pancadas de neve fracas',
  86: 'Pancadas de neve fortes',
  95: 'Trovoada',
  96: 'Trovoada com granizo leve',
  99: 'Trovoada com granizo forte',
}

export function describeWeather(code: number): string {
  return WEATHER_CODES[code] ?? 'Condição desconhecida'
}

const API_BASE = 'http://localhost:3000/api'

async function request(url: string): Promise<WeatherData> {
  const res = await fetch(url)
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(body?.error ?? `Erro ${res.status} ao buscar o clima`)
  }
  return (await res.json()) as WeatherData
}

export function fetchWeatherByCity(city: string): Promise<WeatherData> {
  return request(`${API_BASE}/weather?city=${encodeURIComponent(city)}`)
}

export function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
  return request(`${API_BASE}/weather?lat=${lat}&lon=${lon}`)
}
