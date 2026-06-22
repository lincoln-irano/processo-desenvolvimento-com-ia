import { MapPin } from "lucide-react";
import type { CityLocation, CurrentWeather as CurrentWeatherData } from "../types";
import { getWeatherCondition } from "../lib/weather-conditions";

interface CurrentWeatherProps {
  city: CityLocation;
  current: CurrentWeatherData;
}

const CurrentWeather = ({ city, current }: CurrentWeatherProps) => {
  const condition = getWeatherCondition(current.weatherCode, current.isDay);
  const ConditionIcon = condition.Icon;

  return (
    <section className="flex flex-col items-center gap-4 text-center text-white sm:flex-row sm:justify-between sm:text-left">
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-center gap-1 text-white/80 sm:justify-start">
          <MapPin className="size-4" aria-hidden="true" />
          <span className="text-sm font-medium">
            {city.name}
            {city.country ? `, ${city.country}` : ""}
          </span>
        </div>
        <p className="text-7xl font-bold leading-none">{Math.round(current.temperature)}°</p>
        <p className="text-lg font-medium text-white/90">{condition.label}</p>
      </div>
      <ConditionIcon
        className={`size-24 sm:size-32 ${condition.accent}`}
        aria-label={condition.label}
      />
    </section>
  );
};

export default CurrentWeather;
