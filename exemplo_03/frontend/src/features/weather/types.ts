export interface City {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface WeatherCondition {
  text: string;
  icon: string;
}

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  precipitationProbability: number;
  weatherCode: number;
  condition: WeatherCondition;
  isDay: boolean;
}

export interface DailyForecast {
  date: string;
  weatherCode: number;
  condition: WeatherCondition;
  temperatureMax: number;
  temperatureMin: number;
  uvIndexMax: number;
  precipitationProbabilityMax: number;
}

export interface WeatherReport {
  city: City;
  current: CurrentWeather;
  daily: DailyForecast[];
}
