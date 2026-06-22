import { useMemo } from 'react';
import type { DailyForecast } from '../types';
import WeatherIcon from './weather-icon';

const formatWeekday = (date: string, index: number): string => {
  if (index === 0) return 'Hoje';
  const label = new Date(`${date}T00:00:00`).toLocaleDateString('pt-BR', { weekday: 'short' });
  return label.replace('.', '');
};

interface RangeBarProps {
  day: DailyForecast;
  domainMin: number;
  domainSpan: number;
}

const RangeBar = ({ day, domainMin, domainSpan }: RangeBarProps) => {
  const offset = ((day.temperatureMin - domainMin) / domainSpan) * 100;
  const width = ((day.temperatureMax - day.temperatureMin) / domainSpan) * 100;
  return (
    <div className="relative h-2 w-full rounded-full bg-white/15">
      <div
        className="absolute h-2 rounded-full bg-gradient-to-r from-sky-300 via-amber-200 to-orange-400"
        style={{ left: `${offset}%`, width: `${Math.max(width, 6)}%` }}
      />
    </div>
  );
};

interface ForecastChartProps {
  daily: DailyForecast[];
}

const ForecastChart = ({ daily }: ForecastChartProps) => {
  const { domainMin, domainSpan } = useMemo(() => {
    const min = Math.min(...daily.map((day) => day.temperatureMin));
    const max = Math.max(...daily.map((day) => day.temperatureMax));
    return { domainMin: min, domainSpan: Math.max(max - min, 1) };
  }, [daily]);

  return (
    <section className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
      <h3 className="mb-3 text-sm font-medium uppercase tracking-wide text-white/70">
        Previsão para 7 dias
      </h3>
      <ul className="flex flex-col gap-3">
        {daily.map((day, index) => (
          <li key={day.date} className="grid grid-cols-[3rem_1.75rem_2.5rem_1fr_2.5rem] items-center gap-3 text-white">
            <span className="text-sm font-medium capitalize text-white/90">{formatWeekday(day.date, index)}</span>
            <WeatherIcon icon={day.condition.icon} isDay className="h-5 w-5 text-white/90" />
            <span className="text-right text-sm text-white/60">{Math.round(day.temperatureMin)}°</span>
            <RangeBar day={day} domainMin={domainMin} domainSpan={domainSpan} />
            <span className="text-right text-sm font-semibold">{Math.round(day.temperatureMax)}°</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ForecastChart;
