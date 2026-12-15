import { motion } from 'framer-motion'
import { BarChart3, Globe, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../context/language'

const statIcons = [
  { icon: BarChart3, accent: 'blue' },
  { icon: Globe, accent: 'orange' },
  { icon: ShieldCheck, accent: 'blue' },
]

export default function Stats() {
  const { t } = useLanguage()

  return (
    <section className="bg-light-bg dark:bg-dark-bg border-b border-gray-200/80 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200/80 dark:divide-white/10">
        {t.stats.map((stat, idx) => {
          const { icon: Icon, accent } = statIcons[idx]
          const isOrange = accent === 'orange'

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex items-center gap-4 py-5 md:py-2 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                  isOrange
                    ? 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
                    : 'bg-brand-blue/10 border-brand-blue/20 text-brand-blue'
                }`}
              >
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <div>
                <p
                  className={`text-2xl font-bold tracking-tight ${
                    isOrange ? 'text-brand-orange' : 'text-brand-navy dark:text-white'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="text-sm text-brand-navy/65 dark:text-gray-400">{stat.label}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
