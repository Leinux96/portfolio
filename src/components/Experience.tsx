import { getContent } from '#/lib/i18n'
import type { Locale } from '#/content/schema'

export default function Experience({ locale }: { locale: Locale }) {
  const t = getContent(locale)

  return (
    <section className="flex flex-col gap-6">
      {t.experience.map((job) => (
        <div key={job.company} className="border-t border-[var(--line)] pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="m-0 text-lg font-bold tracking-tight text-[var(--ink)] sm:text-xl">
              {`${job.company} — ${job.role}`}
            </h2>
            <p className="mono m-0 text-sm text-[var(--accent)]">
              {job.period}
            </p>
          </div>
          <p className="m-0 mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
            {job.note}
          </p>
        </div>
      ))}
    </section>
  )
}
