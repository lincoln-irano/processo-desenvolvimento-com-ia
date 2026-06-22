import { Request, Response } from 'express';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

interface GeoResult {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
  timezone?: string;
}

interface WeatherResponse {
  location: {
    name: string;
    country?: string;
    admin1?: string;
    latitude: number;
    longitude: number;
    timezone?: string;
  };
  current: {
    temperature: number;
    apparentTemperature: number;
    humidity: number;
    windSpeed: number;
    uvIndex: number;
    precipitationProbability: number;
    weatherCode: number;
    isDay: boolean;
    time: string;
  };
  daily: Array<{
    date: string;
    weatherCode: number;
    temperatureMax: number;
    temperatureMin: number;
    precipitationProbability: number;
    uvIndexMax: number;
  }>;
}

/**
 * Converte uma cidade em coordenadas usando a Open-Meteo Geocoding API.
 * Retorna null quando a cidade nao e encontrada.
 */
async function geocodeCity(city: string): Promise<GeoResult | null> {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Geocoding API respondeu com status ${response.status}`);
  }

  const data = (await response.json()) as { results?: GeoResult[] };

  if (!data.results || data.results.length === 0) {
    return null;
  }

  return data.results[0];
}

/**
 * Busca clima atual e previsao de 7 dias para uma coordenada.
 */
async function fetchForecast(geo: GeoResult): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: String(geo.latitude),
    longitude: String(geo.longitude),
    current:
      'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,uv_index,precipitation_probability,weather_code,is_day',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max',
    timezone: 'auto',
    forecast_days: '7',
    wind_speed_unit: 'kmh',
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Weather API respondeu com status ${response.status}`);
  }

  const data = (await response.json()) as any;

  const current = data.current ?? {};
  const daily = data.daily ?? {};

  const dailyForecast = (daily.time ?? []).map((date: string, i: number) => ({
    date,
    weatherCode: daily.weather_code?.[i] ?? 0,
    temperatureMax: daily.temperature_2m_max?.[i] ?? 0,
    temperatureMin: daily.temperature_2m_min?.[i] ?? 0,
    precipitationProbability: daily.precipitation_probability_max?.[i] ?? 0,
    uvIndexMax: daily.uv_index_max?.[i] ?? 0,
  }));

  return {
    location: {
      name: geo.name,
      country: geo.country,
      admin1: geo.admin1,
      latitude: geo.latitude,
      longitude: geo.longitude,
      timezone: geo.timezone,
    },
    current: {
      temperature: current.temperature_2m ?? 0,
      apparentTemperature: current.apparent_temperature ?? 0,
      humidity: current.relative_humidity_2m ?? 0,
      windSpeed: current.wind_speed_10m ?? 0,
      uvIndex: current.uv_index ?? 0,
      precipitationProbability: current.precipitation_probability ?? 0,
      weatherCode: current.weather_code ?? 0,
      isDay: current.is_day === 1,
      time: current.time ?? '',
    },
    daily: dailyForecast,
  };
}

/**
 * Handler do endpoint GET /weather?city={cidade}
 */
export async function getWeather(req: Request, res: Response): Promise<void> {
  const city = (req.query.city as string | undefined)?.trim();

  if (!city) {
    res.status(400).json({ error: 'O parametro "city" e obrigatorio.' });
    return;
  }

  let geo: GeoResult | null;
  try {
    geo = await geocodeCity(city);
  } catch (err) {
    console.error('Erro na geocodificacao:', err);
    res.status(502).json({ error: 'Falha ao consultar a API de geocodificacao da Open-Meteo.' });
    return;
  }

  if (!geo) {
    res.status(404).json({ error: `Cidade "${city}" nao encontrada.` });
    return;
  }

  try {
    const weather = await fetchForecast(geo);
    res.json(weather);
  } catch (err) {
    console.error('Erro ao buscar clima:', err);
    res.status(502).json({ error: 'Falha ao consultar a API de clima da Open-Meteo.' });
  }
}
