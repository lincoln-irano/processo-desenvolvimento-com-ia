import { resolveWeatherIcon } from '../lib/weather-visuals';

interface WeatherIconProps {
  icon: string;
  isDay: boolean;
  className?: string;
}

const WeatherIcon = ({ icon, isDay, className }: WeatherIconProps) => {
  const Icon = resolveWeatherIcon(icon, isDay);
  return <Icon className={className} aria-hidden />;
};

export default WeatherIcon;
