import { MapPin } from 'lucide-react';
import type { CurrentWeather, WeatherLocation } from '../types';
import WeatherIcon from './weather-icon';

interface CurrentWeatherPanelProps {
  location: WeatherLocation;
  current: CurrentWeather;
}

const CurrentWeatherPanel = ({ location, current }: CurrentWeatherPanelProps) => (
  <section className="flex flex-col items-center gap-2 text-center text-white">
    <div className="flex items-center gap-1.5 text-white/80">
      <MapPin className="h-4 w-4" aria-hidden />
      <h2 className="text-lg font-medium">
        {location.name}
        {location.country ? `, ${location.country}` : ''}
      </h2>
    </div>

    <WeatherIcon
      icon={current.condition.icon}
      isDay={current.isDay}
      className="h-24 w-24 text-white drop-shadow-lg"
    />

    <p className="text-7xl font-thin tracking-tighter sm:text-8xl">
      {Math.round(current.temperature)}°
    </p>
    <p className="text-xl font-medium text-white/90">{current.condition.label}</p>
    <p className="text-sm text-white/70">
      Sensação de {Math.round(current.apparentTemperature)}°
    </p>
  </section>
);

export default CurrentWeatherPanel;
