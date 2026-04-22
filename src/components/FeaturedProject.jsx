import { resolveLocale } from '../i18n/locale.js'
import { translations } from '../i18n/translations.js'

const stack = ['JavaScript', 'PostgreSQL', 'Python', 'HTML5', 'CSS3', 'Git']

const ARGOS_URL = 'https://argos-frontend-d2q1.onrender.com'

export function FeaturedProject({ language = 'en' }) {
  const lang = resolveLocale(language)
  const t = translations[lang].featured

  return (
    <section
      id="project"
      className="section-y relative isolate overflow-hidden border-t border-emerald-500/10 bg-gradient-to-b from-[#050a08] via-[#060807] to-[#0a0a0c]"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(74,222,128,0.12),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[min(90%,720px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-page">
        <div className="argos-frame">
          <div className="argos-frame-inner px-6 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.25em] text-emerald-400/90">
                  {t.eyebrow}
                </p>
                <h2 className="mt-3 text-balance font-[family-name:var(--font-syne)] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-[2.75rem]">
                  {t.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-zinc-500">{t.tagline}</p>
                <p className="mt-5 max-w-xl text-pretty leading-[1.7] text-zinc-400">{t.description}</p>
              </div>
              <div className="mt-2 flex flex-col items-start gap-3 sm:mt-0 sm:items-end">
                <a
                  href={ARGOS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-argos-primary group"
                >
                  {t.openLive}
                  <span
                    aria-hidden
                    className="transition duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-px"
                  >
                    ↗
                  </span>
                </a>
                <a
                  href="#contact"
                  className="link-muted group inline-flex w-fit items-center gap-2 text-sm font-medium text-zinc-400 hover:text-emerald-400/90"
                >
                  {t.talkSimilar}
                  <span
                    aria-hidden
                    className="transition duration-200 ease-out group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>
              </div>
            </div>

            <div className="mt-12 grid gap-12 border-t border-white/[0.06] pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
              <div className="space-y-7">
                <ul className="flex flex-wrap gap-2">
                  {stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1 text-[0.8125rem] text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-4 text-sm leading-[1.7] text-zinc-400">
                  {t.bullets.map((text) => (
                    <li key={text} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/90 shadow-[0_0_8px_rgba(74,222,128,0.45)]"
                        aria-hidden
                      />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative">
                <div
                  className="absolute -inset-[2px] rounded-2xl bg-gradient-to-br from-white/[0.14] via-emerald-500/10 to-transparent opacity-90 blur-md"
                  aria-hidden
                />
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0c0e0d] shadow-[0_28px_80px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.05)]">
                  <div className="flex items-center gap-2 border-b border-white/[0.07] bg-[#101412] px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    <span className="ml-3 font-mono text-[0.65rem] text-zinc-500">
                      {t.mockChrome}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-mono text-[0.65rem] uppercase tracking-wider text-zinc-500">
                          {t.mockQueue}
                        </p>
                        <p className="mt-1 font-[family-name:var(--font-syne)] text-xl font-semibold text-white">
                          {t.mockInReview}
                        </p>
                      </div>
                      <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-[0.75rem] font-medium text-emerald-300 shadow-[0_0_20px_-6px_rgba(74,222,128,0.45)]">
                        {t.mockKycLive}
                      </div>
                    </div>
                    <div className="space-y-2">
                      {[72, 45, 88, 61].map((w, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 rounded-lg border border-white/[0.04] bg-white/[0.03] px-3 py-2.5"
                        >
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-800/90">
                            <div
                              className="animate-shimmer h-full rounded-full bg-gradient-to-r from-emerald-500/60 to-emerald-400"
                              style={{
                                width: `${w}%`,
                                animationDelay: `${i * 0.4}s`,
                              }}
                            />
                          </div>
                          <span className="font-mono text-[0.65rem] text-zinc-500">
                            {w}%
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-5 border-t border-white/[0.06] pt-4 text-[0.8125rem] text-zinc-500">
                      {t.mockDisclaimerBefore}
                      <a
                        href={ARGOS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-muted text-zinc-400 underline decoration-white/15 underline-offset-2 transition-[color,text-decoration-color] duration-200 ease-out hover:text-emerald-400/90 hover:decoration-emerald-500/40"
                      >
                        {t.mockDisclaimerLink}
                      </a>
                      {t.mockDisclaimerAfter}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
