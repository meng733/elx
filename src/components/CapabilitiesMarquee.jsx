import { Cloud, MonitorCog, PenTool, Smartphone, Workflow } from 'lucide-react'
import { useLanguage } from '../context/language'

const capabilityIcons = [MonitorCog, Smartphone, PenTool, Workflow, Cloud]

export default function CapabilitiesMarquee() {
  const { t } = useLanguage()
  const items = t.hero.strip.map((label, idx) => ({
    label,
    Icon: capabilityIcons[idx] || MonitorCog,
    accent: idx % 2 === 0 ? 'blue' : 'orange',
  }))

  // Duplicate track for seamless infinite right-to-left loop
  const track = [...items, ...items, ...items, ...items]

  return (
    <section
      aria-label="Digital capabilities"
      className="relative w-full overflow-hidden bg-light-surface/90 dark:bg-dark-surface/80 border-y border-gray-200/80 dark:border-white/10 py-3.5 transition-colors duration-300"
    >
      {/* Subtle edge fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r from-light-surface dark:from-dark-surface to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l from-light-surface dark:from-dark-surface to-transparent"
        aria-hidden="true"
      />

      <div className="animate-elx-marquee items-center gap-4 sm:gap-6">
        {track.map((item, idx) => {
          const { Icon, label, accent } = item
          const isOrange = accent === 'orange'
          const isDuplicate = idx >= items.length

          return (
            <div
              key={`${label}-${idx}`}
              aria-hidden={isDuplicate}
              className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-light-bg dark:bg-dark-bg/70 border border-gray-200/80 dark:border-white/10 shadow-sm flex-shrink-0"
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                  isOrange
                    ? 'bg-brand-orange/10 text-brand-orange'
                    : 'bg-brand-blue/10 text-brand-blue'
                }`}
              >
                <Icon size={15} strokeWidth={1.85} />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-brand-navy dark:text-gray-200 whitespace-nowrap">
                {label}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
