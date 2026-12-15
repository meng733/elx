import { motion } from 'framer-motion'
import { Rocket } from 'lucide-react'
import Button from './ui/Button'
import TechEcosystem from './TechEcosystem'
import { useLanguage } from '../context/language'

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative bg-light-bg dark:bg-dark-bg overflow-hidden pt-16 transition-colors duration-300">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #2563EB 1px, transparent 1px), linear-gradient(to bottom, #2563EB 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 left-1/4 w-[420px] h-[420px] bg-brand-blue/10 dark:bg-brand-blue/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-12 right-1/5 w-[320px] h-[320px] bg-brand-orange/8 dark:bg-brand-orange/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left — copy */}
        <motion.div
          className="lg:col-span-6"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 rounded-full px-3.5 py-1.5 mb-6"
          >
            <Rocket size={14} strokeWidth={2} className="text-brand-orange" />
            <span className="text-xs font-semibold tracking-wide text-brand-navy dark:text-gray-200">
              {t.hero.badge}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-brand-navy dark:text-white leading-[1.14] tracking-tight mb-6 max-w-xl"
          >
            {t.hero.titleLine1}{' '}
            <span className="inline-block">
              {t.hero.titleLine2Prefix}{' '}
              <span className="text-brand-blue">{t.hero.titleHighlight1}</span>
            </span>{' '}
            <span className="inline-block">
              {t.hero.titleLine3Prefix}{' '}
              <span className="text-brand-orange">{t.hero.titleHighlight2}</span>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-brand-navy/70 dark:text-gray-300 text-base sm:text-lg leading-relaxed max-w-lg mb-8"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div variants={item} className="flex items-center gap-3.5 flex-wrap">
            <Button variant="primary" size="lg" arrow to="/get-a-quote">
              {t.hero.primaryCta}
            </Button>
            <Button variant="ghost-theme" size="lg" arrow to="/portfolio">
              {t.hero.secondaryCta}
            </Button>
          </motion.div>
        </motion.div>

        {/* Right — 3-D tech ecosystem */}
        <motion.div
          className="lg:col-span-6 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <TechEcosystem />
        </motion.div>
      </div>
    </section>
  )
}
