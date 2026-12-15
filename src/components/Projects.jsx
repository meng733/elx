import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import SectionEyebrow from './ui/SectionEyebrow'
import { useLanguage } from '../context/language'

const projectMeta = {
  'garage-ms': {
    initial: 'G',
    accent: 'orange',
    headerBg: 'from-[#0B1220] via-brand-navy to-[#1E3A5F]',
  },
  fincore: {
    initial: 'F',
    accent: 'blue',
    headerBg: 'from-brand-navy via-[#163859] to-[#1E4E8C]',
  },
  edulearn: {
    initial: 'E',
    accent: 'blue',
    headerBg: 'from-brand-navy via-[#1E3A5F] to-[#2563EB]/80',
  },
}

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section
      id="portfolio"
      className="bg-light-bg dark:bg-dark-bg py-20 md:py-24 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <SectionEyebrow>{t.projects.eyebrow}</SectionEyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-white tracking-tight">
              {t.projects.heading}
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:gap-2.5 transition-all"
          >
            <span>{t.projects.viewAll}</span>
            <ArrowRight size={15} strokeWidth={2} />
          </Link>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.projects.items.map((project, idx) => {
            const meta = projectMeta[project.id] || projectMeta.fincore
            const isOrange = meta.accent === 'orange'

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group h-full flex flex-col bg-light-bg dark:bg-dark-surface rounded-card border border-gray-200/80 dark:border-white/10 shadow-card dark:shadow-card-dark hover:shadow-elevated dark:hover:shadow-elevated-dark hover:border-brand-blue/40 transition-all duration-300 overflow-hidden"
              >
                {/* Visual showcase header */}
                <div
                  className={`relative bg-gradient-to-br ${meta.headerBg} p-6 h-44 flex flex-col justify-between overflow-hidden`}
                >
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
                    <span
                      className={`inline-flex items-center text-[11px] font-semibold px-2.5 py-1 rounded-md border ${
                        isOrange
                          ? 'bg-brand-orange/20 text-orange-200 border-brand-orange/30'
                          : 'bg-brand-blue/25 text-blue-100 border-brand-blue/40'
                      }`}
                    >
                      {project.category}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/15 text-white/90 border border-white/20">
                      {project.badge}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-md transition-transform duration-300 group-hover:scale-105 ${
                        isOrange ? 'bg-brand-orange' : 'bg-brand-blue'
                      }`}
                    >
                      {meta.initial}
                    </div>
                    <h3 className="text-white font-bold text-lg tracking-tight">{project.name}</h3>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3 text-sm mb-6">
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
                    <p className="leading-relaxed">
                      <span className="font-semibold text-brand-navy dark:text-white">
                        {t.projects.outcomeLabel}:{' '}
                      </span>
                      <span className="text-brand-navy/70 dark:text-gray-300">
                        {project.outcome}
                      </span>
                    </p>
                  </div>

                  <Link
                    to={`/portfolio/${project.id}`}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-all ${
                      isOrange ? 'text-brand-orange' : 'text-brand-blue'
                    }`}
                  >
                    <span>
                      {project.id === 'garage-ms' ? t.projects.caseStudy : t.projects.viewConcept}
                    </span>
                    <ExternalLink
                      size={14}
                      strokeWidth={2}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
