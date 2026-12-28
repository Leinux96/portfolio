// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ThemeToggle from './ThemeToggle'

function memoryStorage() {
  const items = new Map<string, string>()
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  }
}

function stubStorage(get: () => unknown) {
  vi.spyOn(window, 'localStorage', 'get').mockImplementation(
    get as () => Storage,
  )
}

const html = document.documentElement

beforeEach(() => {
  html.className = ''
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('ThemeToggle', () => {
  describe('when the browser blocks site data', () => {
    beforeEach(() => {
      stubStorage(() => {
        throw new DOMException('Access is denied', 'SecurityError')
      })
    })

    it('shows the button and starts from the dark theme', () => {
      render(<ThemeToggle locale="en" />)

      expect(
        screen.getByRole('button', { name: 'Switch to light theme' }),
      ).toBeTruthy()
      expect(html.classList.contains('dark')).toBe(true)
    })

    it('still switches to the light theme on click', () => {
      render(<ThemeToggle locale="en" />)
      fireEvent.click(screen.getByRole('button'))

      expect(html.classList.contains('light')).toBe(true)
      expect(
        screen.getByRole('button', { name: 'Switch to dark theme' }),
      ).toBeTruthy()
    })
  })

  it('remembers the chosen theme when storage works', () => {
    const storage = memoryStorage()
    stubStorage(() => storage)

    render(<ThemeToggle locale="en" />)
    fireEvent.click(screen.getByRole('button'))
    expect(storage.getItem('theme')).toBe('light')

    cleanup()
    html.className = ''
    render(<ThemeToggle locale="en" />)

    expect(html.classList.contains('light')).toBe(true)
    expect(
      screen.getByRole('button', { name: 'Switch to dark theme' }),
    ).toBeTruthy()
  })
})
