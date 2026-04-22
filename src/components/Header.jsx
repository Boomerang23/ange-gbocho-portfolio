import { useEffect, useState } from 'react'
import { resolveLocale } from '../i18n/locale.js'
import { translations } from '../i18n/translations.js'

export function Header({ language = 'en', onLanguageChange = () => {} }) {
  const lang = resolveLocale(language)
  const th = translations[lang].header

  const links = [
    { href: '#about', label: th.navAbout },
    { href: '#project', label: th.navWork },
    { href: '#skills', label: th.navSkills },
    { href: '#experience', label: th.navPath },
    { href: '#contact', label: th.navContact },
  ]

  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const langBtnBase =
    'min-h-11 min-w-[2.75rem] touch-manipulation rounded-full px-3 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] transition-[color,background-color,box-shadow,transform,ring-color] duration-200 ease-out sm:min-h-0 sm:min-w-0 sm:px-2.5 sm:py-1.5'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-[background,backdrop-filter,border-color,box-shadow] duration-300 ease-out ${
        scrolled || open
          ? 'border-b border-white/[0.08] bg-[#0a0a0c]/80 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-saturate-150'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-page sm:h-[4.25rem]">
        <a
          href="#top"
          className="touch-manipulation font-[family-name:var(--font-syne)] text-[0.95rem] font-semibold tracking-tight text-ink transition-[color,opacity] duration-200 ease-out hover:text-white"
          onClick={() => setOpen(false)}
        >
          AG<span className="text-accent">.</span>
        </a>
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="touch-manipulation text-[0.8125rem] font-medium tracking-wide text-zinc-400 transition-[color,opacity] duration-200 ease-out hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex items-center rounded-full border border-white/[0.1] bg-[#0a0a0c]/80 p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
            role="group"
            aria-label={th.langGroup}
          >
            <button
              type="button"
              className={`${langBtnBase} ${
                language === 'en'
                  ? 'bg-white/[0.18] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ring-1 ring-white/20'
                  : 'text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200'
              }`}
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              className={`${langBtnBase} ${
                language === 'fr'
                  ? 'bg-white/[0.18] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ring-1 ring-white/20'
                  : 'text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200'
              }`}
              onClick={() => onLanguageChange('fr')}
              aria-pressed={language === 'fr'}
            >
              FR
            </button>
          </div>
          <a
            href="#contact"
            className="hidden min-h-11 touch-manipulation items-center rounded-full border border-white/[0.1] bg-white/[0.05] px-4 py-2 text-[0.8125rem] font-medium text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out hover:scale-[1.02] hover:border-accent/35 hover:bg-accent-soft hover:text-white sm:inline-flex"
            onClick={() => setOpen(false)}
          >
            {th.ctaContact}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-lg border border-white/[0.1] text-zinc-300 transition-[background-color,color,transform] duration-200 ease-out hover:bg-white/[0.06] active:scale-[0.98] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? th.menuClose : th.menuOpen}</span>
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-full rounded-full bg-current transition duration-200 ease-out ${
                  open ? 'translate-y-1.5 rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-full rounded-full bg-current transition duration-200 ease-out ${
                  open ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-3 block h-0.5 w-full rounded-full bg-current transition duration-200 ease-out ${
                  open ? '-translate-y-1.5 -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`fixed inset-x-0 bottom-0 z-40 bg-[#0c0c0e]/95 backdrop-blur-xl transition-[opacity,visibility] duration-200 ease-out md:hidden top-[calc(4rem+env(safe-area-inset-top,0px))] ${
          open
            ? 'pointer-events-auto visible opacity-100'
            : 'pointer-events-none invisible opacity-0'
        }`}
        aria-hidden={!open}
      >
        <nav
          className="mx-auto flex max-w-6xl flex-col gap-1 px-page py-8"
          aria-label="Mobile"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="touch-manipulation rounded-xl px-4 py-3 text-lg font-medium text-zinc-200 transition-[background-color,color] duration-200 ease-out hover:bg-white/[0.05] hover:text-white"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary mt-4 px-6"
            onClick={() => setOpen(false)}
          >
            {th.ctaContact}
          </a>
        </nav>
      </div>
    </header>
  )
}
