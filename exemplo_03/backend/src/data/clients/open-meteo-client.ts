import { City } from '../../types/weather';
import { WeatherProviderError } from '../../services/errors';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const FORECAST_DAYS = 7;

interface GeocodingResult {
  readonly name: string;
  readonly country?: string;
  readonly latitude: number;
  readonly longitude: number;
}

interface GeocodingResponse {
  readonly results?: GeocodingResult[];
}

export interface ForecastResponse {
  readonly current: {
    readonly temperature_2m: number;
    readonly apparent_temperature: number;
    readonly relative_humidity_2m: number;
    readonly weather_code: number;
    readonly wind_speed_10m: number;
    readonly is_day: number;
  };
  readonly daily: {
    readonly time: string[];
    readonly weather_code: number[];
    readonly temperature_2m_max: number[];
    readonly temperature_2m_min: number[];
    readonly uv_index_max: number[];
    readonly precipitation_probability_max: number[];
  };
}

export interface Coordinates {
  readonly latitude: number;
  readonly longitude: number;
}

const fetchJson = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new WeatherProviderError(`Open-Meteo responded with status ${response.status}`);
  }
  return (await response.json()) as T;
};

export const geocodeCity = async (city: string): Promise<City | null> => {
  const query = new URLSearchParams({
    name: city,
    count: '1',
    language: 'en',
    format: 'json',
  });

  const data = await fetchJson<GeocodingResponse>(`${GEOCODING_URL}?${query.toString()}`);
  const result = data.results?.[0];
  if (!result) return null;

  return {
    name: result.name,
    country: result.country ?? '',
    latitude: result.latitude,
    longitude: result.longitude,
  };
};

export const fetchForecast = async (coordinates: Coordinates): Promise<ForecastResponse> => {
  const query = new URLSearchParams({
    latitude: String(coordinates.latitude),
    longitude: String(coordinates.longitude),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: String(FORECAST_DAYS),
  });

  return fetchJson<ForecastResponse>(`${FORECAST_URL}?${query.toString()}`);
};
