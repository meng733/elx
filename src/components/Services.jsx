import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Headset,
  MonitorCog,
  PanelsTopLeft,
  PenTool,
  Smartphone,
  Workflow,
} from 'lucide-react'
import SectionEyebrow from './ui/SectionEyebrow'
import Button from './ui/Button'
import { useLanguage } from '../context/language'

const serviceIconMap = {
  'web-dev': { Icon: MonitorCog, accent: 'blue' },
  'web-apps': { Icon: PanelsTopLeft, accent: 'orange' },
  'mobile-apps': { Icon: Smartphone, accent: 'blue' },
  cloud: { Icon: Workflow, accent: 'orange' },
  'ui-ux': { Icon: PenTool, accent: 'blue' },
  maintenance: { Icon: Headset, accent: 'orange' },
}

export default function Services() {
  const { t } = useLanguage()

  return (
    <section
      id="services"
      className="bg-light-surface dark:bg-dark-bg py-20 md:py-24 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <SectionEyebrow>{t.services.eyebrow}</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-white tracking-tight mb-4">
            {t.services.heading}
          </h2>
          <p className="text-brand-navy/70 dark:text-gray-400 text-base leading-relaxed">
            {t.services.subheading}
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.items.map((service, idx) => {
            const { Icon, accent } = serviceIconMap[service.id] || {
              Icon: MonitorCog,
              accent: 'blue',
            }
            const isOrange = accent === 'orange'

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group h-full flex flex-col bg-light-bg dark:bg-dark-surface rounded-card p-7 border border-gray-200/80 dark:border-white/10 shadow-card dark:shadow-card-dark hover:shadow-elevated dark:hover:shadow-elevated-dark hover:border-brand-blue/40 dark:hover:border-brand-blue/50 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border transition-transform duration-300 group-hover:scale-105 ${
                    isOrange
                      ? 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
                      : 'bg-brand-blue/10 border-brand-blue/20 text-brand-blue'
                  }`}
                >
                  <Icon size={22} strokeWidth={1.75} />
                </div>

                <h3 className="text-lg font-semibold text-brand-navy dark:text-white mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm text-brand-navy/70 dark:text-gray-400 leading-relaxed mb-6 flex-1">
                  {service.desc}
                </p>

                <Link
                  to="/services"
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-all ${
                    isOrange ? 'text-brand-orange' : 'text-brand-blue'
                  }`}
                >
                  <span>{t.services.learnMore}</span>
                  <ArrowRight
                    size={15}
                    strokeWidth={2}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Button variant="ghost-blue" size="md" arrow to="/services">
            {t.services.viewAll}
          </Button>
        </div>
      </div>
    </section>
  )
}
