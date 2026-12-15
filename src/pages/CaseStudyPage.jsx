import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Car,
  CheckCircle2,
  ClipboardList,
  FileText,
  History,
  Info,
  Package,
  Wrench,
} from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import CTA from '../components/CTA'
import { useLanguage } from '../context/language'
import { usePageMeta } from '../hooks/usePageMeta'

const garageWorkflowIcons = [Car, ClipboardList, Package, FileText, History]

export default function CaseStudyPage() {
  const { projectId } = useParams()
  const { t } = useLanguage()

  const project = t.portfolioPage.items.find((item) => item.id === projectId)

  usePageMeta(
    project ? project.name : t.caseStudyPage.notFoundTitle,
    project ? project.description : t.caseStudyPage.notFoundDesc
  )

  if (!project) {
    return (
      <>
        <PageHeader
          eyebrow={t.portfolioPage.eyebrow}
          title={t.caseStudyPage.notFoundHeading}
          subtitle={t.caseStudyPage.notFoundBody}
        >
          <Button variant="primary" size="md" to="/portfolio">
            <ArrowLeft size={16} strokeWidth={2} />
            <span>{t.caseStudyPage.backToPortfolio}</span>
          </Button>
        </PageHeader>
        <CTA />
      </>
    )
  }

  const isCaseStudy = project.id === 'garage-ms'
  const isProduction = project.id === 'elx-corporate'
  const isConcept = !isCaseStudy && !isProduction

  const roleText = isCaseStudy
    ? t.caseStudyPage.roleCaseStudy
    : isProduction
      ? t.caseStudyPage.roleProduction
      : t.caseStudyPage.roleConcept

  return (
    <>
      <PageHeader
        eyebrow={project.categoryLabel}
        title={project.name}
        subtitle={project.description}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
          >
            <ArrowLeft size={15} strokeWidth={2} />
            <span>{t.caseStudyPage.backToPortfolio}</span>
          </Link>
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full border ${
              isCaseStudy || isProduction
                ? 'bg-brand-orange/15 text-brand-orange border-brand-orange/30'
                : 'bg-brand-blue/10 text-brand-blue border-brand-blue/25'
            }`}
          >
            {project.badge}
          </span>
        </div>
      </PageHeader>

      <section className="bg-light-bg dark:bg-dark-bg py-14 md:py-20 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
          {/* Honest Concept/Demo Notice */}
          {isConcept && (
            <div
              role="note"
              className="p-4 sm:p-5 rounded-card bg-brand-blue/10 border border-brand-blue/25 flex items-start gap-3"
            >
              <Info size={18} className="text-brand-blue mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-brand-navy dark:text-white">
                  {t.caseStudyPage.conceptNoticeTitle}
                </p>
                <p className="text-xs sm:text-sm text-brand-navy/75 dark:text-gray-300 mt-1 leading-relaxed">
                  {t.caseStudyPage.conceptNoticeBody}
                </p>
              </div>
            </div>
          )}

          {/* Metadata Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400 mb-1">
                {t.caseStudyPage.statusLabel}
              </p>
              <p className="text-sm font-semibold text-brand-navy dark:text-white">
                {project.badge}
              </p>
            </div>
            <div className="p-5 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400 mb-1">
                {t.caseStudyPage.categoryLabel}
              </p>
              <p className="text-sm font-semibold text-brand-navy dark:text-white">
                {project.categoryLabel}
              </p>
            </div>
            <div className="p-5 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400 mb-1">
                {t.caseStudyPage.roleLabel}
              </p>
              <p className="text-sm font-semibold text-brand-navy dark:text-white">{roleText}</p>
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="p-6 sm:p-7 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10"
            >
              <h2 className="text-lg font-bold text-brand-navy dark:text-white mb-3">
                {t.caseStudyPage.challengeTitle}
              </h2>
              <p className="text-sm sm:text-base text-brand-navy/75 dark:text-gray-300 leading-relaxed">
                {project.challenge}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="p-6 sm:p-7 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10"
            >
              <h2 className="text-lg font-bold text-brand-navy dark:text-white mb-3">
                {t.caseStudyPage.solutionTitle}
              </h2>
              <p className="text-sm sm:text-base text-brand-navy/75 dark:text-gray-300 leading-relaxed">
                {project.solution}
              </p>
            </motion.div>
          </div>

          {/* Key Capabilities / Illustrative Workflow */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="p-6 sm:p-8 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <h2 className="text-xl font-bold text-brand-navy dark:text-white">
                  {t.caseStudyPage.capabilitiesTitle}
                </h2>
                {isCaseStudy && (
                  <span className="text-xs font-medium text-brand-navy/60 dark:text-gray-400">
                    {t.caseStudyPage.diagramCaption}
                  </span>
                )}
              </div>

              {isCaseStudy ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {project.highlights.map((item, idx) => {
                    const Icon = garageWorkflowIcons[idx] || Wrench
                    const isOrange = idx % 2 === 1
                    return (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: idx * 0.05 }}
                        className="p-4 rounded-xl bg-light-bg dark:bg-dark-bg border border-gray-200/80 dark:border-white/10 flex flex-col gap-3"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                              isOrange
                                ? 'bg-brand-orange/10 border-brand-orange/20 text-brand-orange'
                                : 'bg-brand-blue/10 border-brand-blue/20 text-brand-blue'
                            }`}
                          >
                            <Icon size={18} strokeWidth={1.75} />
                          </span>
                          <span className="text-xs font-mono font-semibold text-brand-navy/50 dark:text-gray-500">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-brand-navy dark:text-gray-200 leading-snug">
                          {item}
                        </p>
                      </motion.div>
                    )
                  })}
                </div>
              ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-brand-navy/80 dark:text-gray-200"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-brand-blue mt-0.5 flex-shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Technologies & Request Similar CTA */}
          <div className="p-6 sm:p-8 rounded-card bg-brand-navy text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-300 mb-3">
                {t.caseStudyPage.techTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              arrow
              to={`/get-a-quote?service=${encodeURIComponent(project.categoryLabel)}`}
              className="flex-shrink-0 w-full md:w-auto"
            >
              {t.caseStudyPage.requestSimilarCta}
            </Button>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
