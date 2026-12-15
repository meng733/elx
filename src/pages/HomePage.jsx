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
import { useLanguage } from '../context/language'
import { usePageMeta } from '../hooks/usePageMeta'

export default function HomePage() {
  const { t } = useLanguage()
  usePageMeta(t.homePage.metaTitle, t.homePage.metaDesc)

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
