import { WeatherProviderError } from '../../services/errors';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const FORECAST_DAYS = 7;

export interface GeocodingMatch {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface ForecastResult {
  timezone: string;
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
    is_day: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    uv_index_max: number[];
    precipitation_probability_max: number[];
  };
}

const requestJson = async <T>(url: string): Promise<T> => {
  const response = await fetch(url).catch(() => {
    throw new WeatherProviderError();
  });
  if (!response.ok) {
    throw new WeatherProviderError(`Weather provider responded with ${response.status}`);
  }
  return (await response.json()) as T;
};

export const geocodeCity = async (city: string): Promise<GeocodingMatch | null> => {
  const params = new URLSearchParams({
    name: city,
    count: '1',
    language: 'pt',
    format: 'json',
  });
  const payload = await requestJson<{ results?: GeocodingMatch[] }>(`${GEOCODING_URL}?${params}`);
  const match = payload.results?.[0];
  return match ?? null;
};

export const fetchForecast = async (input: {
  latitude: number;
  longitude: number;
}): Promise<ForecastResult> => {
  const params = new URLSearchParams({
    latitude: String(input.latitude),
    longitude: String(input.longitude),
    timezone: 'auto',
    forecast_days: String(FORECAST_DAYS),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_probability_max',
  });
  return requestJson<ForecastResult>(`${FORECAST_URL}?${params}`);
};
