import { WeatherCondition, WeatherConditionGroup } from '../types/weather';

interface WeatherCodeDefinition {
  label: string;
  icon: string;
  group: WeatherConditionGroup;
}

const WEATHER_CODE_MAP: Record<number, WeatherCodeDefinition> = {
  0: { label: 'Céu limpo', icon: 'clear', group: 'clear' },
  1: { label: 'Predominantemente limpo', icon: 'mostly-clear', group: 'clear' },
  2: { label: 'Parcialmente nublado', icon: 'partly-cloudy', group: 'clouds' },
  3: { label: 'Nublado', icon: 'overcast', group: 'clouds' },
  45: { label: 'Névoa', icon: 'fog', group: 'fog' },
  48: { label: 'Névoa com geada', icon: 'fog', group: 'fog' },
  51: { label: 'Garoa leve', icon: 'drizzle', group: 'drizzle' },
  53: { label: 'Garoa moderada', icon: 'drizzle', group: 'drizzle' },
  55: { label: 'Garoa intensa', icon: 'drizzle', group: 'drizzle' },
  56: { label: 'Garoa congelante leve', icon: 'drizzle', group: 'drizzle' },
  57: { label: 'Garoa congelante intensa', icon: 'drizzle', group: 'drizzle' },
  61: { label: 'Chuva fraca', icon: 'rain', group: 'rain' },
  63: { label: 'Chuva moderada', icon: 'rain', group: 'rain' },
  65: { label: 'Chuva forte', icon: 'rain', group: 'rain' },
  66: { label: 'Chuva congelante fraca', icon: 'rain', group: 'rain' },
  67: { label: 'Chuva congelante forte', icon: 'rain', group: 'rain' },
  71: { label: 'Neve fraca', icon: 'snow', group: 'snow' },
  73: { label: 'Neve moderada', icon: 'snow', group: 'snow' },
  75: { label: 'Neve forte', icon: 'snow', group: 'snow' },
  77: { label: 'Grãos de neve', icon: 'snow', group: 'snow' },
  80: { label: 'Pancadas de chuva fracas', icon: 'rain', group: 'rain' },
  81: { label: 'Pancadas de chuva moderadas', icon: 'rain', group: 'rain' },
  82: { label: 'Pancadas de chuva fortes', icon: 'rain', group: 'rain' },
  85: { label: 'Pancadas de neve fracas', icon: 'snow', group: 'snow' },
  86: { label: 'Pancadas de neve fortes', icon: 'snow', group: 'snow' },
  95: { label: 'Tempestade', icon: 'storm', group: 'storm' },
  96: { label: 'Tempestade com granizo leve', icon: 'storm', group: 'storm' },
  99: { label: 'Tempestade com granizo forte', icon: 'storm', group: 'storm' },
};

const UNKNOWN_CONDITION: WeatherCodeDefinition = {
  label: 'Condição desconhecida',
  icon: 'overcast',
  group: 'clouds',
};

export const describeWeatherCode = (code: number): WeatherCondition => {
  const definition = WEATHER_CODE_MAP[code] ?? UNKNOWN_CONDITION;
  return { code, ...definition };
};
