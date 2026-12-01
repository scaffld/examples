import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { applyDocumentConfig } from './config/siteConfig.js'
import './index.css'
import App from './App.jsx'

applyDocumentConfig()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
