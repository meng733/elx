import { motion } from 'framer-motion'
import {
  Blocks,
  CheckCircle2,
  Headset,
  MonitorCog,
  PanelsTopLeft,
  PenTool,
  ShoppingCart,
  Smartphone,
  Workflow,
} from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import CTA from '../components/CTA'
import { useLanguage } from '../context/language'
import { usePageMeta } from '../hooks/usePageMeta'

const iconMap = {
  MonitorCog,
  ShoppingCart,
  PanelsTopLeft,
  Smartphone,
  Workflow,
  PenTool,
  Blocks,
  Headset,
}

export default function ServicesPage() {
  const { t } = useLanguage()
  usePageMeta(t.servicesPage.metaTitle, t.servicesPage.metaDesc)

  return (
    <>
      <PageHeader
        eyebrow={t.servicesPage.eyebrow}
        title={t.servicesPage.heading}
        subtitle={t.servicesPage.subtitle}
      />

      <div className="bg-light-bg dark:bg-dark-bg py-16 md:py-20 space-y-20 transition-colors duration-300">
        {t.servicesPage.categories.map((category, catIdx) => (
          <section key={category.id} className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-mono font-semibold text-brand-orange uppercase tracking-widest">
                0{catIdx + 1}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy dark:text-white mt-1 mb-2">
                {category.title}
              </h2>
              <p className="text-brand-navy/70 dark:text-gray-400 text-base">
                {category.description}
              </p>
            </div>

            <div
              className={`grid gap-6 ${
                category.services.length === 1
                  ? 'grid-cols-1 max-w-2xl'
                  : category.services.length === 2
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {category.services.map((service, sIdx) => {
                const Icon = iconMap[service.icon] || MonitorCog
                const isOrange = sIdx % 2 === 1

                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: sIdx * 0.06 }}
                    className="h-full flex flex-col p-7 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 shadow-card dark:shadow-card-dark"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${
                        isOrange
                          ? 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
                          : 'bg-brand-blue/10 border-brand-blue/20 text-brand-blue'
                      }`}
                    >
                      <Icon size={22} strokeWidth={1.75} />
                    </div>

                    <h3 className="text-xl font-bold text-brand-navy dark:text-white mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-brand-navy/75 dark:text-gray-300 leading-relaxed mb-5">
                      {service.desc}
                    </p>

                    <div className="space-y-4 mb-6 flex-1">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400 mb-2">
                          {t.servicesPage.problemsTitle}
                        </p>
                        <ul className="space-y-1.5">
                          {service.problems.map((p) => (
                            <li
                              key={p}
                              className="text-xs sm:text-sm text-brand-navy/75 dark:text-gray-300 flex items-start gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-1.5 flex-shrink-0" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400 mb-2">
                          {t.servicesPage.deliverablesTitle}
                        </p>
                        <ul className="space-y-1.5">
                          {service.deliverables.map((d) => (
                            <li
                              key={d}
                              className="text-xs sm:text-sm text-brand-navy/75 dark:text-gray-300 flex items-start gap-2"
                            >
                              <CheckCircle2
                                size={14}
                                className="text-brand-blue mt-0.5 flex-shrink-0"
                              />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      size="md"
                      arrow
                      to={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                      className="w-full"
                    >
                      {t.servicesPage.quoteCta}
                    </Button>
                  </motion.div>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      <CTA />
    </>
  )
}
