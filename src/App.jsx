import { useEffect, useState } from 'react'
import { About } from './components/About.jsx'
import { Contact } from './components/Contact.jsx'
import { Experience } from './components/Experience.jsx'
import { FeaturedProject } from './components/FeaturedProject.jsx'
import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { Skills } from './components/Skills.jsx'
import { resolveLocale } from './i18n/locale.js'
import { translations } from './i18n/translations.js'

const LANG_STORAGE_KEY = 'ange-portfolio-lang'

function readStoredLanguage() {
  if (typeof window === 'undefined') return 'en'
  try {
    const v = localStorage.getItem(LANG_STORAGE_KEY)
    if (v === 'en' || v === 'fr') return v
  } catch {
    /* ignore */
  }
  return 'en'
}

export default function App() {
  const [language, setLanguage] = useState(readStoredLanguage)

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language)
    } catch {
      /* ignore */
    }
  }, [language])

  useEffect(() => {
    document.documentElement.lang = language === 'fr' ? 'fr' : 'en'
  }, [language])

  const tHeader = translations[resolveLocale(language)].header

  return (
    <div className="min-h-svh bg-surface pb-[env(safe-area-inset-bottom,0px)] text-ink">
      <a href="#main-content" className="skip-to-content">
        {tHeader.skipToContent}
      </a>
      <Header language={language} onLanguageChange={setLanguage} />
      <main id="main-content" tabIndex={-1}>
        <Hero language={language} />
        <About language={language} />
        <FeaturedProject language={language} />
        <Skills language={language} />
        <Experience language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
    </div>
  )
}
