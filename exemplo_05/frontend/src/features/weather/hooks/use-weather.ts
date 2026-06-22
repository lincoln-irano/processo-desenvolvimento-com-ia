import { useCallback, useState } from "react";
import { fetchWeatherByCity, WeatherRequestError } from "../api/weather-api";
import type { WeatherReport } from "../types";

type WeatherStatus = "idle" | "loading" | "success" | "error";

interface UseWeatherResult {
  status: WeatherStatus;
  report: WeatherReport | null;
  errorMessage: string | null;
  searchCity: (city: string) => Promise<void>;
}

const GENERIC_ERROR = "Nao foi possivel completar a busca. Tente novamente.";

export const useWeather = (): UseWeatherResult => {
  const [status, setStatus] = useState<WeatherStatus>("idle");
  const [report, setReport] = useState<WeatherReport | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const searchCity = useCallback(async (city: string) => {
    const trimmedCity = city.trim();
    if (!trimmedCity) {
      setStatus("error");
      setErrorMessage("Digite o nome de uma cidade para buscar.");
      return;
    }

    setStatus("loading");
    setErrorMessage(null);

    try {
      const result = await fetchWeatherByCity(trimmedCity);
      setReport(result);
      setStatus("success");
    } catch (error) {
      const message = error instanceof WeatherRequestError ? error.message : GENERIC_ERROR;
      setErrorMessage(message);
      setStatus("error");
    }
  }, []);

  return { status, report, errorMessage, searchCity };
};
