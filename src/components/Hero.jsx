import { resolveLocale } from '../i18n/locale.js'
import { translations } from '../i18n/translations.js'

export function Hero({ language = 'en' }) {
  const lang = resolveLocale(language)
  const t = translations[lang].hero

  return (
    <section
      id="top"
      className="hero-section relative min-h-svh overflow-hidden bg-[#050506] pb-28 pt-[calc(8rem+env(safe-area-inset-top,0px))] sm:min-h-[min(100svh,56rem)] sm:pb-36 sm:pt-[calc(11rem+env(safe-area-inset-top,0px))]"
    >
      <div
        className="pointer-events-none absolute -left-1/4 top-0 h-[min(78vh,700px)] w-[78%] rounded-full opacity-[0.55] blur-[140px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(74, 222, 128, 0.24) 0%, transparent 62%)',
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-1/3 top-1/4 h-[min(48vh,440px)] w-[52%] rounded-full opacity-40 blur-[115px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(100, 116, 180, 0.15) 0%, transparent 68%)',
        }}
        aria-hidden
      />
      <div className="hero-spotlight pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-[0.92]" aria-hidden />
      <div className="hero-vignette pointer-events-none absolute inset-0 opacity-80" aria-hidden />
      <div className="grain pointer-events-none absolute inset-0 opacity-45" aria-hidden />

      <div className="relative z-10 mx-auto max-w-6xl px-page">
        <p className="animate-fade-up font-[family-name:var(--font-dm)] text-[0.8125rem] font-medium uppercase tracking-[0.32em] text-zinc-500">
          {t.eyebrow}
        </p>
        <div className="relative mt-14 sm:mt-16">
          <div
            className="pointer-events-none absolute -left-6 top-1/2 h-[min(28rem,85vw)] w-[min(32rem,100%)] -translate-y-[42%] rounded-full bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.085)_0%,transparent_68%)] blur-3xl sm:-left-10"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute left-1/2 top-[20%] h-[min(22rem,70vw)] w-[min(26rem,92%)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_45%,rgba(74,222,128,0.11)_0%,transparent_62%)] blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -left-4 top-0 h-52 w-[min(100%,540px)] rounded-full bg-gradient-to-br from-emerald-500/12 via-transparent to-transparent blur-3xl sm:-left-8 sm:h-60"
            aria-hidden
          />
          <h1 className="animate-fade-up delay-100 relative text-balance font-[family-name:var(--font-syne)] text-[clamp(3.5rem,9.25vw,6rem)] font-extrabold leading-[0.88] tracking-[-0.058em] text-white drop-shadow-[0_6px_64px_rgba(0,0,0,0.58)]">
            Ange
            <br />
            <span className="bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              Gbocho
            </span>
          </h1>
          <p className="animate-fade-up delay-200 relative mt-10 max-w-[22rem] text-balance font-[family-name:var(--font-syne)] text-[1.35rem] font-medium leading-snug tracking-[-0.018em] text-zinc-500 sm:mt-12 sm:max-w-xl sm:text-[1.625rem] sm:leading-[1.2]">
            {t.title}
          </p>
        </div>
        <p className="animate-fade-up delay-300 relative mt-10 max-w-2xl text-pretty text-lg leading-[1.7] text-zinc-500 sm:mt-12 sm:text-xl sm:leading-[1.65]">
          {t.paragraph}
        </p>
        <div className="animate-fade-up delay-400 mt-14 flex flex-wrap items-center gap-4 sm:mt-16">
          <a href="#project" className="btn-primary">
            {t.primaryButton}
          </a>
          <a href="#contact" className="btn-secondary">
            {t.secondaryButton}
          </a>
        </div>
        <dl className="animate-fade-up delay-500 mt-28 grid gap-10 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-6 py-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md sm:mt-32 sm:grid-cols-3 sm:gap-12 sm:px-10 sm:py-12">
          <div>
            <dt className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-zinc-500">
              {t.stats.focus.label}
            </dt>
            <dd className="mt-3 text-sm leading-[1.65] text-zinc-400">
              {t.stats.focus.body}
            </dd>
          </div>
          <div>
            <dt className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-zinc-500">
              {t.stats.work.label}
            </dt>
            <dd className="mt-3 text-sm leading-[1.65] text-zinc-400">
              {t.stats.work.body}
            </dd>
          </div>
          <div>
            <dt className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-zinc-500">
              {t.stats.now.label}
            </dt>
            <dd className="mt-3 text-sm leading-[1.65] text-zinc-400">
              {t.stats.now.body}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
