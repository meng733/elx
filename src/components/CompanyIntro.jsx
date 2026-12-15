import { motion } from 'framer-motion'
import { Building2, Globe2, Layers } from 'lucide-react'
import Button from './ui/Button'
import SectionEyebrow from './ui/SectionEyebrow'
import { useLanguage } from '../context/language'

const highlightIcons = [Building2, Globe2, Layers]

export default function CompanyIntro() {
  const { t } = useLanguage()

  return (
    <section className="bg-light-bg dark:bg-dark-bg py-16 md:py-20 border-b border-gray-200/80 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow>{t.companyIntro.eyebrow}</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-white tracking-tight mb-4">
            {t.companyIntro.heading}
          </h2>
          <p className="text-brand-navy/70 dark:text-gray-300 text-base leading-relaxed mb-7">
            {t.companyIntro.body}
          </p>
          <Button variant="ghost-blue" size="md" arrow to="/about">
            {t.companyIntro.cta}
          </Button>
        </motion.div>

        <div className="lg:col-span-6 grid gap-4">
          {t.companyIntro.highlights.map((item, idx) => {
            const Icon = highlightIcons[idx] || Building2
            const isOrange = idx === 1

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="flex items-start gap-4 p-5 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                    isOrange
                      ? 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
                      : 'bg-brand-blue/10 border-brand-blue/20 text-brand-blue'
                  }`}
                >
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-brand-navy dark:text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-navy/70 dark:text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
