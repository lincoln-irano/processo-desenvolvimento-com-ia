import { describe, expect, it } from 'vitest';
import { Moon, Sun } from 'lucide-react';
import { resolveBackgroundGradient, resolveWeatherIcon } from './weather-visuals';

describe('resolveWeatherIcon', () => {
  it('should return the sun icon for clear weather during the day', () => {
    expect(resolveWeatherIcon('clear', true)).toBe(Sun);
  });

  it('should return the moon icon for clear weather at night', () => {
    expect(resolveWeatherIcon('clear', false)).toBe(Moon);
  });
});

describe('resolveBackgroundGradient', () => {
  it('should return a day gradient when it is day', () => {
    expect(resolveBackgroundGradient('clear', true)).toContain('sky');
  });

  it('should return a different gradient at night', () => {
    const day = resolveBackgroundGradient('clear', true);
    const night = resolveBackgroundGradient('clear', false);
    expect(night).not.toBe(day);
  });
});
