import { UpstreamWeatherError } from "../../errors/weather-errors.js";
import type {
  CityLocation,
  CurrentWeather,
  DailyForecast,
} from "../../types/weather.js";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const FORECAST_DAYS = 7;

const CURRENT_FIELDS = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "weather_code",
  "wind_speed_10m",
  "is_day",
].join(",");

const DAILY_FIELDS = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "precipitation_probability_max",
  "uv_index_max",
].join(",");

interface GeocodingResult {
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

interface ForecastResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    uv_index_max: number[];
  };
}

const fetchJson = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new UpstreamWeatherError(`Open-Meteo responded with HTTP ${response.status}`);
  }
  return (await response.json()) as T;
};

export const geocodeCity = async (city: string): Promise<CityLocation | null> => {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`;
  const data = await fetchJson<GeocodingResponse>(url);
  const match = data.results?.[0];
  if (!match) return null;
  return {
    name: match.name,
    country: match.country ?? "",
    latitude: match.latitude,
    longitude: match.longitude,
  };
};

export const fetchForecast = async (
  location: CityLocation,
): Promise<{ current: CurrentWeather; daily: DailyForecast[] }> => {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: CURRENT_FIELDS,
    daily: DAILY_FIELDS,
    timezone: "auto",
    forecast_days: String(FORECAST_DAYS),
  });
  const data = await fetchJson<ForecastResponse>(`${FORECAST_URL}?${params.toString()}`);

  const current: CurrentWeather = {
    temperature: data.current.temperature_2m,
    apparentTemperature: data.current.apparent_temperature,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    uvIndex: data.daily.uv_index_max[0] ?? 0,
    precipitationProbability: data.daily.precipitation_probability_max[0] ?? 0,
    weatherCode: data.current.weather_code,
    isDay: data.current.is_day === 1,
  };

  const daily: DailyForecast[] = data.daily.time.map((date, index) => ({
    date,
    weatherCode: data.daily.weather_code[index],
    temperatureMax: data.daily.temperature_2m_max[index],
    temperatureMin: data.daily.temperature_2m_min[index],
    precipitationProbability: data.daily.precipitation_probability_max[index] ?? 0,
    uvIndex: data.daily.uv_index_max[index] ?? 0,
  }));

  return { current, daily };
};
