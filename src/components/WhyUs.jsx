import { motion } from 'framer-motion'
import { Cpu, Handshake, Target, Users } from 'lucide-react'
import SectionEyebrow from './ui/SectionEyebrow'
import { useLanguage } from '../context/language'

const reasonIcons = [
  { icon: Target, accent: 'blue' },
  { icon: Cpu, accent: 'orange' },
  { icon: Users, accent: 'blue' },
  { icon: Handshake, accent: 'orange' },
]

export default function WhyUs() {
  const { t } = useLanguage()

  return (
    <section
      id="about"
      className="bg-brand-navy dark:bg-dark-surface py-20 md:py-24 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow>{t.whyUs.eyebrow}</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-snug tracking-tight mb-5">
            {t.whyUs.headingLine1}
            <br />
            {t.whyUs.headingLine2}
            <br />
            {t.whyUs.headingLine3}
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
            {t.whyUs.body}
          </p>
          <div className="w-24 h-1 rounded-full bg-gradient-to-r from-brand-blue to-brand-orange" />
        </motion.div>

        {/* Right — 2×2 grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {t.whyUs.reasons.map((reason, idx) => {
            const { icon: Icon, accent } = reasonIcons[idx]
            const isOrange = accent === 'orange'

            return (
              <motion.div
                key={reason.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="p-6 rounded-card bg-white/[0.04] border border-white/10 hover:border-brand-blue/40 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                      isOrange
                        ? 'bg-brand-orange/15 border-brand-orange/25 text-brand-orange'
                        : 'bg-brand-blue/15 border-brand-blue/25 text-brand-blue'
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                  </div>
                  <span className="text-xs font-mono font-semibold text-gray-400">
                    {reason.num}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white mb-1.5">{reason.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{reason.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
