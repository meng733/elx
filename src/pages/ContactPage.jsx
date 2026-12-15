import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Mail, MapPin } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'
import { useLanguage } from '../context/language'
import { usePageMeta } from '../hooks/usePageMeta'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactPage() {
  const { t } = useLanguage()
  usePageMeta(t.contactPage.metaTitle, t.contactPage.metaDesc)
  const [searchParams] = useSearchParams()
  const initialTopic = searchParams.get('topic') || ''

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: initialTopic ? `${t.contactPage.topicPrefix}: ${initialTopic}` : '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | backend_missing | success | error

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = t.contactPage.validation.nameRequired
    if (!EMAIL_RE.test(form.email.trim())) next.email = t.contactPage.validation.emailInvalid
    if (form.message.trim().length < 10) next.message = t.contactPage.validation.messageRequired
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return
    if (!validate()) return

    setStatus('submitting')
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT

    if (!endpoint) {
      setStatus('backend_missing')
      return
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const mailtoHref = `mailto:${t.contactPage.emailValue}?subject=${encodeURIComponent(
    form.subject || t.contactPage.mailtoSubject
  )}&body=${encodeURIComponent(`${t.contactPage.fields.name}: ${form.name}\n${t.contactPage.fields.email}: ${form.email}\n\n${form.message}`)}`

  return (
    <>
      <PageHeader
        eyebrow={t.contactPage.eyebrow}
        title={t.contactPage.heading}
        subtitle={t.contactPage.subtitle}
      />

      <section className="bg-light-bg dark:bg-dark-bg py-16 md:py-20 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10">
              <h2 className="text-xl font-bold text-brand-navy dark:text-white mb-4">
                {t.contactPage.infoTitle}
              </h2>

              <div className="space-y-4 mb-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-blue flex items-center justify-center flex-shrink-0">
                    <Mail size={18} strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400">
                      {t.contactPage.emailLabel}
                    </p>
                    <a
                      href={`mailto:${t.contactPage.emailValue}`}
                      className="text-sm font-medium text-brand-navy dark:text-white hover:text-brand-blue transition-colors"
                    >
                      {t.contactPage.emailValue}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/10 border border-brand-orange/20 text-brand-orange flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy/60 dark:text-gray-400">
                      {t.contactPage.locationLabel}
                    </p>
                    <p className="text-sm text-brand-navy/80 dark:text-gray-300">
                      {t.contactPage.locationValue}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-brand-navy/65 dark:text-gray-400 leading-relaxed border-t border-gray-200/80 dark:border-white/10 pt-4">
                {t.contactPage.infoNotice}
              </p>
            </div>

            <div className="p-6 rounded-card bg-brand-navy text-white border border-brand-navy/10 dark:border-white/10">
              <h3 className="text-lg font-bold mb-2">{t.contactPage.quoteBannerTitle}</h3>
              <p className="text-sm text-gray-300 leading-relaxed mb-5">
                {t.contactPage.quoteBannerBody}
              </p>
              <Button variant="primary" size="md" arrow to="/get-a-quote">
                {t.contactPage.quoteBannerCta}
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-card bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 shadow-card dark:shadow-card-dark space-y-5"
            >
              <h2 className="text-xl font-bold text-brand-navy dark:text-white">
                {t.contactPage.formTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                  >
                    {t.contactPage.fields.name} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t.contactPage.fields.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  {errors.name && <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                  >
                    {t.contactPage.fields.email} *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t.contactPage.fields.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                  {errors.email && <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                >
                  {t.contactPage.fields.subject}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder={t.contactPage.fields.subjectPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-brand-navy dark:text-gray-200 mb-1.5"
                >
                  {t.contactPage.fields.message} *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t.contactPage.fields.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-white/15 text-sm text-brand-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
                {errors.message && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.message}</p>
                )}
              </div>

              {status === 'backend_missing' && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-brand-orange/10 border border-brand-orange/30 text-sm space-y-2"
                >
                  <div className="flex items-center gap-2 font-semibold text-brand-orange">
                    <AlertCircle size={16} />
                    <span>{t.contactPage.backendNoticeTitle}</span>
                  </div>
                  <p className="text-brand-navy/80 dark:text-gray-200 text-xs leading-relaxed">
                    {t.contactPage.backendNoticeBody}
                  </p>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
                  >
                    <Mail size={13} />
                    <span>{t.contactPage.mailtoFallback}</span>
                  </a>
                </div>
              )}

              {status === 'success' && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-sm flex items-center gap-2 text-green-700 dark:text-green-300"
                >
                  <CheckCircle2 size={16} />
                  <span>{t.contactPage.successMessage}</span>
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
                {status === 'submitting' ? t.contactPage.submitting : t.contactPage.submit}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
