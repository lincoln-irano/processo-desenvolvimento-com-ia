import type { DailyForecast } from "../types";
import { getWeatherCondition } from "../lib/weather-conditions";

interface ForecastChartProps {
  daily: DailyForecast[];
}

const weekdayFormatter = new Intl.DateTimeFormat("pt-BR", { weekday: "short" });

const formatWeekday = (isoDate: string, index: number): string => {
  if (index === 0) return "Hoje";
  const label = weekdayFormatter.format(new Date(`${isoDate}T00:00:00`));
  return label.charAt(0).toUpperCase() + label.slice(1).replace(".", "");
};

const ForecastChart = ({ daily }: ForecastChartProps) => {
  const minTemp = Math.min(...daily.map((day) => day.temperatureMin));
  const maxTemp = Math.max(...daily.map((day) => day.temperatureMax));
  const range = maxTemp - minTemp || 1;

  return (
    <section className="rounded-2xl bg-white/15 p-4 backdrop-blur-md ring-1 ring-white/20">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white/70">
        Proximos 7 dias
      </h2>
      <ul className="flex flex-col gap-2">
        {daily.map((day, index) => {
          const condition = getWeatherCondition(day.weatherCode, true);
          const ConditionIcon = condition.Icon;
          const offset = ((day.temperatureMin - minTemp) / range) * 100;
          const width = ((day.temperatureMax - day.temperatureMin) / range) * 100;

          return (
            <li key={day.date} className="grid grid-cols-[3rem_1.5rem_2.5rem_1fr_2.5rem] items-center gap-2 text-white">
              <span className="text-sm font-medium text-white/90">{formatWeekday(day.date, index)}</span>
              <ConditionIcon className="size-5 text-white/90" aria-label={condition.label} />
              <span className="text-right text-sm text-white/70">{Math.round(day.temperatureMin)}°</span>
              <div className="relative h-2 rounded-full bg-white/15">
                <div
                  className="absolute h-2 rounded-full bg-gradient-to-r from-sky-300 via-amber-300 to-orange-400"
                  style={{ left: `${offset}%`, width: `${Math.max(width, 6)}%` }}
                />
              </div>
              <span className="text-right text-sm font-semibold">{Math.round(day.temperatureMax)}°</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default ForecastChart;
