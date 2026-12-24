// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import K9sDemo from './K9sDemo'

const demo = () => screen.getByRole('application')
const button = (name: RegExp) => screen.getByRole('button', { name })

/* jsdom has no default actions for keys: like a browser, Enter clicks the
   focused button only if nobody prevented the keydown. */
function pressEnterOn(el: HTMLElement) {
  if (fireEvent.keyDown(el, { key: 'Enter' })) fireEvent.click(el)
}

/* false when the demo blocks the key, so focus would not move */
const tabIsFree = (shiftKey = false) =>
  fireEvent.keyDown(demo(), { key: 'Tab', shiftKey })

function openEdit() {
  fireEvent.click(button(/cmd/))
  for (const key of ['d', 'p', 'Enter']) fireEvent.keyDown(demo(), { key })
  fireEvent.keyDown(demo(), { key: 'e' })
  expect(demo().textContent).toContain('edit(deploy/copilot)')
}

describe('K9sDemo keyboard', () => {
  beforeEach(() => {
    render(<K9sDemo locale="en" />)
  })
  afterEach(cleanup)

  it('goes back to the deployments with Enter on back in the edit view', () => {
    openEdit()
    pressEnterOn(button(/back/))
    expect(demo().textContent).toContain('Deployments(prod)')
  })

  it('opens the command prompt with Enter on cmd', () => {
    pressEnterOn(button(/cmd/))
    expect(demo().textContent).toContain('> :')
    expect(demo().textContent).toContain('Pods(prod)')
  })

  it('opens the logs of the focused pod with Enter', () => {
    pressEnterOn(button(/^payments/))
    expect(demo().textContent).toContain('logs(payments')
  })

  it('leaves Tab and Shift+Tab to the browser in command mode', () => {
    fireEvent.keyDown(demo(), { key: ':' })
    expect(demo().textContent).toContain('> :')
    expect(tabIsFree()).toBe(true)
    expect(tabIsFree(true)).toBe(true)
  })

  it('leaves Tab and Shift+Tab to the browser in the delete confirmation', () => {
    fireEvent.keyDown(demo(), { key: 'd', ctrlKey: true })
    expect(demo().textContent).toContain('(y/n)')
    expect(tabIsFree()).toBe(true)
    expect(tabIsFree(true)).toBe(true)
  })

  it('keeps the Enter shortcuts when the frame has focus', () => {
    openEdit()
    expect(fireEvent.keyDown(demo(), { key: 'Enter' })).toBe(false)
    expect(demo().textContent).toContain('logs(copilot-6d9f4b)')
    fireEvent.keyDown(demo(), { key: 'Escape' })
    expect(fireEvent.keyDown(demo(), { key: 'Enter' })).toBe(false)
    expect(demo().textContent).toContain('logs(copilot-6d9f4b)')
  })
})
