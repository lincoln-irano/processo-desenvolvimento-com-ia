import type { WeatherReport } from "../types";

const API_BASE_URL = "http://localhost:3000";

export class WeatherRequestError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "WeatherRequestError";
    this.status = status;
  }
}

const errorMessageForStatus = (status: number): string => {
  if (status === 404) return "Cidade nao encontrada. Verifique o nome e tente novamente.";
  if (status === 400) return "Informe uma cidade valida para consultar o clima.";
  if (status === 502) return "Nao foi possivel obter os dados de clima agora. Tente novamente.";
  return "Ocorreu um erro inesperado ao buscar o clima.";
};

export const fetchWeatherByCity = async (city: string): Promise<WeatherReport> => {
  const url = `${API_BASE_URL}/weather?city=${encodeURIComponent(city)}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new WeatherRequestError(response.status, errorMessageForStatus(response.status));
  }

  return (await response.json()) as WeatherReport;
};
