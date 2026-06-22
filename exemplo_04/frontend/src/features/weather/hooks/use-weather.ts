import { useCallback, useEffect, useState } from 'react';
import { fetchWeatherByCity, WeatherRequestError } from '../api/weather-api';
import type { WeatherReport } from '../types';

export type WeatherStatus = 'idle' | 'loading' | 'success' | 'error';

interface UseWeatherResult {
  status: WeatherStatus;
  report: WeatherReport | null;
  errorMessage: string;
  searchCity: (city: string) => Promise<void>;
}

const DEFAULT_CITY = 'São Paulo';
const GENERIC_ERROR = 'Não foi possível conectar ao serviço de clima.';

export const useWeather = (): UseWeatherResult => {
  const [status, setStatus] = useState<WeatherStatus>('idle');
  const [report, setReport] = useState<WeatherReport | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const searchCity = useCallback(async (city: string) => {
    if (!city.trim()) return;
    setStatus('loading');
    setErrorMessage('');
    try {
      const result = await fetchWeatherByCity(city.trim());
      setReport(result);
      setStatus('success');
    } catch (error) {
      const message = error instanceof WeatherRequestError ? error.message : GENERIC_ERROR;
      setErrorMessage(message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    void searchCity(DEFAULT_CITY);
  }, [searchCity]);

  return { status, report, errorMessage, searchCity };
};
