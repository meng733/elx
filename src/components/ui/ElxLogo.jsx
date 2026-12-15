/**
 * ElxLogo — crisp geometric symbol + wordmark identity for elx.
 * tone: 'auto' (adapts to light/dark theme) | 'light' (for dark surfaces)
 */
export default function ElxLogo({ tone = 'auto', size = 'md' }) {
  const iconSize = size === 'sm' ? 28 : 32
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl'
  const textColor =
    tone === 'light'
      ? 'text-white'
      : 'text-brand-navy dark:text-white'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        <rect width="36" height="36" rx="9" fill="#102A43" />
        <rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="34.5"
          rx="8.25"
          stroke="white"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
        {/* Stylized interlocking geometric 'x' / precision nodes */}
        <path
          d="M10.5 11.5L17.2 18L10.5 24.5"
          stroke="#2563EB"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 11.5L18.8 18L25.5 24.5"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="18" r="2.2" fill="#F97316" />
      </svg>
      <span className={`${textSize} font-extrabold tracking-tight leading-none ${textColor}`}>
        el<span className="text-brand-blue">x</span>
      </span>
    </span>
  )
}
