import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import type { WeatherConditionGroup } from '../types';

const DAY_ICONS: Record<string, LucideIcon> = {
  clear: Sun,
  'mostly-clear': CloudSun,
  'partly-cloudy': CloudSun,
  overcast: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
};

export const resolveWeatherIcon = (icon: string, isDay: boolean): LucideIcon => {
  if (icon === 'clear' && !isDay) return Moon;
  return DAY_ICONS[icon] ?? Cloud;
};

const DAY_GRADIENTS: Record<WeatherConditionGroup, string> = {
  clear: 'from-sky-400 via-sky-500 to-blue-600',
  clouds: 'from-slate-400 via-slate-500 to-slate-700',
  fog: 'from-slate-400 via-slate-500 to-slate-600',
  drizzle: 'from-sky-600 via-slate-600 to-slate-700',
  rain: 'from-slate-600 via-slate-700 to-slate-900',
  snow: 'from-sky-200 via-slate-300 to-slate-500',
  storm: 'from-slate-700 via-slate-900 to-black',
};

const NIGHT_GRADIENTS: Record<WeatherConditionGroup, string> = {
  clear: 'from-indigo-950 via-slate-900 to-black',
  clouds: 'from-slate-800 via-slate-900 to-slate-950',
  fog: 'from-slate-700 via-slate-800 to-slate-900',
  drizzle: 'from-slate-800 via-slate-900 to-black',
  rain: 'from-slate-800 via-slate-900 to-black',
  snow: 'from-slate-600 via-slate-700 to-slate-900',
  storm: 'from-slate-900 via-black to-black',
};

export const resolveBackgroundGradient = (
  group: WeatherConditionGroup,
  isDay: boolean,
): string => (isDay ? DAY_GRADIENTS[group] : NIGHT_GRADIENTS[group]);
