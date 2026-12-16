import { Info } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import { useLanguage } from '../context/language'
import { usePageMeta } from '../hooks/usePageMeta'

export default function PrivacyPolicyPage() {
  const { t } = useLanguage()
  usePageMeta(t.privacyPage.metaTitle, t.privacyPage.metaDesc)

  return (
    <>
      <PageHeader
        eyebrow={t.privacyPage.eyebrow}
        title={t.privacyPage.heading}
        subtitle={t.privacyPage.subtitle}
      />

      <section className="bg-light-bg dark:bg-dark-bg py-14 md:py-20 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div
            role="note"
            className="p-4 rounded-card bg-brand-blue/10 border border-brand-blue/25 flex items-start gap-3"
          >
            <Info size={18} className="text-brand-blue mt-0.5 flex-shrink-0" />
            <p className="text-xs sm:text-sm font-medium text-brand-navy dark:text-gray-200">
              {t.privacyPage.lastUpdated}
            </p>
          </div>

          <div className="space-y-6">
            {t.privacyPage.sections.map((sec) => (
              <article
                key={sec.title}
                className="p-6 sm:p-7 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 space-y-3"
              >
                <h2 className="text-lg sm:text-xl font-bold text-brand-navy dark:text-white">
                  {sec.title}
                </h2>
                {sec.paragraphs?.map((p) => (
                  <p
                    key={p}
                    className="text-sm sm:text-base text-brand-navy/75 dark:text-gray-300 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {sec.bullets.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-brand-navy/75 dark:text-gray-300 flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <div>
            <Button variant="primary" size="md" arrow to="/contact">
              {t.privacyPage.contactCta}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
