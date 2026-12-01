import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

const subscribe = (callback) => {
  const mql = window.matchMedia(QUERY)
  mql.addEventListener('change', callback)
  return () => mql.removeEventListener('change', callback)
}

const getSnapshot = () => window.matchMedia(QUERY).matches

export const prefersReducedMotion = getSnapshot

export const usePrefersReducedMotion = () => useSyncExternalStore(subscribe, getSnapshot, () => false)
