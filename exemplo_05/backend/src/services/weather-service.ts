import { fetchForecast, geocodeCity } from "../data/clients/open-meteo-client.js";
import { CityNotFoundError, InvalidCityError } from "../errors/weather-errors.js";
import type { CityLocation, CurrentWeather, DailyForecast, WeatherReport } from "../types/weather.js";

interface ForecastResult {
  current: CurrentWeather;
  daily: DailyForecast[];
}

interface WeatherDependencies {
  geocode: (city: string) => Promise<CityLocation | null>;
  forecast: (location: CityLocation) => Promise<ForecastResult>;
}

const defaultDependencies: WeatherDependencies = {
  geocode: geocodeCity,
  forecast: fetchForecast,
};

export default class WeatherService {
  private readonly geocode: WeatherDependencies["geocode"];
  private readonly forecast: WeatherDependencies["forecast"];

  constructor(dependencies: WeatherDependencies = defaultDependencies) {
    this.geocode = dependencies.geocode;
    this.forecast = dependencies.forecast;
  }

  async getWeatherByCity(city: string): Promise<WeatherReport> {
    const trimmedCity = city?.trim();
    if (!trimmedCity) {
      throw new InvalidCityError();
    }

    const location = await this.geocode(trimmedCity);
    if (!location) {
      throw new CityNotFoundError(trimmedCity);
    }

    const { current, daily } = await this.forecast(location);
    return { city: location, current, daily };
  }
}
