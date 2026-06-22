import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import useWeather from './use-weather'
import { fetchWeatherByCity, WeatherApiError } from '../api/weather-api'
import type { WeatherReport } from '../types'

vi.mock('../api/weather-api', async () => {
  const actual = await vi.importActual<typeof import('../api/weather-api')>('../api/weather-api')
  return {
    ...actual,
    fetchWeatherByCity: vi.fn(),
  }
})

const mockedFetch = vi.mocked(fetchWeatherByCity)

const buildReport = (): WeatherReport => ({
  city: { name: 'Lisbon', country: 'Portugal', latitude: 38.72, longitude: -9.14 },
  current: {
    temperature: 21,
    apparentTemperature: 20,
    humidity: 60,
    windSpeed: 10,
    uvIndex: 5,
    precipitationProbability: 20,
    weatherCode: 0,
    condition: { text: 'Clear sky', icon: 'clear' },
    isDay: true,
  },
  daily: [],
})

describe('useWeather', () => {
  beforeEach(() => {
    mockedFetch.mockReset()
  })

  it('should expose the weather report after a successful search', async () => {
    mockedFetch.mockResolvedValue(buildReport())
    const { result } = renderHook(() => useWeather())

    await act(async () => {
      await result.current.search('Lisbon')
    })

    await waitFor(() => expect(result.current.status).toBe('success'))
    expect(result.current.report?.city.name).toBe('Lisbon')
  })

  it('should expose a friendly message when the city is not found', async () => {
    mockedFetch.mockRejectedValue(new WeatherApiError('not found', 404))
    const { result } = renderHook(() => useWeather())

    await act(async () => {
      await result.current.search('Nowhere')
    })

    await waitFor(() => expect(result.current.status).toBe('error'))
    expect(result.current.errorMessage).toContain('City not found')
  })
})
