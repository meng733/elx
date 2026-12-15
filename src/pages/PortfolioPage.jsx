import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import CTA from '../components/CTA'
import { useLanguage } from '../context/language'
import { usePageMeta } from '../hooks/usePageMeta'

export default function PortfolioPage() {
  const { t } = useLanguage()
  usePageMeta(t.portfolioPage.metaTitle, t.portfolioPage.metaDesc)
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredItems =
    activeCategory === 'all'
      ? t.portfolioPage.items
      : t.portfolioPage.items.filter((item) => item.categoryKey === activeCategory)

  return (
    <>
      <PageHeader
        eyebrow={t.portfolioPage.eyebrow}
        title={t.portfolioPage.heading}
        subtitle={t.portfolioPage.subtitle}
      />

      <section className="bg-light-bg dark:bg-dark-bg py-16 md:py-20 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-2 mb-10"
            role="tablist"
            aria-label={t.portfolioPage.categoriesAria}
          >
            {t.portfolioPage.categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'bg-light-surface dark:bg-dark-surface text-brand-navy/75 dark:text-gray-300 border border-gray-200/80 dark:border-white/10 hover:border-brand-blue/40'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((project, idx) => {
              const isCaseStudy = project.id === 'garage-ms' || project.id === 'elx-corporate'

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group h-full flex flex-col rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 shadow-card dark:shadow-card-dark overflow-hidden"
                >
                  {/* Visual Preview Header */}
                  <div className="relative bg-gradient-to-br from-brand-navy via-[#142238] to-[#1E3A5F] p-6 h-44 flex flex-col justify-between overflow-hidden">
                    <div
                      className="absolute inset-0 opacity-15 pointer-events-none transition-transform duration-500 group-hover:scale-105"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)',
                        backgroundSize: '18px 18px',
                      }}
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-brand-blue/25 text-blue-100 border border-brand-blue/40">
                        {project.categoryLabel}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                          isCaseStudy
                            ? 'bg-brand-orange/20 text-orange-200 border-brand-orange/35'
                            : 'bg-white/10 text-gray-200 border-white/20'
                        }`}
                      >
                        {project.badge}
                      </span>
                    </div>

                    <h2 className="relative z-10 text-white font-bold text-xl tracking-tight">
                      {project.name}
                    </h2>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3 text-sm">
                      <p className="text-brand-navy/80 dark:text-gray-200 leading-relaxed">
                        {project.description}
                      </p>
                      <p className="leading-relaxed">
                        <span className="font-semibold text-brand-navy dark:text-white">
                          {t.projects.challengeLabel}:{' '}
                        </span>
                        <span className="text-brand-navy/70 dark:text-gray-300">
                          {project.challenge}
                        </span>
                      </p>
                      <p className="leading-relaxed">
                        <span className="font-semibold text-brand-navy dark:text-white">
                          {t.projects.solutionLabel}:{' '}
                        </span>
                        <span className="text-brand-navy/70 dark:text-gray-300">
                          {project.solution}
                        </span>
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400 mb-2">
                          {t.portfolioPage.techLabel}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs px-2.5 py-1 rounded-md bg-light-bg dark:bg-dark-bg border border-gray-200/80 dark:border-white/10 text-brand-navy/80 dark:text-gray-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Button
                        variant="ghost-blue"
                        size="md"
                        to={`/portfolio/${project.id}`}
                        className="w-full"
                      >
                        <span>
                          {project.id === 'garage-ms'
                            ? t.projects.caseStudy
                            : project.id === 'elx-corporate'
                              ? t.projects.viewProject
                              : t.projects.viewConcept}
                        </span>
                        <ExternalLink size={14} strokeWidth={2} />
                      </Button>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
