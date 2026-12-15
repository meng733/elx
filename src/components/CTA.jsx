import { motion } from 'framer-motion'
import { Rocket } from 'lucide-react'
import Button from './ui/Button'
import { useLanguage } from '../context/language'

export default function CTA() {
  const { t } = useLanguage()

  return (
    <section
      id="contact"
      className="bg-light-bg dark:bg-dark-bg py-16 md:py-20 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-banner bg-brand-navy dark:bg-dark-surface border border-brand-navy/10 dark:border-white/10 px-6 sm:px-10 md:px-14 py-10 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-elevated dark:shadow-elevated-dark"
        >
          <div
            className="absolute -top-16 -left-16 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-16 -right-12 w-56 h-56 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="flex items-start sm:items-center gap-5 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-brand-blue/20 border border-brand-blue/35 flex items-center justify-center flex-shrink-0">
              <Rocket size={24} strokeWidth={1.75} className="text-brand-orange" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {t.cta.heading}
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mt-1.5 max-w-xl">
                {t.cta.subtext}
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            arrow
            to="/get-a-quote"
            className="relative z-10 flex-shrink-0 w-full sm:w-auto"
          >
            {t.cta.button}
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
