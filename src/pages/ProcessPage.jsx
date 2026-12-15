import { motion } from 'framer-motion'
import { ClipboardList, Code2, Headset, Palette, Rocket, Search } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import CTA from '../components/CTA'
import { useLanguage } from '../context/language'
import { usePageMeta } from '../hooks/usePageMeta'

const stepIcons = [Search, ClipboardList, Palette, Code2, Rocket, Headset]

export default function ProcessPage() {
  const { t } = useLanguage()
  usePageMeta(t.processPage.metaTitle, t.processPage.metaDesc)

  return (
    <>
      <PageHeader
        eyebrow={t.processPage.eyebrow}
        title={t.processPage.heading}
        subtitle={t.processPage.subtitle}
      />

      <section className="bg-light-bg dark:bg-dark-bg py-16 md:py-20 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="relative space-y-8 before:hidden sm:before:block before:absolute before:left-7 before:top-4 before:bottom-4 before:w-0.5 before:bg-gray-200 dark:before:bg-white/10">
            {t.process.steps.map((step, idx) => {
              const Icon = stepIcons[idx] || Search
              const isOrange = idx % 2 === 1

              return (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative flex flex-col sm:flex-row items-start gap-5 sm:gap-7"
                >
                  <div
                    className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 border-2 bg-light-bg dark:bg-dark-surface shadow-card dark:shadow-card-dark ${
                      isOrange
                        ? 'border-brand-orange/40 text-brand-orange'
                        : 'border-brand-blue/40 text-brand-blue'
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.75} />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-navy dark:bg-brand-blue text-white text-[11px] font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                  </div>

                  <div className="flex-1 p-6 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10">
                    <h2 className="text-xl font-bold text-brand-navy dark:text-white mb-2">
                      {step.label}
                    </h2>
                    <p className="text-sm sm:text-base font-medium text-brand-navy/85 dark:text-gray-200 mb-2">
                      {step.desc}
                    </p>
                    <p className="text-sm text-brand-navy/70 dark:text-gray-400 leading-relaxed">
                      {step.details}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
