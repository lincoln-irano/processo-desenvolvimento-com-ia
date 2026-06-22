import { getCondition, weekdayLabel, type WeatherData } from '@/lib/weather'

interface ForecastChartProps {
  daily: WeatherData['daily']
}

/**
 * Previsao de 7 dias com barras de amplitude entre temperatura minima e maxima,
 * inspirada na visualizacao do app Weather da Apple.
 */
export function ForecastChart({ daily }: ForecastChartProps) {
  const globalMin = Math.min(...daily.map((d) => d.temperatureMin))
  const globalMax = Math.max(...daily.map((d) => d.temperatureMax))
  const range = Math.max(globalMax - globalMin, 1)

  return (
    <div className="rounded-3xl bg-white/10 p-4 backdrop-blur-md ring-1 ring-white/15">
      <h2 className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-white/60">
        Previsão para 7 dias
      </h2>
      <div className="flex flex-col divide-y divide-white/10">
        {daily.map((day, i) => {
          const condition = getCondition(day.weatherCode, true)
          const Icon = condition.icon
          const leftPct = ((day.temperatureMin - globalMin) / range) * 100
          const widthPct = ((day.temperatureMax - day.temperatureMin) / range) * 100

          return (
            <div key={day.date} className="flex items-center gap-3 py-3">
              <span className="w-12 shrink-0 text-sm font-medium text-white">
                {weekdayLabel(day.date, i)}
              </span>

              <div className="flex w-12 shrink-0 items-center gap-1 text-white/80">
                <Icon className="h-5 w-5" />
                {day.precipitationProbability > 0 && (
                  <span className="text-[11px] font-medium text-sky-200">
                    {day.precipitationProbability}%
                  </span>
                )}
              </div>

              <span className="w-9 shrink-0 text-right text-sm text-white/50">
                {Math.round(day.temperatureMin)}°
              </span>

              <div className="relative h-1.5 flex-1 rounded-full bg-white/15">
                <div
                  className="absolute h-full rounded-full bg-gradient-to-r from-sky-300 via-amber-300 to-orange-400"
                  style={{
                    left: `${leftPct}%`,
                    width: `${Math.max(widthPct, 6)}%`,
                  }}
                />
              </div>

              <span className="w-9 shrink-0 text-sm font-medium text-white">
                {Math.round(day.temperatureMax)}°
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
