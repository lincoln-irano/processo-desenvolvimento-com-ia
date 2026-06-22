import { Loader2 } from 'lucide-react';
import {
  CurrentWeatherPanel,
  ForecastChart,
  WeatherMetrics,
  WeatherSearch,
  resolveBackgroundGradient,
  useWeather,
} from '@/features/weather';

const DEFAULT_GRADIENT = 'from-sky-500 via-sky-600 to-blue-700';

const WeatherPage = () => {
  const { status, report, errorMessage, searchCity } = useWeather();

  const gradient = report
    ? resolveBackgroundGradient(report.current.condition.group, report.current.isDay)
    : DEFAULT_GRADIENT;

  return (
    <main className={`min-h-screen bg-gradient-to-b ${gradient} transition-colors duration-700`}>
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center gap-6 px-4 py-10">
        <WeatherSearch isLoading={status === 'loading'} onSearch={searchCity} />

        {status === 'loading' && (
          <div className="flex flex-1 items-center gap-2 text-white/80">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            <span>Carregando clima...</span>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="mt-8 rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-center text-white backdrop-blur-xl"
          >
            {errorMessage}
          </div>
        )}

        {status === 'success' && report && (
          <div className="flex w-full flex-col gap-6">
            <CurrentWeatherPanel location={report.location} current={report.current} />
            <WeatherMetrics current={report.current} />
            <ForecastChart daily={report.daily} />
          </div>
        )}
      </div>
    </main>
  );
};

export default WeatherPage;
