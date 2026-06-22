export class InvalidCityError extends Error {
  constructor(message = 'City is required') {
    super(message);
    this.name = 'InvalidCityError';
  }
}

export class CityNotFoundError extends Error {
  constructor(message = 'City not found') {
    super(message);
    this.name = 'CityNotFoundError';
  }
}

export class WeatherProviderError extends Error {
  constructor(message = 'Failed to reach the weather provider') {
    super(message);
    this.name = 'WeatherProviderError';
  }
}
