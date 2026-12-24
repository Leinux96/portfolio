// @vitest-environment jsdom
import { existsSync } from 'node:fs'
import {
  RouterContextProvider,
  createRootRoute,
  createRouter,
} from '@tanstack/react-router'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Contact from './Contact'
import Header from './Header'
import type { Locale } from '#/content/schema'

function cvLinks(locale: Locale) {
  const router = createRouter({ routeTree: createRootRoute() })
  render(
    <RouterContextProvider router={router}>
      <Header locale={locale} />
      <Contact locale={locale} />
    </RouterContextProvider>,
  )
  return screen.getAllByRole('link', { name: /\bCV\b/ })
}

function expectBothToDownload(links: HTMLElement[], path: string) {
  expect(links.map((a) => a.getAttribute('href'))).toEqual([path, path])
  expect(links.every((a) => a.hasAttribute('download'))).toBe(true)
  expect(existsSync(`public${path}`)).toBe(true)
}

describe('CV links', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
  })
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it('downloads the English CV from the English page', () => {
    expectBothToDownload(cvLinks('en'), '/cv/Leonardo_Chiaramonti_CV_EN.pdf')
  })

  it('downloads the Italian CV from the Italian page', () => {
    expectBothToDownload(cvLinks('it'), '/cv/Leonardo_Chiaramonti_CV.pdf')
  })
})
