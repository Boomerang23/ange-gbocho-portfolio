import { resolveLocale } from '../i18n/locale.js'
import { translations } from '../i18n/translations.js'

export function Skills({ language = 'en' }) {
  const lang = resolveLocale(language)
  const t = translations[lang].skills

  return (
    <section
      id="skills"
      className="section-y border-t border-white/[0.06] bg-[#080809]"
    >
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

        <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
          {t.groups.map((g) => (
            <div key={g.title} className="card-surface p-8">
              <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-white">
                {g.title}
              </h3>
              <ul className="mt-6 space-y-3">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm leading-snug text-zinc-400"
                  >
                    <span
                      className="h-px w-6 bg-gradient-to-r from-accent/60 to-transparent"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
