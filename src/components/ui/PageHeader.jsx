import { motion } from 'framer-motion'
import SectionEyebrow from './SectionEyebrow'

export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative bg-light-surface dark:bg-dark-surface/60 border-b border-gray-200/80 dark:border-white/10 pt-28 pb-14 md:pt-32 md:pb-16 overflow-hidden transition-colors duration-300">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #2563EB 1px, transparent 1px), linear-gradient(to bottom, #2563EB 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-navy dark:text-white tracking-tight leading-tight mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-brand-navy/70 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </motion.div>
      </div>
    </section>
  )
}
