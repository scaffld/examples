import { useEffect, useRef, useState } from 'react'
import { Square2StackIcon, CheckIcon } from '../../icons.jsx'
import { useI18n } from '../../i18n'

const icon = 'absolute size-4 transition-[transform,opacity] duration-400 ease-spring motion-reduce:transition-none'

/** Copies `value` and confirms with an icon swap plus a screen-reader announcement. */
const CopyButton = ({ value, label }) => {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  const { t } = useI18n()

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard blocked (insecure context or denied); the value is still visible to select.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={t('copy.copy', { label })}
      className="relative grid size-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-bg hover:text-ink active:scale-95"
    >
      <Square2StackIcon className={`${icon} ${copied ? 'scale-50 opacity-0' : 'scale-100 opacity-100'}`} strokeWidth={1.75} />
      <CheckIcon className={`${icon} text-accent ${copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} strokeWidth={2.25} />
      <span role="status" className="sr-only">{copied ? t('copy.copied', { label }) : ''}</span>
    </button>
  )
}

export default CopyButton
