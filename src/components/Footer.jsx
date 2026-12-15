import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import ElxLogo from './ui/ElxLogo'
import { useLanguage } from '../context/language'

export default function Footer() {
  const { t } = useLanguage()

  const companyLinks = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.products, to: '/products' },
    { label: t.nav.portfolio, to: '/portfolio' },
  ]

  const serviceLinks = [
    { label: t.nav.services, to: '/services' },
    { label: t.nav.process, to: '/process' },
    { label: t.nav.contact, to: '/contact' },
    { label: t.nav.cta, to: '/get-a-quote' },
  ]

  return (
    <footer className="bg-dark-bg border-t border-white/10 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block mb-4">
              <ElxLogo tone="light" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
              {t.footer.navTitle}
            </p>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Process Links */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
              {t.footer.servicesTitle}
            </p>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
              {t.footer.contactTitle}
            </p>
            <ul className="space-y-3 mb-5">
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <span className="w-8 h-8 rounded-lg bg-dark-surface border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={14} strokeWidth={1.8} className="text-brand-blue" />
                </span>
                <a href={`mailto:${t.footer.email}`} className="hover:text-white transition-colors">
                  {t.footer.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <span className="w-8 h-8 rounded-lg bg-dark-surface border border-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} strokeWidth={1.8} className="text-brand-blue" />
                </span>
                <span>{t.footer.location}</span>
              </li>
            </ul>

            <Link
              to="/get-a-quote"
              className="group block p-4 rounded-xl bg-dark-surface border border-white/10 hover:border-brand-blue/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-white">{t.footer.calloutTitle}</p>
                <ArrowRight
                  size={15}
                  className="text-brand-orange transition-transform duration-200 group-hover:translate-x-1"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">{t.footer.calloutSub}</p>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">{t.footer.copyright}</p>
          <div className="flex items-center gap-5 text-xs text-gray-400">
            <Link to="/contact" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
