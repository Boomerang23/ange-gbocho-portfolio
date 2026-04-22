/** Normalize app language to a supported locale key. */
export function resolveLocale(language) {
  return language === 'fr' ? 'fr' : 'en'
}
