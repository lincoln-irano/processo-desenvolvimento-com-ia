export class InvalidCityError extends Error {
  constructor(message = "City parameter is missing or invalid") {
    super(message);
    this.name = "InvalidCityError";
  }
}

export class CityNotFoundError extends Error {
  constructor(city: string) {
    super(`City not found: ${city}`);
    this.name = "CityNotFoundError";
  }
}

export class UpstreamWeatherError extends Error {
  constructor(message = "Failed to reach the Open-Meteo service") {
    super(message);
    this.name = "UpstreamWeatherError";
  }
}
