import { AboutSection } from '../components/AboutSection.jsx'
import { CertificationGrid } from '../components/CertificationGrid.jsx'
import { ContactForm } from '../components/ContactForm.jsx'
import { CTASection } from '../components/CTASection.jsx'
import { FeatureSection } from '../components/FeatureSection.jsx'
import { GlobalPresence } from '../components/GlobalPresence.jsx'
import { Hero } from '../components/Hero.jsx'
import { IndustriesSection } from '../components/IndustriesSection.jsx'
import { Insights } from '../components/Insights.jsx'
import { ServiceGrid } from '../components/ServiceGrid.jsx'
import { Statistics } from '../components/Statistics.jsx'
import { Testimonials } from '../components/Testimonials.jsx'

/** Section order for the homepage. Reorder or remove sections here. */
export const HomePage = () => (
  <>
    <Hero />
    <ServiceGrid />
    <FeatureSection />
    <Statistics />
    <AboutSection />
    <IndustriesSection />
    <GlobalPresence />
    <CertificationGrid />
    <Testimonials />
    <Insights />
    <CTASection />
    <ContactForm />
  </>
)
