// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import {
  RouterContextProvider,
  createRootRoute,
  createRouter,
} from '@tanstack/react-router'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Page from './Page'
import { siteContentSchema } from '#/content/schema'
import { getContent } from '#/lib/i18n'
import type { Locale } from '#/content/schema'

/* Each job of a CV: "### <icon> Company — Role", then "**period** · place" */
function cvJobs(file: string) {
  const jobs = readFileSync(file, 'utf8').matchAll(
    /^### \S+ (.+ — .+)\n+\*\*(.+ — .+)\*\* · /gm,
  )
  return [...jobs].map(([, title, period]) => ({ title, period }))
}

/* The jobs written in the server HTML between the hero and the case studies */
function pageJobs(locale: Locale) {
  const router = createRouter({ routeTree: createRootRoute() })
  const html = renderToString(
    <RouterContextProvider router={router}>
      <Page locale={locale} />
    </RouterContextProvider>,
  )
  const main = new DOMParser()
    .parseFromString(html, 'text/html')
    .querySelector('main')
  const sections = [...(main?.children ?? [])]
  const hero = sections.findIndex((s) => s.querySelector('h1'))
  const work = sections.findIndex((s) => s.id === 'work')
  return sections
    .slice(hero + 1, work)
    .flatMap((s) => [...s.querySelectorAll('h2')])
    .map((h) => ({
      title: h.textContent,
      period: h.nextElementSibling?.textContent,
    }))
}

describe('Experience', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
  })
  afterEach(() => vi.unstubAllGlobals())

  it('shows the jobs of the English CV before the case studies', () => {
    const jobs = cvJobs('cv/cv.en.md')
    expect(jobs).toHaveLength(2)
    expect(pageJobs('en')).toEqual(jobs)
  })

  it('shows the jobs of the Italian CV before the case studies', () => {
    const jobs = cvJobs('cv/cv.md')
    expect(jobs).toHaveLength(2)
    expect(pageJobs('it')).toEqual(jobs)
  })

  it('rejects a language without the jobs', () => {
    for (const locale of ['en', 'it'] as const) {
      const content = { ...getContent(locale), experience: undefined }
      expect(siteContentSchema.safeParse(content).success).toBe(false)
    }
  })

  it('accepts a single job but not an empty list', () => {
    const content = getContent('en')
    const accepts = (experience: typeof content.experience) =>
      siteContentSchema.safeParse({ ...content, experience }).success
    expect(accepts(content.experience.slice(0, 1))).toBe(true)
    expect(accepts([])).toBe(false)
  })
})
