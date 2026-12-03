import { lazy, Suspense } from 'react'

// Dev-only template switcher and URL builder; the dynamic import is dropped from production builds.
const DevConfigPanel = import.meta.env.DEV ? lazy(() => import('./DevConfigPanel.jsx')) : null

export const DevTools = () =>
  DevConfigPanel ? (
    <Suspense fallback={null}>
      <DevConfigPanel />
    </Suspense>
  ) : null
