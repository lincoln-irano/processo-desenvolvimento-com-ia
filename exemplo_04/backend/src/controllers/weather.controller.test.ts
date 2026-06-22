import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';

vi.mock('../data/clients/open-meteo.client', () => ({
  geocodeCity: vi.fn(),
  fetchForecast: vi.fn(),
}));

import { createApp } from '../app';
import { fetchForecast, geocodeCity } from '../data/clients/open-meteo.client';

const geocodeCityMock = vi.mocked(geocodeCity);
const fetchForecastMock = vi.mocked(fetchForecast);

let server: Server;
let baseUrl: string;

beforeAll(async () => {
  server = createApp().listen(0);
  await new Promise<void>((resolve) => server.once('listening', resolve));
  const { port } = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${port}`;
});

afterAll(() => {
  server.close();
});

describe('GET /weather', () => {
  it('should return 400 when city is missing', async () => {
    const response = await fetch(`${baseUrl}/weather`);
    expect(response.status).toBe(400);
  });

  it('should return 404 when city is not found', async () => {
    geocodeCityMock.mockResolvedValueOnce(null);
    const response = await fetch(`${baseUrl}/weather?city=Atlantis`);
    expect(response.status).toBe(404);
  });

  it('should return 200 with the weather report on success', async () => {
    geocodeCityMock.mockResolvedValueOnce({
      name: 'Lisboa',
      country: 'Portugal',
      latitude: 38.7,
      longitude: -9.1,
      timezone: 'Europe/Lisbon',
    });
    fetchForecastMock.mockResolvedValueOnce({
      timezone: 'Europe/Lisbon',
      current: {
        temperature_2m: 19,
        apparent_temperature: 18,
        relative_humidity_2m: 60,
        wind_speed_10m: 10,
        weather_code: 0,
        is_day: 1,
      },
      daily: {
        time: ['2026-06-03'],
        weather_code: [0],
        temperature_2m_max: [22],
        temperature_2m_min: [13],
        uv_index_max: [5],
        precipitation_probability_max: [10],
      },
    });

    const response = await fetch(`${baseUrl}/weather?city=Lisboa`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.location.name).toBe('Lisboa');
    expect(body.current.condition.group).toBe('clear');
  });
});
