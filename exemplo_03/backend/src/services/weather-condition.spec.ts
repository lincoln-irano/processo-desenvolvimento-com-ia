import { describe, expect, it } from 'vitest';
import { mapWeatherCode } from './weather-condition';

describe('mapWeatherCode', () => {
  it('should map clear sky code to a clear condition', () => {
    const condition = mapWeatherCode(0);

    expect(condition).toEqual({ text: 'Clear sky', icon: 'clear' });
  });

  it('should map rain codes to the rain icon', () => {
    const condition = mapWeatherCode(65);

    expect(condition.icon).toBe('rain');
  });

  it('should map thunderstorm codes to the thunderstorm icon', () => {
    const condition = mapWeatherCode(95);

    expect(condition.icon).toBe('thunderstorm');
  });

  it('should return an unknown condition for unmapped codes', () => {
    const condition = mapWeatherCode(123);

    expect(condition).toEqual({ text: 'Unknown', icon: 'unknown' });
  });
});
