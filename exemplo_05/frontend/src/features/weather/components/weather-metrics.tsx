import { Droplets, Sun, Thermometer, Umbrella, Wind, type LucideIcon } from "lucide-react";
import type { CurrentWeather } from "../types";

interface WeatherMetricsProps {
  current: CurrentWeather;
}

interface Metric {
  key: string;
  label: string;
  value: string;
  Icon: LucideIcon;
}

const buildMetrics = (current: CurrentWeather): Metric[] => [
  {
    key: "apparent",
    label: "Sensacao termica",
    value: `${Math.round(current.apparentTemperature)}°`,
    Icon: Thermometer,
  },
  {
    key: "humidity",
    label: "Umidade",
    value: `${Math.round(current.humidity)}%`,
    Icon: Droplets,
  },
  {
    key: "wind",
    label: "Vento",
    value: `${Math.round(current.windSpeed)} km/h`,
    Icon: Wind,
  },
  {
    key: "uv",
    label: "Indice UV",
    value: `${Math.round(current.uvIndex)}`,
    Icon: Sun,
  },
  {
    key: "rain",
    label: "Chance de chuva",
    value: `${Math.round(current.precipitationProbability)}%`,
    Icon: Umbrella,
  },
];

const WeatherMetrics = ({ current }: WeatherMetricsProps) => {
  const metrics = buildMetrics(current);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {metrics.map((metric) => (
        <div
          key={metric.key}
          className="flex flex-col gap-2 rounded-2xl bg-white/15 p-4 backdrop-blur-md ring-1 ring-white/20"
        >
          <div className="flex items-center gap-2 text-white/70">
            <metric.Icon className="size-4" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-wide">{metric.label}</span>
          </div>
          <span className="text-xl font-semibold text-white">{metric.value}</span>
        </div>
      ))}
    </div>
  );
};

export default WeatherMetrics;
