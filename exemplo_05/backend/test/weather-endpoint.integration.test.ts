import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { createApp } from "../src/app.js";

let server: Server;
let baseUrl: string;
const realFetch = globalThis.fetch.bind(globalThis);

const mockOutbound = (handler: (url: string) => Response): void => {
  vi.spyOn(globalThis, "fetch").mockImplementation((input, init) => {
    const url = String(input);
    if (url.includes("127.0.0.1")) return realFetch(input, init);
    return Promise.resolve(handler(url));
  });
};

const geocodingPayload = {
  results: [{ name: "Berlin", country: "Germany", latitude: 52.52, longitude: 13.41 }],
};

const forecastPayload = {
  current: {
    temperature_2m: 21,
    relative_humidity_2m: 55,
    apparent_temperature: 20,
    weather_code: 2,
    wind_speed_10m: 12,
    is_day: 1,
  },
  daily: {
    time: ["2026-06-03", "2026-06-04"],
    weather_code: [2, 3],
    temperature_2m_max: [25, 23],
    temperature_2m_min: [15, 14],
    precipitation_probability_max: [20, 40],
    uv_index_max: [5, 6],
  },
};

const jsonResponse = (body: unknown): Response =>
  new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" } });

beforeAll(async () => {
  server = createApp().listen(0);
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const { port } = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${port}`;
});

afterEach(() => {
  vi.restoreAllMocks();
});

afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

describe("GET /weather", () => {
  it("should return 200 with the weather report for a valid city", async () => {
    // Arrange
    mockOutbound((url) =>
      url.includes("geocoding-api") ? jsonResponse(geocodingPayload) : jsonResponse(forecastPayload),
    );

    // Act
    const response = await fetch(`${baseUrl}/weather?city=Berlin`);
    const body = (await response.json()) as {
      city: { name: string };
      current: { temperature: number };
      daily: unknown[];
    };

    // Assert
    expect(response.status).toBe(200);
    expect(body.city.name).toBe("Berlin");
    expect(body.current.temperature).toBe(21);
    expect(body.daily).toHaveLength(2);
  });

  it("should return 400 when the city query is missing", async () => {
    // Act
    const response = await fetch(`${baseUrl}/weather`);
    const body = (await response.json()) as { message: string };

    // Assert
    expect(response.status).toBe(400);
    expect(body.message).toBeDefined();
  });

  it("should return 404 when the city is not found", async () => {
    // Arrange
    mockOutbound(() => jsonResponse({ results: [] }));

    // Act
    const response = await fetch(`${baseUrl}/weather?city=Nowhereland`);

    // Assert
    expect(response.status).toBe(404);
  });

  it("should return 502 when Open-Meteo fails", async () => {
    // Arrange
    mockOutbound(() => new Response("error", { status: 500 }));

    // Act
    const response = await fetch(`${baseUrl}/weather?city=Berlin`);

    // Assert
    expect(response.status).toBe(502);
  });
});
