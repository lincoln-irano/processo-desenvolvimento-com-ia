import type { City, CurrentWeather, DailyForecast, WeatherReport } from '../types/weather';
import type { ForecastResponse, Coordinates } from '../data/clients/open-meteo-client';
import { CityNotFoundError, InvalidCityError } from './errors';
import { mapWeatherCode } from './weather-condition';

interface WeatherDependencies {
  readonly geocodeCity: (city: string) => Promise<City | null>;
  readonly fetchForecast: (coordinates: Coordinates) => Promise<ForecastResponse>;
}

const buildCurrentWeather = (forecast: ForecastResponse): CurrentWeather => {
  const { current, daily } = forecast;
  return {
    temperature: current.temperature_2m,
    apparentTemperature: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    uvIndex: daily.uv_index_max[0] ?? 0,
    precipitationProbability: daily.precipitation_probability_max[0] ?? 0,
    weatherCode: current.weather_code,
    condition: mapWeatherCode(current.weather_code),
    isDay: current.is_day === 1,
  };
};

const buildDailyForecast = (forecast: ForecastResponse): DailyForecast[] => {
  const { daily } = forecast;
  return daily.time.map((date, index) => ({
    date,
    weatherCode: daily.weather_code[index],
    condition: mapWeatherCode(daily.weather_code[index]),
    temperatureMax: daily.temperature_2m_max[index],
    temperatureMin: daily.temperature_2m_min[index],
    uvIndexMax: daily.uv_index_max[index] ?? 0,
    precipitationProbabilityMax: daily.precipitation_probability_max[index] ?? 0,
  }));
};

export default class WeatherService {
  private readonly dependencies: WeatherDependencies;

  constructor(dependencies: WeatherDependencies) {
    this.dependencies = dependencies;
  }

  async getWeatherByCity(city: string): Promise<WeatherReport> {
    const trimmedCity = city?.trim();
    if (!trimmedCity) throw new InvalidCityError();

    const foundCity = await this.dependencies.geocodeCity(trimmedCity);
    if (!foundCity) throw new CityNotFoundError(trimmedCity);

    const forecast = await this.dependencies.fetchForecast({
      latitude: foundCity.latitude,
      longitude: foundCity.longitude,
    });

    return {
      city: foundCity,
      current: buildCurrentWeather(forecast),
      daily: buildDailyForecast(forecast),
    };
  }
}
