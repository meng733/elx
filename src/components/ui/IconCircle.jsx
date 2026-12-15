/**
 * Circular icon container used for service icons, stat icons, etc.
 * color: tailwind bg color class e.g. 'bg-blue-100'
 * iconColor: tailwind text color class e.g. 'text-brand-blue'
 */
export default function IconCircle({ icon: Icon, bgClass = 'bg-blue-100', iconClass = 'text-brand-blue', size = 48 }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full ${bgClass}`}
      style={{ width: size, height: size }}
    >
      <Icon size={size * 0.45} className={iconClass} />
    </div>
  )
}
