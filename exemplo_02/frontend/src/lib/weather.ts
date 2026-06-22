import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  Cloudy,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  type LucideIcon,
} from 'lucide-react'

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
    temperature: number
    apparentTemperature: number
    humidity: number
    windSpeed: number
    uvIndex: number
    precipitationProbability: number
    weatherCode: number
    isDay: boolean
    time: string
  }
  daily: Array<{
    date: string
    weatherCode: number
    temperatureMax: number
    temperatureMin: number
    precipitationProbability: number
    uvIndexMax: number
  }>
}

export interface WeatherCondition {
  label: string
  icon: LucideIcon
  /** chave usada para escolher o gradiente de fundo */
  group: 'clear' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'storm'
}

/**
 * Mapeia o codigo WMO da Open-Meteo para texto, icone e grupo de condicao.
 * https://open-meteo.com/en/docs#weathervariables
 */
export function getCondition(code: number, isDay = true): WeatherCondition {
  switch (code) {
    case 0:
      return { label: 'Céu limpo', icon: isDay ? Sun : Moon, group: 'clear' }
    case 1:
      return {
        label: 'Predominantemente limpo',
        icon: isDay ? CloudSun : CloudMoon,
        group: 'clear',
      }
    case 2:
      return {
        label: 'Parcialmente nublado',
        icon: isDay ? CloudSun : CloudMoon,
        group: 'cloudy',
      }
    case 3:
      return { label: 'Nublado', icon: Cloudy, group: 'cloudy' }
    case 45:
    case 48:
      return { label: 'Neblina', icon: CloudFog, group: 'fog' }
    case 51:
    case 53:
    case 55:
      return { label: 'Garoa', icon: CloudDrizzle, group: 'drizzle' }
    case 56:
    case 57:
      return { label: 'Garoa congelante', icon: CloudDrizzle, group: 'drizzle' }
    case 61:
      return { label: 'Chuva fraca', icon: CloudRain, group: 'rain' }
    case 63:
      return { label: 'Chuva moderada', icon: CloudRain, group: 'rain' }
    case 65:
      return { label: 'Chuva forte', icon: CloudRain, group: 'rain' }
    case 66:
    case 67:
      return { label: 'Chuva congelante', icon: CloudRain, group: 'rain' }
    case 71:
      return { label: 'Neve fraca', icon: CloudSnow, group: 'snow' }
    case 73:
      return { label: 'Neve moderada', icon: CloudSnow, group: 'snow' }
    case 75:
      return { label: 'Neve forte', icon: CloudSnow, group: 'snow' }
    case 77:
      return { label: 'Grãos de neve', icon: CloudSnow, group: 'snow' }
    case 80:
    case 81:
    case 82:
      return { label: 'Pancadas de chuva', icon: CloudRain, group: 'rain' }
    case 85:
    case 86:
      return { label: 'Pancadas de neve', icon: CloudSnow, group: 'snow' }
    case 95:
      return { label: 'Tempestade', icon: CloudLightning, group: 'storm' }
    case 96:
    case 99:
      return { label: 'Tempestade com granizo', icon: CloudLightning, group: 'storm' }
    default:
      return { label: 'Indefinido', icon: Cloud, group: 'cloudy' }
  }
}

/**
 * Gradiente de fundo dinamico de acordo com a condicao do clima e periodo do dia.
 */
export function getBackgroundGradient(code: number, isDay: boolean): string {
  if (!isDay) {
    return 'from-slate-900 via-indigo-950 to-slate-950'
  }

  const { group } = getCondition(code, isDay)
  switch (group) {
    case 'clear':
      return 'from-sky-400 via-blue-500 to-blue-700'
    case 'cloudy':
      return 'from-slate-400 via-slate-500 to-slate-700'
    case 'fog':
      return 'from-slate-300 via-slate-400 to-slate-600'
    case 'drizzle':
      return 'from-slate-500 via-sky-700 to-slate-800'
    case 'rain':
      return 'from-slate-600 via-slate-700 to-slate-900'
    case 'snow':
      return 'from-slate-300 via-blue-200 to-slate-400'
    case 'storm':
      return 'from-slate-700 via-purple-900 to-slate-950'
    default:
      return 'from-sky-400 via-blue-500 to-blue-700'
  }
}

export function uvLabel(uv: number): string {
  if (uv < 3) return 'Baixo'
  if (uv < 6) return 'Moderado'
  if (uv < 8) return 'Alto'
  if (uv < 11) return 'Muito alto'
  return 'Extremo'
}

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

export function weekdayLabel(dateStr: string, index: number): string {
  if (index === 0) return 'Hoje'
  // dateStr no formato YYYY-MM-DD — interpretar como data local
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = new Date(y, (m ?? 1) - 1, d ?? 1)
  return WEEKDAYS[date.getDay()] ?? ''
}
