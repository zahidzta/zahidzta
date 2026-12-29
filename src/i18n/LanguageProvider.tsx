import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { dictionary, type Lang } from './dictionary'
import { I18nContext, getInitialLang, persistLang, type I18nValue } from './context'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = dictionary[lang].meta.title
    persistLang(lang)
  }, [lang])

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      t: dictionary[lang],
      setLang,
      toggleLang: () => setLang((current) => (current === 'es' ? 'en' : 'es')),
    }),
    [lang],
  )

  return <I18nContext value={value}>{children}</I18nContext>
}
