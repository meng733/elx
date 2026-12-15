import { motion } from 'framer-motion'
import { Cloud, Code2, PenTool, Smartphone } from 'lucide-react'
import { useLanguage } from '../context/language'

const C = {
  navy: '#102A43',
  blue: '#2563EB',
  blueLight: '#60A5FA',
  orange: '#F97316',
  darkBg: '#0B1220',
  darkSurface: '#142238',
}

function IsoCube({ cx, cy, size = 88 }) {
  const h = size
  const w = size
  const depth = size * 0.55

  const top = [
    [cx, cy - depth],
    [cx + w / 2, cy],
    [cx, cy + depth],
    [cx - w / 2, cy],
  ]

  const left = [
    [cx - w / 2, cy],
    [cx, cy + depth],
    [cx, cy + depth + h],
    [cx - w / 2, cy + h],
  ]

  const right = [
    [cx, cy + depth],
    [cx + w / 2, cy],
    [cx + w / 2, cy + h],
    [cx, cy + depth + h],
  ]

  const pts = (arr) => arr.map((p) => p.join(',')).join(' ')

  const topGridLines = []
  for (let i = 1; i <= 3; i++) {
    const t = i / 4
    const a = [cx - w / 2 + (w / 2) * t * 0.5, cy - depth + depth * 2 * t]
    const b = [cx + w / 2 - (w / 2) * t * 0.5, cy - depth + depth * 2 * t]
    topGridLines.push({ a, b })
  }

  const topVGridLines = []
  for (let i = 1; i <= 3; i++) {
    const t = i / 4
    const a = [cx - w / 2 + w * t - depth * 0.5 * t, cy - depth + depth * t * 0.5]
    const b = [cx - w / 2 + w * t + depth * 0.5 * (1 - t), cy + depth - depth * (1 - t) * 0.5]
    topVGridLines.push({ a, b })
  }

  return (
    <g>
      <defs>
        <filter id="cubeGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="cubeGlow2" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="16" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
          </feMerge>
        </filter>
        <linearGradient id="topFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#2563EB" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="leftFace" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#0B1220" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id="rightFace" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#102A43" stopOpacity="0.96" />
        </linearGradient>
        <radialGradient id="cubeBloom" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.42" />
          <stop offset="65%" stopColor="#102A43" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#102A43" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse
        cx={cx}
        cy={cy + depth + h / 2}
        rx={w * 1.1}
        ry={(depth + h) * 0.75}
        fill="url(#cubeBloom)"
        filter="url(#cubeGlow2)"
      />

      <polygon points={pts(right)} fill="url(#rightFace)" stroke="#60A5FA" strokeWidth="0.6" strokeOpacity="0.45" />
      <polygon points={pts(left)} fill="url(#leftFace)" stroke="#60A5FA" strokeWidth="0.6" strokeOpacity="0.45" />
      <polygon
        points={pts(top)}
        fill="url(#topFace)"
        stroke="#93C5FD"
        strokeWidth="0.8"
        strokeOpacity="0.7"
        filter="url(#cubeGlow)"
      />

      {topGridLines.map(({ a, b }, i) => (
        <line
          key={`tg${i}`}
          x1={a[0]}
          y1={a[1]}
          x2={b[0]}
          y2={b[1]}
          stroke="#BFDBFE"
          strokeWidth="0.45"
          strokeOpacity="0.35"
        />
      ))}
      {topVGridLines.map(({ a, b }, i) => (
        <line
          key={`tvg${i}`}
          x1={a[0]}
          y1={a[1]}
          x2={b[0]}
          y2={b[1]}
          stroke="#BFDBFE"
          strokeWidth="0.45"
          strokeOpacity="0.25"
        />
      ))}

      <polygon points={pts(top)} fill="none" stroke="white" strokeWidth="1" strokeOpacity="0.25" />
    </g>
  )
}

function PlatformRings({ cx, cy }) {
  const platforms = [
    { rx: 128, ry: 27, yOff: 0, stroke: C.orange, opacity: 0.72 },
    { rx: 94, ry: 20, yOff: -9, stroke: C.blueLight, opacity: 0.65 },
    { rx: 62, ry: 13, yOff: -17, stroke: C.blue, opacity: 0.85 },
  ]

  return (
    <g>
      <defs>
        <filter id="ringBlur" x="-30%" y="-80%" width="160%" height="360%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>
      {platforms.map(({ rx, ry, yOff, stroke, opacity }, i) => (
        <g key={i}>
          <ellipse
            cx={cx}
            cy={cy + yOff}
            rx={rx}
            ry={ry}
            fill="none"
            stroke={stroke}
            strokeWidth="3.5"
            strokeOpacity={opacity * 0.35}
            filter="url(#ringBlur)"
          />
          <ellipse
            cx={cx}
            cy={cy + yOff}
            rx={rx}
            ry={ry}
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
            strokeOpacity={opacity}
          />
        </g>
      ))}
    </g>
  )
}

function SideArcs({ w, h }) {
  return (
    <g>
      <defs>
        <filter id="dotGlow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse
        cx={w * 0.05}
        cy={h * 0.52}
        rx={w * 0.3}
        ry={h * 0.62}
        fill="none"
        stroke={C.orange}
        strokeWidth="1.1"
        strokeOpacity="0.4"
        strokeDasharray="3 5"
      />
      {[
        { cx: w * 0.18, cy: h * 0.18 },
        { cx: w * 0.28, cy: h * 0.5 },
        { cx: w * 0.14, cy: h * 0.8 },
      ].map((p, i) => (
        <g key={`ld${i}`} filter="url(#dotGlow)">
          <circle cx={p.cx} cy={p.cy} r={5.5} fill={C.orange} opacity={0.25} />
          <circle cx={p.cx} cy={p.cy} r={3} fill={C.orange} opacity={0.9} />
        </g>
      ))}

      <ellipse
        cx={w * 0.95}
        cy={h * 0.5}
        rx={w * 0.3}
        ry={h * 0.62}
        fill="none"
        stroke={C.blueLight}
        strokeWidth="1.1"
        strokeOpacity="0.4"
        strokeDasharray="3 5"
      />
      {[
        { cx: w * 0.78, cy: h * 0.22, col: C.blueLight },
        { cx: w * 0.72, cy: h * 0.52, col: C.blue },
        { cx: w * 0.82, cy: h * 0.78, col: C.orange },
      ].map((p, i) => (
        <g key={`rd${i}`} filter="url(#dotGlow)">
          <circle cx={p.cx} cy={p.cy} r={5.5} fill={p.col} opacity={0.25} />
          <circle cx={p.cx} cy={p.cy} r={3} fill={p.col} opacity={0.9} />
        </g>
      ))}
    </g>
  )
}

function DashLine({ x1, y1, x2, y2, color }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth="1.1"
      strokeOpacity="0.45"
      strokeDasharray="3 5"
    />
  )
}

export default function TechEcosystem() {
  const { t } = useLanguage()
  const W = 600
  const H = 420
  const CX = W / 2
  const CY = H * 0.38
  const PX = CX
  const PY = CY + 108
  const CW = 114
  const CH = 96

  const cards = [
    {
      id: 'web',
      x: CX - 234,
      y: CY - 82,
      label: t.techEcosystem.cards.web,
      Icon: Code2,
      color: C.blueLight,
      lx: CX - 234 + CW,
      ly: CY - 82 + CH / 2,
      floatOffset: -5,
      delay: 0,
    },
    {
      id: 'mobile',
      x: CX + 120,
      y: CY - 85,
      label: t.techEcosystem.cards.mobile,
      Icon: Smartphone,
      color: C.orange,
      lx: CX + 120,
      ly: CY - 85 + CH / 2,
      floatOffset: 5,
      delay: 0.4,
    },
    {
      id: 'uiux',
      x: CX - 236,
      y: CY + 62,
      label: t.techEcosystem.cards.uiux,
      Icon: PenTool,
      color: C.orange,
      lx: CX - 236 + CW,
      ly: CY + 62 + CH / 2,
      floatOffset: 4,
      delay: 0.8,
    },
    {
      id: 'cloud',
      x: CX + 118,
      y: CY + 56,
      label: t.techEcosystem.cards.cloud,
      Icon: Cloud,
      color: C.blueLight,
      lx: CX + 118,
      ly: CY + 56 + CH / 2,
      floatOffset: -4,
      delay: 1.2,
    },
  ]

  return (
    <div
      className="relative w-full flex items-center justify-center select-none rounded-2xl overflow-hidden shadow-elevated dark:shadow-elevated-dark border border-brand-navy/10 dark:border-white/10"
      style={{ maxWidth: W, margin: '0 auto' }}
      aria-label={t.techEcosystem.ariaLabel}
    >
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }} aria-hidden="true">
        <defs>
          <radialGradient id="elxBgGlow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor={C.darkSurface} stopOpacity="1" />
            <stop offset="100%" stopColor={C.darkBg} stopOpacity="1" />
          </radialGradient>
          <radialGradient id="elxCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={C.blue} stopOpacity="0.26" />
            <stop offset="100%" stopColor={C.blue} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width={W} height={H} fill="url(#elxBgGlow)" rx="16" />
        <ellipse cx={CX} cy={PY} rx={200} ry={110} fill="url(#elxCenterGlow)" />

        <SideArcs w={W} h={H} />

        {cards.map((c) => (
          <DashLine key={`line-${c.id}`} x1={c.lx} y1={c.ly} x2={CX} y2={CY + 44} color={c.color} />
        ))}

        <PlatformRings cx={PX} cy={PY} />

        <motion.g
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <IsoCube cx={CX} cy={CY} size={90} />
        </motion.g>
      </svg>

      {/* Glass cards overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {cards.map((c) => {
          const xPct = (c.x / W) * 100
          const yPct = (c.y / H) * 100
          const wPct = (CW / W) * 100
          const hPct = (CH / H) * 100
          return (
            <motion.div
              key={c.id}
              aria-label={c.label}
              role="img"
              animate={{ y: [0, c.floatOffset, 0] }}
              transition={{ duration: 5, delay: c.delay, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                left: `${xPct}%`,
                top: `${yPct}%`,
                width: `${wPct}%`,
                paddingBottom: `${hPct}%`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(20, 34, 56, 0.72)',
                  border: `1px solid ${c.color}55`,
                  borderRadius: 12,
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  boxShadow: `0 6px 22px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.08)`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: `${c.color}1E`,
                    border: `1px solid ${c.color}55`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <c.Icon size={18} color={c.color} strokeWidth={1.8} />
                </div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.85)',
                    letterSpacing: 0.3,
                    textAlign: 'center',
                    fontFamily: 'Inter, sans-serif',
                    lineHeight: 1.25,
                    paddingInline: 4,
                  }}
                >
                  {c.label}
                </span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
