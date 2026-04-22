import { resolveLocale } from '../i18n/locale.js'
import { translations } from '../i18n/translations.js'

export function About({ language = 'en' }) {
  const lang = resolveLocale(language)
  const t = translations[lang].about

  return (
    <section
      id="about"
      className="section-y relative border-t border-white/[0.06] bg-[#080809]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(74,222,128,0.03)_0%,transparent_35%)]" />
      <div className="relative mx-auto max-w-6xl px-page">
        <div className="grid gap-12 sm:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20 lg:items-start">
          <div>
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.25em] text-accent">
              {t.eyebrow}
            </p>
            <h2 className="mt-4 text-balance font-[family-name:var(--font-syne)] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
          </div>
          <div className="space-y-6 text-pretty text-base leading-[1.75] text-zinc-400 sm:text-lg">
            <p>
              {t.p1.before}
              <strong className="font-medium text-zinc-200">{t.p1.strong}</strong>
              {t.p1.after}
            </p>
            <p>
              {t.p2.beforeStrong}
              <strong className="font-medium text-zinc-200">{t.p2.strong}</strong>
              {t.p2.afterStrong}
            </p>
            <p className="text-sm text-zinc-500 sm:text-[0.9375rem]">{t.p3}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
