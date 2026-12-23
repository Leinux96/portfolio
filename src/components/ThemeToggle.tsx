import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { getContent } from '#/lib/i18n'
import type { Locale } from '#/content/schema'

type Theme = 'dark' | 'light'

function applyTheme(theme: Theme) {
  document.documentElement.classList.remove('light', 'dark')
  document.documentElement.classList.add(theme)
  document.documentElement.style.colorScheme = theme
}

export default function ThemeToggle({ locale }: { locale: Locale }) {
  const t = getContent(locale)
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const stored = window.localStorage.getItem('theme')
    const initial: Theme = stored === 'light' ? 'light' : 'dark'
    setTheme(initial)
    applyTheme(initial)
  }, [])

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    applyTheme(next)
    window.localStorage.setItem('theme', next)
  }

  const label = theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--line)] text-[var(--ink-soft)] transition hover:border-[var(--accent-line)] hover:text-[var(--ink)]"
    >
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
