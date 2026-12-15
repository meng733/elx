import { motion } from 'framer-motion'
import { Compass, Eye, ShieldCheck, Sparkles, Target, Workflow } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import CTA from '../components/CTA'
import { useLanguage } from '../context/language'
import { usePageMeta } from '../hooks/usePageMeta'

const valueIcons = [Sparkles, Target, ShieldCheck, Workflow]

export default function AboutPage() {
  const { t } = useLanguage()
  usePageMeta(t.aboutPage.metaTitle, t.aboutPage.metaDesc)

  return (
    <>
      <PageHeader
        eyebrow={t.aboutPage.eyebrow}
        title={t.aboutPage.heading}
        subtitle={t.aboutPage.subtitle}
      />

      {/* Who We Are */}
      <section className="bg-light-bg dark:bg-dark-bg py-16 md:py-20 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy dark:text-white mb-4">
              {t.aboutPage.whoTitle}
            </h2>
            <p className="text-brand-navy/75 dark:text-gray-300 text-base leading-relaxed mb-4">
              {t.aboutPage.whoBody1}
            </p>
            <p className="text-brand-navy/75 dark:text-gray-300 text-base leading-relaxed">
              {t.aboutPage.whoBody2}
            </p>
          </div>

          <div className="lg:col-span-6 grid gap-5">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4 }}
              className="p-6 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-blue flex items-center justify-center">
                  <Compass size={20} strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-bold text-brand-navy dark:text-white">
                  {t.aboutPage.missionTitle}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-brand-navy/75 dark:text-gray-300 leading-relaxed">
                {t.aboutPage.missionText}
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="p-6 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/10 border border-brand-orange/20 text-brand-orange flex items-center justify-center">
                  <Eye size={20} strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-bold text-brand-navy dark:text-white">
                  {t.aboutPage.visionTitle}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-brand-navy/75 dark:text-gray-300 leading-relaxed">
                {t.aboutPage.visionText}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-light-surface dark:bg-dark-surface/50 py-16 md:py-20 border-y border-gray-200/80 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy dark:text-white mb-10">
            {t.aboutPage.valuesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.aboutPage.values.map((val, idx) => {
              const Icon = valueIcons[idx] || Sparkles
              const isOrange = idx % 2 === 1
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="p-6 rounded-card bg-light-bg dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 shadow-card dark:shadow-card-dark"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 border ${
                      isOrange
                        ? 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
                        : 'bg-brand-blue/10 border-brand-blue/20 text-brand-blue'
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <h3 className="text-base font-semibold text-brand-navy dark:text-white mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-brand-navy/70 dark:text-gray-400 leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-light-bg dark:bg-dark-bg py-16 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy dark:text-white mb-3">
              {t.aboutPage.howTitle}
            </h2>
            <p className="text-brand-navy/75 dark:text-gray-300 text-base leading-relaxed">
              {t.aboutPage.howBody}
            </p>
          </div>
          <Button variant="ghost-blue" size="md" arrow to="/process" className="flex-shrink-0">
            {t.aboutPage.howCta}
          </Button>
        </div>
      </section>

      <CTA />
    </>
  )
}
