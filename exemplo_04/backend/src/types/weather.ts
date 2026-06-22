export type WeatherConditionGroup =
  | 'clear'
  | 'clouds'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'storm';

export interface WeatherCondition {
  code: number;
  label: string;
  icon: string;
  group: WeatherConditionGroup;
}

export interface WeatherLocation {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  precipitationProbability: number;
  isDay: boolean;
  condition: WeatherCondition;
}

export interface DailyForecast {
  date: string;
  temperatureMin: number;
  temperatureMax: number;
  condition: WeatherCondition;
}

export interface WeatherReport {
  location: WeatherLocation;
  current: CurrentWeather;
  daily: DailyForecast[];
}
