import type { WeatherReport } from '../types';

const API_BASE_URL = 'http://localhost:3000';

export class WeatherApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'WeatherApiError';
    this.status = status;
  }
}

interface ErrorPayload {
  message?: string;
}

const extractErrorMessage = async (response: Response): Promise<string> => {
  try {
    const payload = (await response.json()) as ErrorPayload;
    return payload.message ?? 'Failed to fetch weather data';
  } catch {
    return 'Failed to fetch weather data';
  }
};

export const fetchWeatherByCity = async (city: string): Promise<WeatherReport> => {
  const query = new URLSearchParams({ city });
  const response = await fetch(`${API_BASE_URL}/weather?${query.toString()}`);

  if (!response.ok) {
    const message = await extractErrorMessage(response);
    throw new WeatherApiError(message, response.status);
  }

  return (await response.json()) as WeatherReport;
};
