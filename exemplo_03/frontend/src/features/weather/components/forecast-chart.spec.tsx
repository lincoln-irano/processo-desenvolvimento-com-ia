import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ForecastChart from './forecast-chart'
import type { DailyForecast } from '../types'

const buildDay = (date: string, max: number, min: number): DailyForecast => ({
  date,
  weatherCode: 0,
  condition: { text: 'Clear sky', icon: 'clear' },
  temperatureMax: max,
  temperatureMin: min,
  uvIndexMax: 5,
  precipitationProbabilityMax: 10,
})

describe('ForecastChart', () => {
  it('should render one row per forecast day with min and max temperatures', () => {
    const daily = [buildDay('2026-06-03', 24, 16), buildDay('2026-06-04', 26, 17)]

    render(<ForecastChart daily={daily} isDay />)

    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('24°')).toBeInTheDocument()
    expect(screen.getByText('16°')).toBeInTheDocument()
  })
})
