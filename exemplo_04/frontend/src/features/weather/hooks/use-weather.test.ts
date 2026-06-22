import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook, waitFor } from '@testing-library/react';
import { useWeather } from './use-weather';
import { WeatherRequestError } from '../api/weather-api';
import * as weatherApi from '../api/weather-api';
import type { WeatherReport } from '../types';

const report: WeatherReport = {
  location: { name: 'São Paulo', country: 'Brasil', latitude: -23, longitude: -46, timezone: 'America/Sao_Paulo' },
  current: {
    temperature: 24,
    apparentTemperature: 26,
    humidity: 70,
    windSpeed: 12,
    uvIndex: 6,
    precipitationProbability: 40,
    isDay: true,
    condition: { code: 0, label: 'Céu limpo', icon: 'clear', group: 'clear' },
  },
  daily: [],
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useWeather', () => {
  it('should load the default city on mount', async () => {
    vi.spyOn(weatherApi, 'fetchWeatherByCity').mockResolvedValue(report);

    const { result } = renderHook(() => useWeather());

    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.report?.location.name).toBe('São Paulo');
  });

  it('should expose an error message when the request fails', async () => {
    vi.spyOn(weatherApi, 'fetchWeatherByCity').mockRejectedValue(
      new WeatherRequestError(404, 'Cidade não encontrada.'),
    );

    const { result } = renderHook(() => useWeather());

    await act(async () => {
      await result.current.searchCity('Atlantis');
    });

    expect(result.current.status).toBe('error');
    expect(result.current.errorMessage).toBe('Cidade não encontrada.');
  });
});
