export default function SectionEyebrow({ children, className = '' }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-brand-blue mb-3 ${className}`}
    >
      <span className="w-4 h-0.5 rounded-full bg-brand-orange inline-block" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
