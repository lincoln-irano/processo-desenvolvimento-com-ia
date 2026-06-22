import { Droplets, Sun, Thermometer, Umbrella, Wind, type LucideIcon } from 'lucide-react';
import type { CurrentWeather } from '../types';

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

const MetricCard = ({ icon: Icon, label, value }: MetricCardProps) => (
  <div className="flex flex-col gap-1 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
    <div className="flex items-center gap-2 text-white/70">
      <Icon className="h-4 w-4" aria-hidden />
      <span className="text-xs font-medium uppercase tracking-wide">{label}</span>
    </div>
    <span className="text-2xl font-semibold text-white">{value}</span>
  </div>
);

const roundTemperature = (value: number): string => `${Math.round(value)}°`;

interface WeatherMetricsProps {
  current: CurrentWeather;
}

const WeatherMetrics = ({ current }: WeatherMetricsProps) => (
  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
    <MetricCard icon={Thermometer} label="Sensação" value={roundTemperature(current.apparentTemperature)} />
    <MetricCard icon={Droplets} label="Umidade" value={`${Math.round(current.humidity)}%`} />
    <MetricCard icon={Wind} label="Vento" value={`${Math.round(current.windSpeed)} km/h`} />
    <MetricCard icon={Sun} label="Índice UV" value={`${Math.round(current.uvIndex)}`} />
    <MetricCard icon={Umbrella} label="Chuva" value={`${Math.round(current.precipitationProbability)}%`} />
  </div>
);

export default WeatherMetrics;
