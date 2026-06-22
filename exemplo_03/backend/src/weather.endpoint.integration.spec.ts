import type { Server } from 'http';
import type { AddressInfo } from 'net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import createApp from './app';
import { WeatherReport } from './types/weather';

describe('GET /weather (integration)', () => {
  let server: Server;
  let baseUrl: string;

  beforeAll(async () => {
    const app = createApp();
    server = await new Promise<Server>((resolve) => {
      const listening = app.listen(0, () => resolve(listening));
    });
    const { port } = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${port}`;
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it('should return 400 when the city is missing', async () => {
    const response = await fetch(`${baseUrl}/weather`);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.message).toBeDefined();
  });

  it('should return 404 when the city does not exist', async () => {
    const response = await fetch(`${baseUrl}/weather?city=zzzzznotacity`);
    const body = await response.json();

    expect(response.status).toBe(404);
    expect(body.message).toBeDefined();
  });

  it('should return 200 with the weather report for a valid city', async () => {
    const response = await fetch(`${baseUrl}/weather?city=Lisbon`);
    const body = (await response.json()) as WeatherReport;

    expect(response.status).toBe(200);
    expect(body.city.name).toBeDefined();
    expect(typeof body.current.temperature).toBe('number');
    expect(typeof body.current.windSpeed).toBe('number');
    expect(typeof body.current.uvIndex).toBe('number');
    expect(body.current.condition.icon).toBeDefined();
    expect(body.daily).toHaveLength(7);
  });
});
