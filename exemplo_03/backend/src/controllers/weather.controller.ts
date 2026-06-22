import { Request, Response } from 'express';
import WeatherService from '../services/weather.service';
import { fetchForecast, geocodeCity } from '../data/clients/open-meteo-client';
import { CityNotFoundError, InvalidCityError, WeatherProviderError } from '../services/errors';

const weatherService = new WeatherService({ geocodeCity, fetchForecast });

export const getWeather = async (req: Request, res: Response): Promise<Response> => {
  const city = typeof req.query.city === 'string' ? req.query.city : '';

  try {
    const report = await weatherService.getWeatherByCity(city);
    return res.status(200).json(report);
  } catch (error) {
    if (error instanceof InvalidCityError) {
      return res.status(400).json({ message: error.message });
    }
    if (error instanceof CityNotFoundError) {
      return res.status(404).json({ message: error.message });
    }
    if (error instanceof WeatherProviderError) {
      return res.status(502).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Unexpected error while fetching weather data' });
  }
};
