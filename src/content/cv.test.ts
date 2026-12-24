import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { site } from './site'

/* Every Content-Disposition that public/_headers sends for a path: rules start
   at column 0, `*` matches anything, and all the matching rules apply. */
function dispositionsFor(path: string) {
  const found: string[] = []
  let applies = false
  for (const line of readFileSync('public/_headers', 'utf8').split('\n')) {
    if (/^\S/.test(line)) {
      const pattern = line
        .trim()
        .split('*')
        .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
        .join('.*')
      applies = new RegExp(`^${pattern}$`).test(path)
    } else if (applies && /^\s+Content-Disposition:/i.test(line)) {
      found.push(line.slice(line.indexOf(':') + 1).trim())
    }
  }
  return found
}

describe('CV download name', () => {
  it('saves each CV under its own file name', () => {
    for (const path of [site.cvPath.en, site.cvPath.it]) {
      const name = path.split('/').pop()
      expect(dispositionsFor(path)).toEqual([`attachment; filename="${name}"`])
    }
  })
})

describe('English CV', () => {
  const read = (file: string) => readFileSync(file, 'utf8')
  const numbers = (text: string) =>
    (text.match(/\d+(?:[.,]\d+)*/g) ?? []).map((n) => n.replace(/[.,]/g, ''))
  /* Heading levels and bullets, in order */
  const outline = (text: string) =>
    text.match(/^(?:#+|\s*-)(?= )/gm)?.map((marker) => marker.trimStart())
  /* The bold period under each role, such as **2018 — May 2025** */
  const periods = (text: string) =>
    [...text.matchAll(/^\*\*(.+ — .+)\*\* · /gm)].map((m) => m[1])

  it('has the same roles, dates and numbers as the Italian one', () => {
    const italian = read('cv/cv.md')
    const english = read('cv/cv.en.md')

    expect(outline(english)).toEqual(outline(italian))
    expect(numbers(english)).toEqual(numbers(italian))
    expect(periods(italian)).toEqual([
      'Maggio 2025 — oggi',
      '2018 — Maggio 2025',
    ])
    expect(periods(english)).toEqual(['May 2025 — present', '2018 — May 2025'])
  })
})
