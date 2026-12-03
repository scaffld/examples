import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { applyDocumentConfig, siteConfig } from './config/siteConfig.js'
import { loaders } from './templates/registry.js'
import { DevTools } from './components/DevTools.jsx'

applyDocumentConfig()

loaders[siteConfig.templateId]().then(({ default: Template }) => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Template />
      <DevTools />
    </StrictMode>,
  )
})
