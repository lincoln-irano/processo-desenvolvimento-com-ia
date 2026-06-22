import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { formatTemperature, formatWindSpeed, isToday } from './format'

describe('format helpers', () => {
  it('should round temperature and append the degree symbol', () => {
    expect(formatTemperature(21.6)).toBe('22°')
  })

  it('should format wind speed in km/h', () => {
    expect(formatWindSpeed(12.4)).toBe('12 km/h')
  })
})

describe('isToday', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-06-03T10:00:00'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should return true for the current date', () => {
    expect(isToday('2026-06-03')).toBe(true)
  })

  it('should return false for another date', () => {
    expect(isToday('2026-06-04')).toBe(false)
  })
})
