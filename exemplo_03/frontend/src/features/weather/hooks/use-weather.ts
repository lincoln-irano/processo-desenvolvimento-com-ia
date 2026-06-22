import { useCallback, useState } from 'react';
import { fetchWeatherByCity, WeatherApiError } from '../api/weather-api';
import type { WeatherReport } from '../types';

type WeatherStatus = 'idle' | 'loading' | 'success' | 'error';

interface UseWeatherResult {
  status: WeatherStatus;
  report: WeatherReport | null;
  errorMessage: string | null;
  search: (city: string) => Promise<void>;
}

const NOT_FOUND_MESSAGE = 'City not found. Check the spelling and try again.';
const PROVIDER_MESSAGE = 'The weather service is unavailable right now. Try again later.';
const GENERIC_MESSAGE = 'Something went wrong while fetching the weather.';

const resolveErrorMessage = (error: unknown): string => {
  if (error instanceof WeatherApiError) {
    if (error.status === 404) return NOT_FOUND_MESSAGE;
    if (error.status === 502) return PROVIDER_MESSAGE;
    if (error.status === 400) return error.message;
  }
  return GENERIC_MESSAGE;
};

const useWeather = (): UseWeatherResult => {
  const [status, setStatus] = useState<WeatherStatus>('idle');
  const [report, setReport] = useState<WeatherReport | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const search = useCallback(async (city: string): Promise<void> => {
    const trimmedCity = city.trim();
    if (!trimmedCity) return;

    setStatus('loading');
    setErrorMessage(null);

    try {
      const result = await fetchWeatherByCity(trimmedCity);
      setReport(result);
      setStatus('success');
    } catch (error) {
      setErrorMessage(resolveErrorMessage(error));
      setStatus('error');
    }
  }, []);

  return { status, report, errorMessage, search };
};

export default useWeather;
