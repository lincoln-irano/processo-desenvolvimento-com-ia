export class InvalidCityError extends Error {
  constructor(message = 'City parameter is required') {
    super(message);
    this.name = 'InvalidCityError';
  }
}

export class CityNotFoundError extends Error {
  constructor(city: string) {
    super(`City not found: ${city}`);
    this.name = 'CityNotFoundError';
  }
}

export class WeatherProviderError extends Error {
  constructor(message = 'Failed to fetch data from the weather provider') {
    super(message);
    this.name = 'WeatherProviderError';
  }
}
