import { describe, expect, it, vi } from 'vitest';
import WeatherService from './weather.service';
import type { ForecastResponse } from '../data/clients/open-meteo-client';
import type { City } from '../types/weather';

const buildCity = (): City => ({
  name: 'Lisbon',
  country: 'Portugal',
  latitude: 38.72,
  longitude: -9.14,
});

const buildForecast = (): ForecastResponse => ({
  current: {
    temperature_2m: 21.4,
    apparent_temperature: 20.1,
    relative_humidity_2m: 60,
    weather_code: 61,
    wind_speed_10m: 12.5,
    is_day: 1,
  },
  daily: {
    time: ['2026-06-03', '2026-06-04'],
    weather_code: [61, 0],
    temperature_2m_max: [24, 26],
    temperature_2m_min: [16, 17],
    uv_index_max: [7, 8],
    precipitation_probability_max: [40, 10],
  },
});

describe('WeatherService', () => {
  it('should build a weather report for a valid city', async () => {
    const geocodeCity = vi.fn().mockResolvedValue(buildCity());
    const fetchForecast = vi.fn().mockResolvedValue(buildForecast());
    const service = new WeatherService({ geocodeCity, fetchForecast });

    const report = await service.getWeatherByCity('Lisbon');

    expect(report.city.name).toBe('Lisbon');
    expect(report.current.temperature).toBe(21.4);
    expect(report.current.uvIndex).toBe(7);
    expect(report.current.precipitationProbability).toBe(40);
    expect(report.current.condition.icon).toBe('rain');
    expect(report.current.isDay).toBe(true);
    expect(report.daily).toHaveLength(2);
    expect(report.daily[1].condition.icon).toBe('clear');
  });

  it('should throw InvalidCityError when the city is empty', async () => {
    const geocodeCity = vi.fn();
    const fetchForecast = vi.fn();
    const service = new WeatherService({ geocodeCity, fetchForecast });

    await expect(service.getWeatherByCity('   ')).rejects.toThrow('City parameter is required');
    expect(geocodeCity).not.toHaveBeenCalled();
  });

  it('should throw CityNotFoundError when geocoding returns no city', async () => {
    const geocodeCity = vi.fn().mockResolvedValue(null);
    const fetchForecast = vi.fn();
    const service = new WeatherService({ geocodeCity, fetchForecast });

    await expect(service.getWeatherByCity('Nowhere')).rejects.toThrow('City not found: Nowhere');
    expect(fetchForecast).not.toHaveBeenCalled();
  });
});
