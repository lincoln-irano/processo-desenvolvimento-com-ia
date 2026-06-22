import { fetchForecast, ForecastResult, geocodeCity, GeocodingMatch } from '../data/clients/open-meteo.client';
import { CityNotFoundError, InvalidCityError } from './errors';
import { describeWeatherCode } from './weather-code';
import { DailyForecast, WeatherReport } from '../types/weather';

const buildDailyForecast = (daily: ForecastResult['daily']): DailyForecast[] =>
  daily.time.map((date, index) => ({
    date,
    temperatureMin: daily.temperature_2m_min[index],
    temperatureMax: daily.temperature_2m_max[index],
    condition: describeWeatherCode(daily.weather_code[index]),
  }));

const buildReport = (location: GeocodingMatch, forecast: ForecastResult): WeatherReport => ({
  location: {
    name: location.name,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude,
    timezone: forecast.timezone,
  },
  current: {
    temperature: forecast.current.temperature_2m,
    apparentTemperature: forecast.current.apparent_temperature,
    humidity: forecast.current.relative_humidity_2m,
    windSpeed: forecast.current.wind_speed_10m,
    uvIndex: forecast.daily.uv_index_max[0],
    precipitationProbability: forecast.daily.precipitation_probability_max[0],
    isDay: forecast.current.is_day === 1,
    condition: describeWeatherCode(forecast.current.weather_code),
  },
  daily: buildDailyForecast(forecast.daily),
});

export const getWeatherByCity = async (city: string): Promise<WeatherReport> => {
  const normalizedCity = city.trim();
  if (!normalizedCity) throw new InvalidCityError();

  const location = await geocodeCity(normalizedCity);
  if (!location) throw new CityNotFoundError();

  const forecast = await fetchForecast({
    latitude: location.latitude,
    longitude: location.longitude,
  });
  return buildReport(location, forecast);
};
