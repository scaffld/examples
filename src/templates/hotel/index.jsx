/**
 * Hotel / villa template: a multi-page villa site (home, villa clusters, unit
 * pages, contact) with an ID/EN switch and a light/dark theme.
 *
 * Pages live behind a HashRouter (/?template=hotel#/villas/kenanga) so the
 * query string that brands the site is kept on every page, and GitHub Pages
 * never needs to serve a deep path.
 */
import './hotel.css'
import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { siteConfig as c } from '../../config/siteConfig.js'
import { DemoRibbon } from '../shared/parts.jsx'
import Layout from './components/Layout'
import Home from './pages/Home'
import { restoreLang } from './i18n'
import { restoreTheme } from './theme.js'

const Villas = lazy(() => import('./pages/Villas'))
const VillaDetail = lazy(() => import('./pages/VillaDetail'))
const UnitDetail = lazy(() => import('./pages/UnitDetail'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

restoreLang()
restoreTheme()
if (c.accent) document.documentElement.style.setProperty('--accent-ink', c.accentContrast)

const page = (el) => <Suspense fallback={<div className="min-h-[100dvh]" />}>{el}</Suspense>

const HotelTemplate = () => (
  <HashRouter>
    <Routes>
      <Route element={<Layout ribbon={<DemoRibbon />} />}>
        <Route path="/" element={<Home />} />
        <Route path="/villas" element={page(<Villas />)} />
        <Route path="/villas/:villa" element={page(<VillaDetail />)} />
        <Route path="/villas/:villa/:unit" element={page(<UnitDetail />)} />
        <Route path="/contact" element={page(<Contact />)} />
        <Route path="*" element={page(<NotFound />)} />
      </Route>
    </Routes>
  </HashRouter>
)

export default HotelTemplate
