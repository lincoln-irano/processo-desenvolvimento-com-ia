import { useEffect } from 'react';
import {
  SearchBar,
  StatusMessage,
  WeatherPanel,
  getBackgroundGradient,
  useWeather,
} from '@/features/weather';

const DEFAULT_CITY = 'São Paulo';

const resolveGradient = (
  status: ReturnType<typeof useWeather>['status'],
  report: ReturnType<typeof useWeather>['report'],
): string => {
  if (status === 'success' && report) {
    return getBackgroundGradient(report.current.condition.icon, report.current.isDay);
  }
  return getBackgroundGradient('clear', true);
};

const WeatherPage = () => {
  const { status, report, errorMessage, search } = useWeather();

  useEffect(() => {
    search(DEFAULT_CITY);
  }, [search]);

  const gradient = resolveGradient(status, report);

  return (
    <div className={`min-h-screen w-full bg-gradient-to-b ${gradient} transition-colors duration-700`}>
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:py-12">
        <SearchBar onSearch={search} isLoading={status === 'loading'} />

        {status === 'idle' ? <StatusMessage variant="idle" /> : null}
        {status === 'loading' && !report ? <StatusMessage variant="loading" /> : null}
        {status === 'error' ? <StatusMessage variant="error" message={errorMessage ?? undefined} /> : null}
        {status === 'success' && report ? <WeatherPanel report={report} /> : null}
      </main>
    </div>
  );
};

export default WeatherPage;
