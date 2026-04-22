import { resolveLocale } from '../i18n/locale.js'
import { translations } from '../i18n/translations.js'

const LINKEDIN = 'https://www.linkedin.com/in/angesg'
const GITHUB = 'https://github.com/Boomerang23'

export function Footer({ language = 'en' }) {
  const lang = resolveLocale(language)
  const t = translations[lang].footer
  const year = new Date().getFullYear()
  const copyright = t.copyright.replace('{year}', String(year))

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-page sm:flex-row sm:items-center">
        <p className="text-sm leading-relaxed text-zinc-600">{copyright}</p>
        <div className="flex flex-wrap gap-8 text-sm">
          <a
            href="#top"
            className="text-zinc-500 transition-[color,opacity] duration-200 ease-out hover:text-zinc-200"
          >
            {t.backToTop}
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 transition-[color,opacity] duration-200 ease-out hover:text-zinc-200"
          >
            LinkedIn
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 transition-[color,opacity] duration-200 ease-out hover:text-zinc-200"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
