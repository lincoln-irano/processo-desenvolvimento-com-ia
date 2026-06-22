import { describe, expect, it } from 'vitest'
import { getBackgroundGradient } from './weather-visuals'

describe('getBackgroundGradient', () => {
  it('should return the day gradient for a clear sky during the day', () => {
    const gradient = getBackgroundGradient('clear', true)

    expect(gradient).toContain('sky')
  })

  it('should return a distinct gradient at night', () => {
    const day = getBackgroundGradient('clear', true)
    const night = getBackgroundGradient('clear', false)

    expect(night).not.toBe(day)
  })

  it('should fall back to the unknown gradient for an unmapped icon', () => {
    const gradient = getBackgroundGradient('not-a-real-icon', true)

    expect(gradient).toBe(getBackgroundGradient('unknown', true))
  })
})
