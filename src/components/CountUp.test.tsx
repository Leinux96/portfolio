// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import CountUp from './CountUp'

let frames: FrameRequestCallback[]
let enterView: () => void

function stubReducedMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', () => ({ matches }))
}

function runFrame(now: number) {
  const pending = frames
  frames = []
  act(() => pending.forEach((frame) => frame(now)))
}

beforeEach(() => {
  frames = []
  enterView = () => {
    throw new Error('Nothing is being observed')
  }
  vi.spyOn(performance, 'now').mockReturnValue(0)
  vi.stubGlobal('requestAnimationFrame', (frame: FrameRequestCallback) =>
    frames.push(frame),
  )
  vi.stubGlobal('cancelAnimationFrame', () => {})
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(notify: (entries: { isIntersecting: boolean }[]) => void) {
        enterView = () => act(() => notify([{ isIntersecting: true }]))
      }
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('CountUp', () => {
  it.each(['7+', '650', '12'])(
    'writes the real value %s in the server HTML',
    (value) => {
      expect(renderToString(<CountUp value={value} />)).toContain(`>${value}<`)
    },
  )

  it('shows the real value, then counts up from 0 once in view', () => {
    stubReducedMotion(false)
    const { container } = render(<CountUp value="650" />)
    expect(screen.getByText('650')).toBeTruthy()

    enterView()
    runFrame(0)
    expect(screen.getByText('0')).toBeTruthy()

    runFrame(550)
    const halfway = Number(container.textContent)
    expect(halfway).toBeGreaterThan(0)
    expect(halfway).toBeLessThan(650)

    runFrame(1100)
    expect(screen.getByText('650')).toBeTruthy()
    expect(frames).toHaveLength(0)
  })

  it('stays on the final value with reduced motion', () => {
    stubReducedMotion(true)
    render(<CountUp value="650" />)

    expect(screen.getByText('650')).toBeTruthy()
    expect(frames).toHaveLength(0)
  })
})
