import Hero from '../components/Hero'
import CapabilitiesMarquee from '../components/CapabilitiesMarquee'
import CompanyIntro from '../components/CompanyIntro'
import Stats from '../components/Stats'
import Services from '../components/Services'
import WhyUs from '../components/WhyUs'
import ProductsOverview from '../components/ProductsOverview'
import Projects from '../components/Projects'
import Process from '../components/Process'
import CTA from '../components/CTA'
import { usePageMeta } from '../hooks/usePageMeta'

export default function HomePage() {
  usePageMeta(
    'Engineering Digital Products That Drive Real Business Growth',
    'elx is a technology company building innovative digital experiences, custom software solutions, and scalable products that help businesses grow.'
  )

  return (
    <>
      <Hero />
      <CapabilitiesMarquee />
      <CompanyIntro />
      <Stats />
      <Services />
      <WhyUs />
      <ProductsOverview />
      <Projects />
      <Process />
      <CTA />
    </>
  )
}
