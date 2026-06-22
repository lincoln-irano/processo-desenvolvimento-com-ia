import { MapPin } from 'lucide-react';
import WeatherIcon from './weather-icon';
import { formatTemperature } from '../lib/format';
import type { City, CurrentWeather as CurrentWeatherData } from '../types';

interface CurrentWeatherProps {
  city: City;
  current: CurrentWeatherData;
}

const CurrentWeather = ({ city, current }: CurrentWeatherProps) => (
  <section className="flex flex-col items-center text-center text-white">
    <div className="flex items-center gap-1.5 text-white/80">
      <MapPin className="h-4 w-4" strokeWidth={1.5} />
      <h1 className="text-lg font-medium">
        {city.name}
        {city.country ? `, ${city.country}` : ''}
      </h1>
    </div>

    <WeatherIcon icon={current.condition.icon} isDay={current.isDay} className="mt-4 h-24 w-24" />

    <p className="mt-2 text-7xl font-thin tracking-tighter sm:text-8xl">
      {formatTemperature(current.temperature)}
    </p>
    <p className="text-lg font-medium text-white/90">{current.condition.text}</p>
    <p className="mt-1 text-sm text-white/70">
      Feels like {formatTemperature(current.apparentTemperature)}
    </p>
  </section>
);

export default CurrentWeather;
