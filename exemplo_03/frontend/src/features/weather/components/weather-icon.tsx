import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  HelpCircle,
  Moon,
  Sun,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface WeatherIconProps {
  icon: string;
  isDay: boolean;
  className?: string;
}

const DAY_ICONS: Record<string, LucideIcon> = {
  clear: Sun,
  'partly-cloudy': CloudSun,
  cloudy: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  snow: CloudSnow,
  thunderstorm: CloudLightning,
  unknown: HelpCircle,
};

const NIGHT_ICONS: Record<string, LucideIcon> = {
  clear: Moon,
  'partly-cloudy': CloudMoon,
};

const resolveIcon = (icon: string, isDay: boolean): LucideIcon => {
  if (!isDay && NIGHT_ICONS[icon]) return NIGHT_ICONS[icon];
  return DAY_ICONS[icon] ?? HelpCircle;
};

const WeatherIcon = ({ icon, isDay, className }: WeatherIconProps) => {
  const Icon = resolveIcon(icon, isDay);
  return <Icon className={className} strokeWidth={1.5} />;
};

export default WeatherIcon;
