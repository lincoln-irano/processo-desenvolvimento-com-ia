import { describe, expect, it } from "vitest";
import { Moon, Sun } from "lucide-react";
import { getWeatherCondition } from "./weather-conditions";

describe("getWeatherCondition", () => {
  it("should return a clear day condition for code 0 during the day", () => {
    const condition = getWeatherCondition(0, true);

    expect(condition.label).toBe("Ceu limpo");
    expect(condition.Icon).toBe(Sun);
  });

  it("should return a clear night condition for code 0 at night", () => {
    const condition = getWeatherCondition(0, false);

    expect(condition.label).toBe("Noite limpa");
    expect(condition.Icon).toBe(Moon);
  });

  it("should map rain codes to a rain condition with a stormy gradient", () => {
    const condition = getWeatherCondition(63, true);

    expect(condition.label).toBe("Chuva");
    expect(condition.gradient).toContain("sky-800");
  });

  it("should map thunderstorm codes to a thunderstorm condition", () => {
    const condition = getWeatherCondition(95, true);

    expect(condition.label).toBe("Tempestade");
  });
});
