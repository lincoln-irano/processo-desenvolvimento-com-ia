import { afterEach, describe, expect, it, vi } from 'vitest';
import { getWeatherByCity } from './weather.service';
import { CityNotFoundError, InvalidCityError } from './errors';
import * as openMeteoClient from '../data/clients/open-meteo.client';

const geocodingMatch = {
  name: 'São Paulo',
  country: 'Brasil',
  latitude: -23.55,
  longitude: -46.63,
  timezone: 'America/Sao_Paulo',
};

const forecastResult = {
  timezone: 'America/Sao_Paulo',
  current: {
    temperature_2m: 24.5,
    apparent_temperature: 26.1,
    relative_humidity_2m: 70,
    wind_speed_10m: 12.3,
    weather_code: 3,
    is_day: 1,
  },
  daily: {
    time: ['2026-06-03', '2026-06-04'],
    weather_code: [3, 61],
    temperature_2m_max: [25, 22],
    temperature_2m_min: [15, 14],
    uv_index_max: [6, 4],
    precipitation_probability_max: [20, 80],
  },
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('getWeatherByCity', () => {
  it('should build a weather report from geocoding and forecast data', async () => {
    vi.spyOn(openMeteoClient, 'geocodeCity').mockResolvedValue(geocodingMatch);
    vi.spyOn(openMeteoClient, 'fetchForecast').mockResolvedValue(forecastResult);

    const report = await getWeatherByCity('São Paulo');

    expect(report.location.name).toBe('São Paulo');
    expect(report.current.temperature).toBe(24.5);
    expect(report.current.uvIndex).toBe(6);
    expect(report.current.condition.group).toBe('clouds');
    expect(report.daily).toHaveLength(2);
    expect(report.daily[1].condition.group).toBe('rain');
  });

  it('should throw InvalidCityError when city is empty', async () => {
    await expect(getWeatherByCity('   ')).rejects.toBeInstanceOf(InvalidCityError);
  });

  it('should throw CityNotFoundError when geocoding returns no match', async () => {
    vi.spyOn(openMeteoClient, 'geocodeCity').mockResolvedValue(null);

    await expect(getWeatherByCity('Atlantis')).rejects.toBeInstanceOf(CityNotFoundError);
  });
});
