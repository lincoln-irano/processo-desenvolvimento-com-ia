import { Droplets, Gauge, Sun, Thermometer, Wind } from 'lucide-react';
import MetricCard from './metric-card';
import { formatPercentage, formatTemperature, formatUvIndex, formatWindSpeed } from '../lib/format';
import type { CurrentWeather } from '../types';

interface WeatherMetricsProps {
  current: CurrentWeather;
}

const describeUvIndex = (uvIndex: number): string => {
  if (uvIndex <= 2) return 'Low';
  if (uvIndex <= 5) return 'Moderate';
  if (uvIndex <= 7) return 'High';
  if (uvIndex <= 10) return 'Very high';
  return 'Extreme';
};

const WeatherMetrics = ({ current }: WeatherMetricsProps) => (
  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
    <MetricCard
      icon={Thermometer}
      label="Feels like"
      value={formatTemperature(current.apparentTemperature)}
    />
    <MetricCard
      icon={Droplets}
      label="Humidity"
      value={formatPercentage(current.humidity)}
    />
    <MetricCard
      icon={Gauge}
      label="Rain chance"
      value={formatPercentage(current.precipitationProbability)}
    />
    <MetricCard
      icon={Wind}
      label="Wind"
      value={formatWindSpeed(current.windSpeed)}
    />
    <MetricCard
      icon={Sun}
      label="UV index"
      value={formatUvIndex(current.uvIndex)}
      hint={describeUvIndex(current.uvIndex)}
    />
  </div>
);

export default WeatherMetrics;
