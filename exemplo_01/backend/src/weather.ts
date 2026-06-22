import { Request, Response, Router } from 'express';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

interface GeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
  timezone?: string;
}

export interface WeatherResponse {
  location: {
    name: string;
    country?: string;
    admin1?: string;
    latitude: number;
    longitude: number;
    timezone?: string;
  };
  current: {
    time: string;
    temperature: number;
    apparentTemperature: number;
    humidity: number;
    precipitation: number;
    weatherCode: number;
    windSpeed: number;
    isDay: boolean;
  };
  units: {
    temperature: string;
    windSpeed: string;
    humidity: string;
    precipitation: string;
  };
}

async function geocodeCity(city: string): Promise<GeoResult> {
  const url = new URL(GEOCODING_URL);
  url.searchParams.set('name', city);
  url.searchParams.set('count', '1');
  url.searchParams.set('language', 'pt');
  url.searchParams.set('format', 'json');

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Geocoding API respondeu com status ${res.status}`);
  }

  const data = (await res.json()) as { results?: GeoResult[] };
  if (!data.results || data.results.length === 0) {
    const err = new Error(`Cidade "${city}" não encontrada`);
    (err as Error & { statusCode?: number }).statusCode = 404;
    throw err;
  }

  return data.results[0];
}

async function fetchWeather(latitude: number, longitude: number) {
  const url = new URL(WEATHER_URL);
  url.searchParams.set('latitude', String(latitude));
  url.searchParams.set('longitude', String(longitude));
  url.searchParams.set(
    'current',
    'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m'
  );
  url.searchParams.set('timezone', 'auto');

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Weather API respondeu com status ${res.status}`);
  }

  return (await res.json()) as {
    current: Record<string, number | string>;
    current_units: Record<string, string>;
  };
}

function buildResponse(
  geo: Pick<GeoResult, 'name' | 'country' | 'admin1' | 'latitude' | 'longitude' | 'timezone'>,
  weather: Awaited<ReturnType<typeof fetchWeather>>
): WeatherResponse {
  const { current, current_units } = weather;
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
      time: String(current.time),
      temperature: Number(current.temperature_2m),
      apparentTemperature: Number(current.apparent_temperature),
      humidity: Number(current.relative_humidity_2m),
      precipitation: Number(current.precipitation),
      weatherCode: Number(current.weather_code),
      windSpeed: Number(current.wind_speed_10m),
      isDay: Number(current.is_day) === 1,
    },
    units: {
      temperature: current_units.temperature_2m ?? '°C',
      windSpeed: current_units.wind_speed_10m ?? 'km/h',
      humidity: current_units.relative_humidity_2m ?? '%',
      precipitation: current_units.precipitation ?? 'mm',
    },
  };
}

export const weatherRouter = Router();

// GET /api/weather?city=São Paulo   ou   /api/weather?lat=-23.5&lon=-46.6
weatherRouter.get('/weather', async (req: Request, res: Response) => {
  try {
    const { city, lat, lon } = req.query;

    if (lat !== undefined && lon !== undefined) {
      const latitude = Number(lat);
      const longitude = Number(lon);
      if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
        return res.status(400).json({ error: 'Coordenadas (lat/lon) inválidas' });
      }
      const weather = await fetchWeather(latitude, longitude);
      return res.json(
        buildResponse(
          { name: 'Sua localização', latitude, longitude, timezone: undefined },
          weather
        )
      );
    }

    if (typeof city === 'string' && city.trim() !== '') {
      const geo = await geocodeCity(city.trim());
      const weather = await fetchWeather(geo.latitude, geo.longitude);
      return res.json(buildResponse(geo, weather));
    }

    return res.status(400).json({ error: 'Informe o parâmetro "city" ou "lat" e "lon"' });
  } catch (err) {
    const error = err as Error & { statusCode?: number };
    console.error('[weather] erro:', error.message);
    return res
      .status(error.statusCode ?? 502)
      .json({ error: error.message || 'Erro ao obter dados do clima' });
  }
});
