import { useI18n, LANGS } from '../../i18n'

/** ID | EN switch. The highlight slides between the two options. */
const LanguageToggle = ({ className = '' }) => {
  const { lang, setLang, t } = useI18n()
  const index = LANGS.indexOf(lang)

  return (
    <div
      role="group"
      aria-label={t('nav.language')}
      className={`relative isolate grid h-9 grid-cols-2 rounded-full p-0.5 text-xs font-semibold tracking-wide shadow-[inset_0_0_0_1px_var(--line)] ${className}`}
    >
      <span
        aria-hidden
        className="absolute inset-y-0.5 left-0.5 -z-10 w-[calc(50%-2px)] rounded-full bg-surface transition-transform duration-500 ease-spring motion-reduce:transition-none"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`w-10 rounded-full uppercase transition-colors duration-300 ${lang === l ? 'text-ink' : 'text-muted hover:text-ink'}`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

export default LanguageToggle
