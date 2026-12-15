import { motion } from 'framer-motion'
import { Blocks, Store, UtensilsCrossed, Briefcase } from 'lucide-react'
import Button from './ui/Button'
import SectionEyebrow from './ui/SectionEyebrow'
import { useLanguage } from '../context/language'

const productIcons = [Store, UtensilsCrossed, Briefcase]

export default function ProductsOverview() {
  const { t } = useLanguage()

  return (
    <section className="bg-light-surface dark:bg-dark-surface/50 py-20 md:py-24 border-y border-gray-200/80 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <SectionEyebrow>{t.productsOverview.eyebrow}</SectionEyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-white tracking-tight mb-3">
              {t.productsOverview.heading}
            </h2>
            <p className="text-brand-navy/70 dark:text-gray-300 text-base leading-relaxed">
              {t.productsOverview.body}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap flex-shrink-0">
            <Button variant="primary" size="md" arrow to="/products">
              {t.productsOverview.cta}
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.productsPage.items.map((product, idx) => {
            const Icon = productIcons[idx] || Blocks
            const isOrange = idx === 1

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="h-full flex flex-col p-6 rounded-card bg-light-bg dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 shadow-card dark:shadow-card-dark"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                      isOrange
                        ? 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
                        : 'bg-brand-blue/10 border-brand-blue/20 text-brand-blue'
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-brand-blue/10 text-brand-blue border border-brand-blue/20">
                    {product.status}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-brand-navy dark:text-white mb-1.5">
                  {product.name}
                </h3>
                <p className="text-xs font-medium text-brand-orange mb-3">{product.industry}</p>
                <p className="text-sm text-brand-navy/70 dark:text-gray-400 leading-relaxed flex-1">
                  {product.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
