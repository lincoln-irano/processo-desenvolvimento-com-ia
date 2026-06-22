import { useMemo } from 'react';
import { Droplets } from 'lucide-react';
import WeatherIcon from './weather-icon';
import { formatTemperature, formatWeekday, isToday } from '../lib/format';
import type { DailyForecast } from '../types';

interface ForecastChartProps {
  daily: DailyForecast[];
  isDay: boolean;
}

interface TemperatureRange {
  min: number;
  max: number;
}

const computeRange = (daily: DailyForecast[]): TemperatureRange => {
  const mins = daily.map((day) => day.temperatureMin);
  const maxs = daily.map((day) => day.temperatureMax);
  return { min: Math.min(...mins), max: Math.max(...maxs) };
};

const buildBarStyle = (day: DailyForecast, range: TemperatureRange): React.CSSProperties => {
  const span = range.max - range.min || 1;
  const offset = ((day.temperatureMin - range.min) / span) * 100;
  const width = ((day.temperatureMax - day.temperatureMin) / span) * 100;
  return { marginLeft: `${offset}%`, width: `${Math.max(width, 6)}%` };
};

const ForecastChart = ({ daily, isDay }: ForecastChartProps) => {
  const range = useMemo(() => computeRange(daily), [daily]);

  return (
    <section className="rounded-2xl bg-white/15 p-4 backdrop-blur-xl ring-1 ring-white/15">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-white/70">
        7-day forecast
      </h2>
      <ul className="flex flex-col divide-y divide-white/10">
        {daily.map((day) => (
          <li key={day.date} className="flex items-center gap-3 py-2.5 text-white">
            <span className="w-10 text-sm font-medium">
              {isToday(day.date) ? 'Today' : formatWeekday(day.date)}
            </span>

            <WeatherIcon icon={day.condition.icon} isDay={isDay} className="h-6 w-6 shrink-0" />

            <span className="flex w-10 items-center justify-end gap-1 text-xs text-sky-200">
              <Droplets className="h-3 w-3" strokeWidth={2} />
              {Math.round(day.precipitationProbabilityMax)}%
            </span>

            <span className="w-9 text-right text-sm text-white/70">
              {formatTemperature(day.temperatureMin)}
            </span>

            <div className="h-1.5 flex-1 rounded-full bg-white/15">
              <div
                className="h-1.5 rounded-full bg-gradient-to-r from-cyan-300 via-yellow-300 to-orange-400"
                style={buildBarStyle(day, range)}
              />
            </div>

            <span className="w-9 text-sm font-medium">
              {formatTemperature(day.temperatureMax)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ForecastChart;
