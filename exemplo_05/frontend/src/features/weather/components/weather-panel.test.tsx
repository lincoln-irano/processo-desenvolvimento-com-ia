import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WeatherPanel from "./weather-panel";
import type { WeatherReport } from "../types";

const buildReport = (): WeatherReport => ({
  city: { name: "Berlin", country: "Germany", latitude: 52.52, longitude: 13.41 },
  current: {
    temperature: 21,
    apparentTemperature: 20,
    humidity: 55,
    windSpeed: 12,
    uvIndex: 5,
    precipitationProbability: 20,
    weatherCode: 0,
    isDay: true,
  },
  daily: [
    {
      date: "2026-06-03",
      weatherCode: 0,
      temperatureMax: 25,
      temperatureMin: 15,
      precipitationProbability: 20,
      uvIndex: 5,
    },
  ],
});

const jsonResponse = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

afterEach(() => {
  vi.restoreAllMocks();
});

describe("WeatherPanel", () => {
  it("should display the current weather after a successful search", async () => {
    // Arrange
    vi.spyOn(globalThis, "fetch").mockResolvedValue(jsonResponse(buildReport()));
    render(<WeatherPanel />);

    // Act
    await userEvent.type(screen.getByLabelText("Cidade"), "Berlin");
    await userEvent.click(screen.getByRole("button", { name: "Buscar" }));

    // Assert
    await waitFor(() => expect(screen.getByText("21°")).toBeInTheDocument());
    expect(screen.getByText(/Berlin, Germany/)).toBeInTheDocument();
    expect(screen.getByText("Ceu limpo")).toBeInTheDocument();
    expect(screen.getByText("Proximos 7 dias")).toBeInTheDocument();
  });

  it("should show an error message when the city is not found", async () => {
    // Arrange
    vi.spyOn(globalThis, "fetch").mockResolvedValue(jsonResponse({ message: "not found" }, 404));
    render(<WeatherPanel />);

    // Act
    await userEvent.type(screen.getByLabelText("Cidade"), "Nowhereland");
    await userEvent.click(screen.getByRole("button", { name: "Buscar" }));

    // Assert
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(/Cidade nao encontrada/),
    );
  });
});
