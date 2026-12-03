import { useRef } from 'react'
import Hero from '../components/home/Hero'
import Intro from '../components/home/Intro'
import Clusters from '../components/home/Clusters'
import Interior from '../components/home/Interior'
import Invest from '../components/home/Invest'
import Arrival from '../components/home/Arrival'
import CTA from '../components/CTA'
import { useReveal } from '../motion.js'
import { useI18n } from '../i18n'

const Home = () => {
  const root = useRef(null)
  const { t } = useI18n()
  useReveal(root)

  return (
    <main ref={root}>
      <title>{t('meta.home')}</title>
      <Hero />
      <Intro />
      <Clusters />
      <Interior />
      <Invest />
      <Arrival />
      <CTA />
    </main>
  )
}

export default Home
