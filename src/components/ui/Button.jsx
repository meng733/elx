import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const MotionLink = motion.create(Link)

/**
 * Button component with smooth hover/press feedback.
 * Supports React Router `to`, external/hash `href`, or `onClick`.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  onClick,
  className = '',
  href,
  to,
  type = 'button',
  disabled = false,
}) {
  const base =
    'group inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue dark:focus:ring-offset-dark-bg cursor-pointer select-none disabled:opacity-60 disabled:cursor-not-allowed'

  const sizes = {
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  }

  const variants = {
    primary: 'bg-brand-blue text-white hover:bg-blue-700 shadow-sm hover:shadow-glow-blue',
    ghost: 'bg-transparent text-white border border-white/25 hover:bg-white/10 hover:border-white/50',
    'ghost-theme':
      'bg-transparent text-brand-navy border border-brand-navy/20 hover:bg-light-surface hover:border-brand-navy/40 dark:text-white dark:border-white/20 dark:hover:bg-white/10 dark:hover:border-white/40',
    'ghost-blue':
      'bg-transparent text-brand-blue border border-brand-blue hover:bg-brand-blue hover:text-white',
  }

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`

  const motionProps = disabled
    ? {}
    : {
        whileHover: { y: -1.5 },
        whileTap: { scale: 0.97 },
        transition: { type: 'spring', stiffness: 420, damping: 28 },
      }

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          size={16}
          strokeWidth={2}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  )

  if (to) {
    return (
      <MotionLink to={to} onClick={onClick} className={cls} {...motionProps}>
        {content}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a href={href} onClick={onClick} className={cls} {...motionProps}>
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cls}
      {...motionProps}
    >
      {content}
    </motion.button>
  )
}
