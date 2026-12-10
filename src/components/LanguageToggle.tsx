import { useLanguage, type Language } from '../context/LanguageContext'

export default function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  function selectLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage)
  }

  return (
    <div className="language-toggle" role="group" aria-label={t.language.label}>
      <button
        type="button"
        className={language === 'hu' ? 'language-toggle__option is-active' : 'language-toggle__option'}
        aria-pressed={language === 'hu'}
        aria-label={t.language.hungarian}
        onClick={() => selectLanguage('hu')}
      >
        HU
      </button>
      <span className="language-toggle__divider" aria-hidden="true">|</span>
      <button
        type="button"
        className={language === 'en' ? 'language-toggle__option is-active' : 'language-toggle__option'}
        aria-pressed={language === 'en'}
        aria-label={t.language.english}
        onClick={() => selectLanguage('en')}
      >
        EN
      </button>
    </div>
  )
}
