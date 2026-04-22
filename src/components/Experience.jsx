import { resolveLocale } from '../i18n/locale.js'
import { translations } from '../i18n/translations.js'

export function Experience({ language = 'en' }) {
  const lang = resolveLocale(language)
  const t = translations[lang].experience

  return (
    <section id="experience" className="section-y relative">
      <div className="mx-auto max-w-6xl px-page">
        <div className="max-w-2xl">
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.25em] text-accent">
            {t.eyebrow}
          </p>
          <h2 className="mt-4 text-balance font-[family-name:var(--font-syne)] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-pretty text-lg leading-[1.7] text-zinc-400">{t.intro}</p>
        </div>

        <ol className="relative mt-16 border-l border-white/[0.08] pl-8 sm:pl-12">
          {t.milestones.map((m) => (
            <li key={m.title} className="relative pb-16 last:pb-0">
              <span
                className="absolute -left-[calc(0.5rem+1px)] top-1.5 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full border border-[#0c0c0e] bg-accent shadow-[0_0_0_4px_#0c0c0e] sm:-left-[calc(0.75rem+1px)]"
                aria-hidden
              />
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-zinc-600">
                {m.period}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-syne)] text-xl font-semibold text-white">
                {m.title}
              </h3>
              <p className="mt-3 max-w-2xl text-pretty text-sm leading-[1.7] text-zinc-400 sm:text-base">
                {m.body}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-4 max-w-2xl text-sm text-zinc-600">{t.footer}</p>
      </div>
    </section>
  )
}
