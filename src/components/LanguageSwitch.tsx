import { useRef, type KeyboardEvent } from 'react'
import { useI18n } from '../i18n/useI18n'

export function LanguageSwitch() {
  const { lang, setLang, t } = useI18n()
  const esRef = useRef<HTMLButtonElement>(null)
  const enRef = useRef<HTMLButtonElement>(null)

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      const next = lang === 'es' ? 'en' : 'es'
      setLang(next)
      if (next === 'es') esRef.current?.focus()
      else enRef.current?.focus()
    }
  }

  return (
    <div role="radiogroup" aria-label={t.header.languageSwitch} className="deck-switch">
      <button
        ref={esRef}
        type="button"
        role="radio"
        aria-checked={lang === 'es'}
        tabIndex={lang === 'es' ? 0 : -1}
        onClick={() => setLang('es')}
        onKeyDown={onKeyDown}
        className="deck-key"
      >
        ES
      </button>
      <button
        ref={enRef}
        type="button"
        role="radio"
        aria-checked={lang === 'en'}
        tabIndex={lang === 'en' ? 0 : -1}
        onClick={() => setLang('en')}
        onKeyDown={onKeyDown}
        className="deck-key"
      >
        EN
      </button>
    </div>
  )
}
