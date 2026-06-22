import { describe, expect, it, vi } from "vitest";
import WeatherService from "../src/services/weather-service.js";
import { CityNotFoundError, InvalidCityError } from "../src/errors/weather-errors.js";
import type { CityLocation } from "../src/types/weather.js";

const buildLocation = (): CityLocation => ({
  name: "Berlin",
  country: "Germany",
  latitude: 52.52,
  longitude: 13.41,
});

const buildForecast = () => ({
  current: {
    temperature: 20,
    apparentTemperature: 19,
    humidity: 60,
    windSpeed: 10,
    uvIndex: 4,
    precipitationProbability: 30,
    weatherCode: 1,
    isDay: true,
  },
  daily: [
    {
      date: "2026-06-03",
      weatherCode: 1,
      temperatureMax: 24,
      temperatureMin: 14,
      precipitationProbability: 30,
      uvIndex: 4,
    },
  ],
});

describe("WeatherService", () => {
  it("should return the weather report for a valid city", async () => {
    // Arrange
    const geocode = vi.fn().mockResolvedValue(buildLocation());
    const forecast = vi.fn().mockResolvedValue(buildForecast());
    const service = new WeatherService({ geocode, forecast });

    // Act
    const report = await service.getWeatherByCity("Berlin");

    // Assert
    expect(report.city.name).toBe("Berlin");
    expect(report.current.temperature).toBe(20);
    expect(report.daily).toHaveLength(1);
    expect(forecast).toHaveBeenCalledWith(buildLocation());
  });

  it("should throw InvalidCityError when the city is empty", async () => {
    // Arrange
    const geocode = vi.fn();
    const forecast = vi.fn();
    const service = new WeatherService({ geocode, forecast });

    // Act & Assert
    await expect(service.getWeatherByCity("   ")).rejects.toThrow(InvalidCityError);
    expect(geocode).not.toHaveBeenCalled();
  });

  it("should throw CityNotFoundError when geocoding finds no match", async () => {
    // Arrange
    const geocode = vi.fn().mockResolvedValue(null);
    const forecast = vi.fn();
    const service = new WeatherService({ geocode, forecast });

    // Act & Assert
    await expect(service.getWeatherByCity("Nowhereland")).rejects.toThrow(CityNotFoundError);
    expect(forecast).not.toHaveBeenCalled();
  });
});
