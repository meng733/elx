import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import Button from './ui/Button'
import ElxLogo from './ui/ElxLogo'
import { useTheme } from '../context/theme'
import { useLanguage } from '../context/language'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { lang, setLang, t } = useLanguage()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.services, to: '/services' },
    { label: t.nav.products, to: '/products' },
    { label: t.nav.portfolio, to: '/portfolio' },
    { label: t.nav.process, to: '/process' },
    { label: t.nav.contact, to: '/contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-light-bg/92 dark:bg-dark-bg/92 backdrop-blur-md border-b border-gray-200/80 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-md flex-shrink-0"
        >
          <ElxLogo />
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label={t.nav.mainNavAria}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative text-sm font-medium transition-colors py-1 whitespace-nowrap ${
                  isActive
                    ? 'text-brand-blue dark:text-white'
                    : 'text-brand-navy/75 hover:text-brand-navy dark:text-gray-300 dark:hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 bg-brand-blue rounded-full transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
          <div
            className="hidden sm:flex items-center bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 rounded-lg p-0.5 text-xs font-medium"
            role="group"
            aria-label={t.nav.langSwitcherAria}
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-brand-blue text-white shadow-sm'
                  : 'text-brand-navy/70 hover:text-brand-navy dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('am')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                lang === 'am'
                  ? 'bg-brand-blue text-white shadow-sm'
                  : 'text-brand-navy/70 hover:text-brand-navy dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              አማርኛ
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
            className="w-9 h-9 rounded-lg flex items-center justify-center bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 text-brand-navy dark:text-gray-200 hover:border-brand-blue/50 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
          </button>

          <div className="hidden md:block">
            <Button variant="primary" size="md" arrow to="/get-a-quote">
              {t.nav.cta}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 text-brand-navy dark:text-white cursor-pointer"
          >
            {mobileOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-light-bg dark:bg-dark-bg border-t border-gray-200/80 dark:border-white/10"
          >
            <div className="px-4 py-4 space-y-3">
              <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1" aria-label={t.nav.mobileNavAria}>
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-brand-blue/10 text-brand-blue dark:text-white'
                          : 'text-brand-navy dark:text-gray-200 hover:bg-light-surface dark:hover:bg-dark-surface'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <div className="pt-3 border-t border-gray-200/80 dark:border-white/10 flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center bg-light-surface dark:bg-dark-surface border border-gray-200/80 dark:border-white/10 rounded-lg p-0.5 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      lang === 'en' ? 'bg-brand-blue text-white' : 'text-brand-navy/70 dark:text-gray-400'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('am')}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      lang === 'am' ? 'bg-brand-blue text-white' : 'text-brand-navy/70 dark:text-gray-400'
                    }`}
                  >
                    አማርኛ
                  </button>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  arrow
                  to="/get-a-quote"
                  onClick={() => setMobileOpen(false)}
                >
                  {t.nav.cta}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
