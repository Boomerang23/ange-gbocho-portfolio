import { useState } from 'react'
import { resolveLocale } from '../i18n/locale.js'
import { translations } from '../i18n/translations.js'

const EMAIL = 'angegbocho@gmail.com'

export function Contact({ language = 'en' }) {
  const lang = resolveLocale(language)
  const t = translations[lang].contact

  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    const from = data.get('email')
    const subject = encodeURIComponent(t.mailSubject)
    const body = encodeURIComponent(
      `From: ${from}\n\n${data.get('message') || ''}`,
    )
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section
      id="contact"
      className="section-y border-t border-white/[0.06] bg-[linear-gradient(180deg,#080809_0%,#0c0c0e_100%)]"
    >
      <div className="mx-auto max-w-6xl px-page">
        <div className="grid gap-12 sm:gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.25em] text-accent">
              {t.eyebrow}
            </p>
            <h2 className="mt-4 text-balance font-[family-name:var(--font-syne)] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-5 max-w-md whitespace-pre-line text-pretty text-lg leading-[1.7] text-zinc-400">
              {t.body}
            </p>
            <p className="mt-8 text-sm text-zinc-600">
              <span className="text-zinc-500">{t.emailLabel}: </span>
              <a
                href={`mailto:${EMAIL}`}
                className="text-zinc-300 underline decoration-white/15 underline-offset-4 transition-[color,text-decoration-color] duration-200 ease-out hover:text-accent hover:decoration-accent/40"
              >
                {EMAIL}
              </a>
            </p>
          </div>

          <form onSubmit={onSubmit} className="card-surface p-6 sm:p-8 md:p-10">
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-[0.8125rem] font-medium text-zinc-400"
                >
                  {t.formEmailLabel}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={t.placeholderEmail}
                  className="mt-2 w-full rounded-xl border border-white/[0.08] bg-[#121215] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-accent/40 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-[0.8125rem] font-medium text-zinc-400"
                >
                  {t.formMessageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder={t.placeholderMessage}
                  className="mt-2 w-full resize-y rounded-xl border border-white/[0.08] bg-[#121215] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-all duration-300 ease-out focus:border-accent/45 focus:outline-none focus:ring-1 focus:ring-accent/20"
                />
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary px-8">
                {t.submitButton}
              </button>
              {sent ? (
                <span className="text-sm text-accent">{t.sentHint}</span>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
