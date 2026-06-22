import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  type LucideIcon,
} from "lucide-react";

export interface WeatherCondition {
  label: string;
  Icon: LucideIcon;
  gradient: string;
  accent: string;
}

const CLEAR_DAY: WeatherCondition = {
  label: "Ceu limpo",
  Icon: Sun,
  gradient: "from-sky-400 via-sky-500 to-blue-600",
  accent: "text-amber-200",
};

const CLEAR_NIGHT: WeatherCondition = {
  label: "Noite limpa",
  Icon: Moon,
  gradient: "from-slate-800 via-indigo-900 to-slate-950",
  accent: "text-indigo-200",
};

const CLOUDY_DAY: WeatherCondition = {
  label: "Parcialmente nublado",
  Icon: CloudSun,
  gradient: "from-sky-500 via-slate-400 to-slate-600",
  accent: "text-slate-100",
};

const CLOUDY_NIGHT: WeatherCondition = {
  label: "Nublado",
  Icon: CloudMoon,
  gradient: "from-slate-700 via-slate-800 to-slate-950",
  accent: "text-slate-200",
};

const OVERCAST: WeatherCondition = {
  label: "Encoberto",
  Icon: Cloud,
  gradient: "from-slate-500 via-slate-600 to-slate-700",
  accent: "text-slate-100",
};

const FOG: WeatherCondition = {
  label: "Nevoeiro",
  Icon: CloudFog,
  gradient: "from-slate-400 via-slate-500 to-slate-600",
  accent: "text-slate-100",
};

const DRIZZLE: WeatherCondition = {
  label: "Garoa",
  Icon: CloudDrizzle,
  gradient: "from-slate-500 via-sky-700 to-slate-800",
  accent: "text-sky-200",
};

const RAIN: WeatherCondition = {
  label: "Chuva",
  Icon: CloudRain,
  gradient: "from-slate-600 via-sky-800 to-slate-900",
  accent: "text-sky-200",
};

const SNOW: WeatherCondition = {
  label: "Neve",
  Icon: CloudSnow,
  gradient: "from-sky-200 via-slate-300 to-slate-500",
  accent: "text-sky-700",
};

const THUNDERSTORM: WeatherCondition = {
  label: "Tempestade",
  Icon: CloudLightning,
  gradient: "from-slate-800 via-violet-900 to-slate-950",
  accent: "text-violet-200",
};

const resolveClear = (isDay: boolean): WeatherCondition => (isDay ? CLEAR_DAY : CLEAR_NIGHT);

const resolvePartlyCloudy = (isDay: boolean): WeatherCondition =>
  isDay ? CLOUDY_DAY : CLOUDY_NIGHT;

export const getWeatherCondition = (weatherCode: number, isDay: boolean): WeatherCondition => {
  if (weatherCode === 0) return resolveClear(isDay);
  if (weatherCode === 1 || weatherCode === 2) return resolvePartlyCloudy(isDay);
  if (weatherCode === 3) return OVERCAST;
  if (weatherCode === 45 || weatherCode === 48) return FOG;
  if (weatherCode >= 51 && weatherCode <= 57) return DRIZZLE;
  if (weatherCode >= 61 && weatherCode <= 67) return RAIN;
  if (weatherCode >= 80 && weatherCode <= 82) return RAIN;
  if (weatherCode >= 71 && weatherCode <= 77) return SNOW;
  if (weatherCode === 85 || weatherCode === 86) return SNOW;
  if (weatherCode >= 95) return THUNDERSTORM;
  return OVERCAST;
};
