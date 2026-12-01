import { createContext, useContext } from 'react'

const noop = () => {}

export const ScrollContext = createContext({
  scrollToId: (id) => document.getElementById(id)?.scrollIntoView(),
  lock: noop,
  unlock: noop,
})

export const useSmoothScroll = () => useContext(ScrollContext)
