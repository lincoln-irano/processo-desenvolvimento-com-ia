import { Request, Response } from 'express';
import { getWeatherByCity } from '../services/weather.service';
import { CityNotFoundError, InvalidCityError, WeatherProviderError } from '../services/errors';

const readCity = (value: unknown): string => (typeof value === 'string' ? value : '');

export const getWeather = async (req: Request, res: Response): Promise<Response> => {
  const city = readCity(req.query.city);

  try {
    const report = await getWeatherByCity(city);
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
    return res.status(500).json({ message: 'Unexpected error' });
  }
};
