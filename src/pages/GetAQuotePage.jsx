import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import { useLanguage } from '../context/language'
import { translations } from '../i18n/translations'
import { usePageMeta } from '../hooks/usePageMeta'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function resolveInitialServiceIndex(paramValue) {
  if (!paramValue) return 0
  const enIdx = translations.en.quotePage.serviceOptions.indexOf(paramValue)
  if (enIdx !== -1) return enIdx
  const amIdx = translations.am.quotePage.serviceOptions.indexOf(paramValue)
  if (amIdx !== -1) return amIdx
  return 0
}

export default function GetAQuotePage() {
  const { t } = useLanguage()
  usePageMeta(t.quotePage.metaTitle, t.quotePage.metaDesc)
  const [searchParams] = useSearchParams()
  const preselectedIndex = resolveInitialServiceIndex(searchParams.get('service'))

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    serviceIndex: preselectedIndex,
    budgetIndex: 0,
    timelineIndex: 0,
    description: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | backend_missing | success | error

  const selectedService = t.quotePage.serviceOptions[form.serviceIndex] ?? t.quotePage.serviceOptions[0]
  const selectedBudget = t.quotePage.budgetOptions[form.budgetIndex] ?? t.quotePage.budgetOptions[0]
  const selectedTimeline = t.quotePage.timelineOptions[form.timelineIndex] ?? t.quotePage.timelineOptions[0]

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = t.quotePage.validation.fullNameRequired
    if (!EMAIL_RE.test(form.email.trim())) next.email = t.quotePage.validation.emailInvalid
    if (form.serviceIndex < 0 || !selectedService) {
      next.service = t.quotePage.validation.serviceRequired
    }
    if (form.description.trim().length < 15) {
      next.description = t.quotePage.validation.descriptionRequired
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return
    if (!validate()) return

    setStatus('submitting')
    const endpoint = import.meta.env.VITE_QUOTE_ENDPOINT

    if (!endpoint) {
      setStatus('backend_missing')
      return
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          company: form.company,
          service: selectedService,
          budget: selectedBudget,
          timeline: selectedTimeline,
          description: form.description,
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const mailtoBody = [
    `${t.quotePage.fields.fullName}: ${form.fullName}`,
    `${t.quotePage.fields.email}: ${form.email}`,
    form.phone ? `${t.quotePage.fields.phone}: ${form.phone}` : null,
    form.company ? `${t.quotePage.fields.company}: ${form.company}` : null,
    `${t.quotePage.fields.service}: ${selectedService}`,
    `${t.quotePage.fields.budget}: ${selectedBudget}`,
    `${t.quotePage.fields.timeline}: ${selectedTimeline}`,
    '',
    `${t.quotePage.fields.description}:`,
    form.description,
  ]
    .filter((line) => line !== null)
    .join('\n')

  const mailtoHref = `mailto:${t.footer.email}?subject=${encodeURIComponent(
    `${t.quotePage.mailtoSubjectPrefix}: ${selectedService}`
  )}&body=${encodeURIComponent(mailtoBody)}`

  return (
    <>
      <PageHeader
        eyebrow={t.quotePage.eyebrow}
        title={t.quotePage.heading}
        subtitle={t.quotePage.subtitle}
      />

      <section className="bg-light-bg dark:bg-dark-bg py-16 md:py-20 transition-colors duration-300">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-8 md:p-10 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 shadow-card dark:shadow-card-dark space-y-6"
          >
            <p className="text-xs text-brand-navy/65 dark:text-gray-400">
              {t.quotePage.requiredHint}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                >
                  {t.quotePage.fields.fullName} *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder={t.quotePage.fields.fullNamePlaceholder}
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-email"
                  className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                >
                  {t.quotePage.fields.email} *
                </label>
                <input
                  id="quote-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={t.quotePage.fields.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
                {errors.email && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-phone"
                  className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                >
                  {t.quotePage.fields.phone}
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={t.quotePage.fields.phonePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-company"
                  className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                >
                  {t.quotePage.fields.company}
                </label>
                <input
                  id="quote-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder={t.quotePage.fields.companyPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                >
                  {t.quotePage.fields.service} *
                </label>
                <select
                  id="quote-service"
                  value={form.serviceIndex}
                  onChange={(e) => setForm({ ...form, serviceIndex: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  {t.quotePage.serviceOptions.map((opt, idx) => (
                    <option key={idx} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-budget"
                  className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                >
                  {t.quotePage.fields.budget}
                </label>
                <select
                  id="quote-budget"
                  value={form.budgetIndex}
                  onChange={(e) => setForm({ ...form, budgetIndex: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  {t.quotePage.budgetOptions.map((opt, idx) => (
                    <option key={idx} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-timeline"
                  className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                >
                  {t.quotePage.fields.timeline}
                </label>
                <select
                  id="quote-timeline"
                  value={form.timelineIndex}
                  onChange={(e) => setForm({ ...form, timelineIndex: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  {t.quotePage.timelineOptions.map((opt, idx) => (
                    <option key={idx} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="quote-description"
                className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
              >
                {t.quotePage.fields.description} *
              </label>
              <textarea
                id="quote-description"
                rows={5}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder={t.quotePage.fields.descriptionPlaceholder}
                aria-invalid={Boolean(errors.description)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
              {errors.description && (
                <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.description}</p>
              )}
            </div>

            {status === 'backend_missing' && (
              <div
                role="status"
                className="p-4 rounded-lg bg-brand-orange/10 border border-brand-orange/30 text-sm space-y-2"
              >
                <div className="flex items-center gap-2 font-semibold text-brand-orange">
                  <AlertCircle size={16} />
                  <span>{t.quotePage.backendNoticeTitle}</span>
                </div>
                <p className="text-brand-navy/80 dark:text-gray-200 text-xs leading-relaxed">
                  {t.quotePage.backendNoticeBody}
                </p>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
                >
                  <Mail size={13} />
                  <span>{t.quotePage.mailtoFallback}</span>
                </a>
              </div>
            )}

            {status === 'success' && (
              <div
                role="status"
                className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-sm flex items-center gap-2 text-green-700 dark:text-green-300"
              >
                <CheckCircle2 size={16} />
                <span>{t.quotePage.successMessage}</span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-sm flex items-center gap-2 text-red-700 dark:text-red-300"
              >
                <AlertCircle size={16} />
                <span>{t.quotePage.errorBody}</span>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              arrow
              disabled={status === 'submitting'}
              className="w-full sm:w-auto"
            >
              {status === 'submitting' ? t.quotePage.submitting : t.quotePage.submit}
            </Button>
          </form>
        </div>
      </section>
    </>
  )
}
