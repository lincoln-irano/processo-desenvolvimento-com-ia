import type { WeatherReport } from '../types';

const API_BASE_URL = 'http://localhost:3000';

export class WeatherRequestError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'WeatherRequestError';
    this.status = status;
  }
}

const messageForStatus = (status: number): string => {
  if (status === 404) return 'Cidade não encontrada. Verifique o nome e tente novamente.';
  if (status === 400) return 'Informe uma cidade para consultar o clima.';
  if (status === 502) return 'Não foi possível obter os dados climáticos agora. Tente mais tarde.';
  return 'Algo deu errado ao buscar o clima. Tente novamente.';
};

export const fetchWeatherByCity = async (city: string): Promise<WeatherReport> => {
  const query = new URLSearchParams({ city });
  const response = await fetch(`${API_BASE_URL}/weather?${query}`);
  if (!response.ok) {
    throw new WeatherRequestError(response.status, messageForStatus(response.status));
  }
  return (await response.json()) as WeatherReport;
};
