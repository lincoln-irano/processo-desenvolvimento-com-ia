import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ForecastChart from './forecast-chart';
import type { DailyForecast } from '../types';

const clouds = { code: 3, label: 'Nublado', icon: 'overcast', group: 'clouds' } as const;

const daily: DailyForecast[] = [
  { date: '2026-06-03', temperatureMin: 15, temperatureMax: 25, condition: clouds },
  { date: '2026-06-04', temperatureMin: 14, temperatureMax: 22, condition: clouds },
];

describe('ForecastChart', () => {
  it('should render a row per day with min and max temperatures', () => {
    render(<ForecastChart daily={daily} />);

    expect(screen.getByText('Previsão para 7 dias')).toBeInTheDocument();
    expect(screen.getByText('Hoje')).toBeInTheDocument();
    expect(screen.getByText('25°')).toBeInTheDocument();
    expect(screen.getByText('14°')).toBeInTheDocument();
  });
});
