import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import WeatherMetrics from './weather-metrics';
import type { CurrentWeather } from '../types';

const current: CurrentWeather = {
  temperature: 24,
  apparentTemperature: 26,
  humidity: 70,
  windSpeed: 12,
  uvIndex: 6,
  precipitationProbability: 40,
  isDay: true,
  condition: { code: 3, label: 'Nublado', icon: 'overcast', group: 'clouds' },
};

describe('WeatherMetrics', () => {
  it('should render wind, uv, humidity, feels like and precipitation values', () => {
    render(<WeatherMetrics current={current} />);

    expect(screen.getByText('26°')).toBeInTheDocument();
    expect(screen.getByText('70%')).toBeInTheDocument();
    expect(screen.getByText('12 km/h')).toBeInTheDocument();
    expect(screen.getByText('6')).toBeInTheDocument();
    expect(screen.getByText('40%')).toBeInTheDocument();
  });
});
