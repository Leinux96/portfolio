// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import {
  RouterContextProvider,
  createRootRoute,
  createRouter,
} from '@tanstack/react-router'
import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Page from '#/components/Page'
import type { Locale } from '#/content/schema'

type Medium = 'screen' | 'print'

/* jsdom has no print mode and does not know the directives of Tailwind:
   keep the plain rules a medium applies, out of @media */
function rulesFor(medium: Medium) {
  const style = document.createElement('style')
  style.textContent = readFileSync('src/styles.css', 'utf8').replace(
    /^@(import|plugin|custom-variant) .*$/gm,
    '',
  )
  document.head.append(style)
  const applies: Record<string, boolean> = {
    print: medium === 'print',
    'not print': medium !== 'print',
  }
  const css = [...style.sheet!.cssRules].flatMap((rule) => {
    if (rule instanceof CSSStyleRule) return [rule.cssText]
    if (!('media' in rule)) return []
    const { media, cssRules } = rule as CSSMediaRule
    return applies[media.mediaText]
      ? [...cssRules].map((inner) => inner.cssText)
      : []
  })
  style.remove()
  return css.join('\n')
}

/* The page in the dark theme, not scrolled: nothing has come into view */
function openPage(locale: Locale, medium: Medium) {
  const style = document.createElement('style')
  style.textContent = rulesFor(medium)
  document.head.append(style)
  document.documentElement.className = 'dark'
  document.documentElement.style.colorScheme = 'dark'
  const router = createRouter({ routeTree: createRootRoute() })
  return render(
    <RouterContextProvider router={router}>
      <Page locale={locale} />
    </RouterContextProvider>,
  ).container
}

function blocks(page: HTMLElement, section: string) {
  return [...page.querySelectorAll(`#${section} .reveal`)].map((el) => {
    const { opacity, transform } = getComputedStyle(el)
    return { opacity, transform }
  })
}

function color(selector: string, name: string) {
  const el = document.querySelector(selector)!
  return getComputedStyle(el).getPropertyValue(name).trim()
}

const display = (el: Element | null) => getComputedStyle(el!).display

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
})

afterEach(() => {
  cleanup()
  document.head.replaceChildren()
  document.documentElement.removeAttribute('class')
  document.documentElement.removeAttribute('style')
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('printed page', () => {
  it.each(['en', 'it'] as const)(
    'prints every section of the %s page before any scroll',
    (locale) => {
      const page = openPage(locale, 'print')
      const shown = { opacity: '1', transform: 'none' }
      // The heading of each section, then its items; contacts are one block
      expect(blocks(page, 'work')).toEqual(Array(1 + 5).fill(shown))
      expect(blocks(page, 'projects')).toEqual(Array(1 + 3).fill(shown))
      for (const section of ['skills', 'services', 'contact']) {
        const found = blocks(page, section)
        expect(found.length).toBeGreaterThan(0)
        expect(found).toEqual(found.map(() => shown))
      }
    },
  )

  it('prints the light colors on white from the dark theme', () => {
    openPage('en', 'print')
    expect(color('html', '--bg')).toBe('#ffffff')
    expect(color('html', '--ink')).toBe('#131c21')
    expect(color('html', 'color-scheme')).toBe('light')
    expect(color('.proj-ouroboros', '--pj-accent')).toBe('#0d9488')
    expect(color('.proj-addiction', '--pj-accent')).toBe('#0369a1')
    expect(color('.proj-babayaga', '--pj-accent')).toBe('#7c3aed')
    const button = getComputedStyle(document.querySelector('.btn-primary')!)
    expect(button.color).toBe('var(--accent)')
    expect(color('html', '--accent')).toBe('#0f766e')
  })

  it('leaves the top bar and the background grid out of the print', () => {
    const page = openPage('en', 'print')
    expect(display(page.querySelector('header'))).toBe('none')
    expect(display(page.querySelector('canvas'))).toBe('none')
  })
})

describe('page on screen', () => {
  it('keeps the dark theme, the top bar, the grid and the reveal', () => {
    const page = openPage('en', 'screen')
    expect(color('html', '--bg')).toBe('#0a0e13')
    expect(color('html', '--ink')).toBe('#e6edf1')
    expect(color('html', 'color-scheme')).toBe('dark')
    expect(color('.proj-ouroboros', '--pj-accent')).toBe('#5eead4')
    expect(display(page.querySelector('header'))).not.toBe('none')
    expect(display(page.querySelector('canvas'))).not.toBe('none')
    expect(blocks(page, 'work')[0].opacity).toBe('0')
  })
})
