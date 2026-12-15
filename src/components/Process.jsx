import { motion } from 'framer-motion'
import { ClipboardList, Code2, Headset, Palette, Rocket, Search } from 'lucide-react'
import SectionEyebrow from './ui/SectionEyebrow'
import Button from './ui/Button'
import { useLanguage } from '../context/language'

const stepIcons = [Search, ClipboardList, Palette, Code2, Rocket, Headset]

export default function Process() {
  const { t } = useLanguage()

  return (
    <section className="bg-light-surface dark:bg-dark-surface/60 py-20 md:py-24 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <SectionEyebrow>{t.process.eyebrow}</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-white tracking-tight mb-4">
            {t.process.heading}
          </h2>
          <p className="text-brand-navy/70 dark:text-gray-400 text-base leading-relaxed">
            {t.process.subheading}
          </p>
        </motion.div>

        {/* Connected Timeline */}
        <div className="relative">
          <div
            className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-0.5 bg-gray-200 dark:bg-white/10"
            aria-hidden="true"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left bg-gradient-to-r from-brand-blue via-brand-blue to-brand-orange"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
            {t.process.steps.map((step, i) => {
              const Icon = stepIcons[i] || Search
              const isLast = i === t.process.steps.length - 1

              return (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="relative mb-4">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-light-bg dark:bg-dark-surface border-2 flex items-center justify-center shadow-card dark:shadow-card-dark transition-all duration-300 group-hover:-translate-y-1 ${
                        isLast
                          ? 'border-brand-orange/40 text-brand-orange group-hover:border-brand-orange'
                          : 'border-gray-200 dark:border-white/15 text-brand-blue group-hover:border-brand-blue'
                      }`}
                    >
                      <Icon size={22} strokeWidth={1.75} />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-navy dark:bg-brand-blue text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                      {i + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-brand-navy dark:text-white mb-1.5">
                    {step.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-navy/65 dark:text-gray-400 leading-relaxed max-w-[200px]">
                    {step.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button variant="ghost-blue" size="md" arrow to="/process">
            {t.process.learnMore}
          </Button>
        </div>
      </div>
    </section>
  )
}
