import { AlertCircle, CloudSun, Loader2 } from "lucide-react";
import { useWeather } from "../hooks/use-weather";
import { getWeatherCondition } from "../lib/weather-conditions";
import CurrentWeather from "./current-weather";
import ForecastChart from "./forecast-chart";
import SearchBar from "./search-bar";
import WeatherMetrics from "./weather-metrics";

const IDLE_GRADIENT = "from-slate-700 via-slate-800 to-slate-900";

const WeatherPanel = () => {
  const { status, report, errorMessage, searchCity } = useWeather();

  const gradient =
    status === "success" && report
      ? getWeatherCondition(report.current.weatherCode, report.current.isDay).gradient
      : IDLE_GRADIENT;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${gradient} transition-colors duration-700`}>
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:py-12">
        <header className="flex flex-col gap-1 text-white">
          <h1 className="text-2xl font-bold">Painel de Clima</h1>
          <p className="text-sm text-white/70">
            Busque uma cidade para ver o clima atual e a previsao de 7 dias.
          </p>
        </header>

        <SearchBar onSearch={searchCity} isLoading={status === "loading"} />

        {status === "idle" && (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/10 p-10 text-center text-white/80 backdrop-blur-md ring-1 ring-white/15">
            <CloudSun className="size-12" aria-hidden="true" />
            <p>Comece pesquisando o nome de uma cidade.</p>
          </div>
        )}

        {status === "loading" && (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/10 p-10 text-center text-white/80 backdrop-blur-md ring-1 ring-white/15">
            <Loader2 className="size-10 animate-spin" aria-hidden="true" />
            <p>Carregando dados do clima...</p>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-2xl bg-red-500/20 p-4 text-white ring-1 ring-red-300/40 backdrop-blur-md"
          >
            <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
            <p className="text-sm font-medium">{errorMessage}</p>
          </div>
        )}

        {status === "success" && report && (
          <div className="flex flex-col gap-6">
            <CurrentWeather city={report.city} current={report.current} />
            <WeatherMetrics current={report.current} />
            <ForecastChart daily={report.daily} />
          </div>
        )}
      </main>
    </div>
  );
};

export default WeatherPanel;
