import { useRef } from 'react'
import { SunIcon, MoonIcon } from '../../icons.jsx'
import { useTheme } from '../../theme.js'
import { useI18n } from '../../i18n'

const icon = 'absolute size-5 transition-[transform,opacity] duration-500 ease-spring motion-reduce:transition-none'

const ThemeToggle = () => {
  const { theme, toggle } = useTheme()
  const btn = useRef(null)
  const { t } = useI18n()
  const dark = theme === 'dark'

  return (
    <button
      ref={btn}
      type="button"
      onClick={() => toggle(btn.current)}
      aria-label={dark ? t('nav.toLight') : t('nav.toDark')}
      className="relative grid size-11 place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-surface active:scale-95"
    >
      <SunIcon className={`${icon} ${dark ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} strokeWidth={1.75} />
      <MoonIcon className={`${icon} ${dark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'}`} strokeWidth={1.75} />
    </button>
  )
}

export default ThemeToggle
