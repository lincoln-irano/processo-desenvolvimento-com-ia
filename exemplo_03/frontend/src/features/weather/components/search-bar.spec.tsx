import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import SearchBar from './search-bar'

describe('SearchBar', () => {
  it('should call onSearch with the typed city when submitted', () => {
    const onSearch = vi.fn()
    render(<SearchBar onSearch={onSearch} isLoading={false} />)

    fireEvent.change(screen.getByLabelText('City name'), { target: { value: 'Tokyo' } })
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))

    expect(onSearch).toHaveBeenCalledWith('Tokyo')
  })

  it('should disable the button while loading', () => {
    render(<SearchBar onSearch={vi.fn()} isLoading />)

    expect(screen.getByRole('button')).toBeDisabled()
  })
})
