import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2, Store, UtensilsCrossed } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import { useLanguage } from '../context/language'
import { usePageMeta } from '../hooks/usePageMeta'

const productIcons = [Store, UtensilsCrossed, Briefcase]

export default function ProductsPage() {
  const { t } = useLanguage()
  usePageMeta(t.productsPage.metaTitle, t.productsPage.metaDesc)

  return (
    <>
      <PageHeader
        eyebrow={t.productsPage.eyebrow}
        title={t.productsPage.heading}
        subtitle={t.productsPage.subtitle}
      />

      <section className="bg-light-bg dark:bg-dark-bg py-16 md:py-20 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {t.productsPage.items.map((product, idx) => {
              const Icon = productIcons[idx] || Store
              const isOrange = idx === 1

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="h-full flex flex-col rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 shadow-card dark:shadow-card-dark overflow-hidden"
                >
                  {/* Visual product preview header */}
                  <div className="bg-brand-navy p-6 border-b border-white/10">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                          isOrange
                            ? 'bg-brand-orange/20 border-brand-orange/35 text-brand-orange'
                            : 'bg-brand-blue/20 border-brand-blue/35 text-blue-300'
                        }`}
                      >
                        <Icon size={22} strokeWidth={1.75} />
                      </div>
                      <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-white/10 text-white border border-white/15">
                        {product.status}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white mb-1">{product.name}</h2>
                    <p className="text-xs font-medium text-brand-orange">{product.industry}</p>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <p className="text-sm text-brand-navy/75 dark:text-gray-300 leading-relaxed">
                        {product.desc}
                      </p>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400 mb-1">
                          {t.productsPage.problemLabel}
                        </p>
                        <p className="text-sm text-brand-navy/75 dark:text-gray-300 leading-relaxed">
                          {product.problem}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400 mb-2">
                          {t.productsPage.featuresLabel}
                        </p>
                        <ul className="space-y-1.5">
                          {product.features.map((feat) => (
                            <li
                              key={feat}
                              className="text-xs sm:text-sm text-brand-navy/75 dark:text-gray-300 flex items-start gap-2"
                            >
                              <CheckCircle2
                                size={14}
                                className="text-brand-blue mt-0.5 flex-shrink-0"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Button
                      variant="ghost-blue"
                      size="md"
                      arrow
                      to={`/contact?topic=${encodeURIComponent(product.name)}`}
                      className="w-full"
                    >
                      {t.productsPage.inquireCta}
                    </Button>
                  </div>
                </motion.article>
              )
            })}
          </div>

          {/* Custom Software Fallback Banner */}
          <div className="rounded-banner bg-brand-navy dark:bg-dark-surface border border-brand-navy/10 dark:border-white/10 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {t.productsPage.roadmapNoteTitle}
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {t.productsPage.roadmapNoteBody}
              </p>
            </div>
            <Button variant="primary" size="lg" arrow to="/get-a-quote" className="flex-shrink-0">
              {t.productsPage.roadmapNoteCta}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
