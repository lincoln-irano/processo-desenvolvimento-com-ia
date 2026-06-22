export interface City {
  readonly name: string;
  readonly country: string;
  readonly latitude: number;
  readonly longitude: number;
}

export interface WeatherCondition {
  readonly text: string;
  readonly icon: string;
}

export interface CurrentWeather {
  readonly temperature: number;
  readonly apparentTemperature: number;
  readonly humidity: number;
  readonly windSpeed: number;
  readonly uvIndex: number;
  readonly precipitationProbability: number;
  readonly weatherCode: number;
  readonly condition: WeatherCondition;
  readonly isDay: boolean;
}

export interface DailyForecast {
  readonly date: string;
  readonly weatherCode: number;
  readonly condition: WeatherCondition;
  readonly temperatureMax: number;
  readonly temperatureMin: number;
  readonly uvIndexMax: number;
  readonly precipitationProbabilityMax: number;
}

export interface WeatherReport {
  readonly city: City;
  readonly current: CurrentWeather;
  readonly daily: DailyForecast[];
}
