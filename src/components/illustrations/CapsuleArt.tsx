import { motion } from 'framer-motion'
import type { CapsuleStyle } from '../../types/game'
import { HollySprig, SnowflakeDot } from '../HolidayAccents'

const CAPSULE_COLORS: Record<
  CapsuleStyle,
  { top: string; stripe: string; bottom: string; accent: string }
> = {
  'cranberry-stripe': {
    top: '#B44B48',
    stripe: '#FAF6EF',
    bottom: '#5E7A65',
    accent: '#EBD8AE',
  },
  'evergreen-dots': {
    top: '#5E7A65',
    stripe: '#EBD8AE',
    bottom: '#B44B48',
    accent: '#FAF6EF',
  },
  'gold-ribbon': {
    top: '#C9A45C',
    stripe: '#FAF6EF',
    bottom: '#B44B48',
    accent: '#EBD8AE',
  },
  'blush-stripe': {
    top: '#E0BCC8',
    stripe: '#FAF6EF',
    bottom: '#C9A45C',
    accent: '#B44B48',
  },
  'frost-star': {
    top: '#9DB5C2',
    stripe: '#FAF6EF',
    bottom: '#5E7A65',
    accent: '#EBD8AE',
  },
}

export function PatternedCapsuleClosed({
  style = 'cranberry-stripe',
  cracking = false,
  className = 'w-44 h-44',
}: {
  style?: CapsuleStyle
  cracking?: boolean
  className?: string
}) {
  const c = CAPSULE_COLORS[style]
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="90" cy="164" rx="46" ry="8" fill="#2E2A27" opacity="0.1" />

      {/* Playful hand-drawn wiggle arcs */}
      <path
        d="M22 68C18 82 18 96 24 110"
        stroke="#2E2A27"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M14 78C11 86 11 94 15 102"
        stroke="#2E2A27"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M158 68C162 82 162 96 156 110"
        stroke="#2E2A27"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Capsule sphere clipped */}
      <defs>
        <clipPath id={`cap-clip-${style}`}>
          <circle cx="90" cy="88" r="58" />
        </clipPath>
        <radialGradient id={`cap-seam-glow-${style}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#EBD8AE" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#C9A45C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g clipPath={`url(#cap-clip-${style})`}>
        {/* Bottom dome */}
        <rect x="30" y="88" width="120" height="62" fill={c.bottom} />
        {/* Top dome */}
        <rect x="30" y="28" width="120" height="60" fill={c.top} />
        {/* Decorative top curved ribbon band */}
        <path
          d="M28 56Q90 42 152 56L152 68Q90 54 28 68Z"
          fill={c.accent}
          opacity="0.92"
        />
        {/* Decorative center cream band with tiny dots */}
        <rect
          x="28"
          y="78"
          width="124"
          height="20"
          fill={c.stripe}
          stroke="#2E2A27"
          strokeWidth="2"
        />
        {[52, 71, 90, 109, 128].map((x) => (
          <circle key={x} cx={x} cy="88" r="2.8" fill={c.top} />
        ))}
        {/* Decorative bottom stripe */}
        <path
          d="M28 114Q90 126 152 114L152 126Q90 138 28 126Z"
          fill={c.accent}
          opacity="0.88"
        />
        {/* Soft glossy highlight */}
        <ellipse
          cx="66"
          cy="56"
          rx="12"
          ry="6"
          transform="rotate(-28 66 56)"
          fill="#FFFFFF"
          opacity="0.45"
        />

        {/* Warm golden light swelling inside the capsule seam during dramatic opening */}
        {cracking && (
          <motion.ellipse
            cx="90"
            cy="88"
            rx="62"
            ry="24"
            fill={`url(#cap-seam-glow-${style})`}
            initial={{ opacity: 0, scaleY: 0.25 }}
            animate={{ opacity: [0, 0.35, 0.72, 0.98], scaleY: [0.25, 0.7, 1.15, 1.45] }}
            transition={{ duration: 1.85, ease: 'easeInOut' }}
            style={{ transformOrigin: '90px 88px' }}
          />
        )}
      </g>

      {/* Outer ink rim */}
      <circle cx="90" cy="88" r="58" stroke="#2E2A27" strokeWidth="2.8" />

      {/* Progressive golden crack seam + leaking light rays & sparkles when tapped */}
      {cracking && (
        <g>
          {/* Soft warm outer glow beneath the jagged crack */}
          <motion.path
            d="M34 88L56 81L74 93L92 80L112 94L129 83L146 88"
            stroke="#EBD8AE"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 0.55, 0.9] }}
            transition={{ duration: 1.5, delay: 0.14, ease: 'easeInOut' }}
          />
          {/* Crisp luminous cream-gold crack core */}
          <motion.path
            d="M34 88L56 81L74 93L92 80L112 94L129 83L146 88"
            stroke="#FFFBF0"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.3 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.14, ease: 'easeInOut' }}
          />

          {/* Subtle golden shimmer rays escaping the seam right before pop */}
          {[
            { d: 'M90 22V10', delay: 0.75 },
            { d: 'M146 52L158 44', delay: 0.95 },
            { d: 'M34 52L22 44', delay: 1.05 },
            { d: 'M154 88H167', delay: 1.2 },
            { d: 'M26 88H13', delay: 1.25 },
            { d: 'M144 126L155 134', delay: 1.35 },
            { d: 'M36 126L25 134', delay: 1.4 },
          ].map((ray, idx) => (
            <motion.path
              key={idx}
              d={ray.d}
              stroke="#C9A45C"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0, 1, 1], opacity: [0, 0.95, 0.75] }}
              transition={{ duration: 0.5, delay: ray.delay, ease: 'easeOut' }}
            />
          ))}
        </g>
      )}
    </svg>
  )
}

export function CapsuleSplitTop({
  style = 'cranberry-stripe',
}: {
  style?: CapsuleStyle
}) {
  const c = CAPSULE_COLORS[style]
  return (
    <div className="relative w-full h-24 flex items-center justify-center pointer-events-none">
      {/* Left cracked top half */}
      <motion.svg
        viewBox="0 0 90 76"
        className="w-20 h-16 -mr-2"
        fill="none"
        initial={{ x: 18, y: 28, rotate: 14, opacity: 0 }}
        animate={{ x: -12, y: -4, rotate: -24, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 155, damping: 16 }}
        aria-hidden="true"
      >
        <path
          d="M12 60A42 42 0 0 1 78 24L52 62L12 60Z"
          fill={c.top}
          stroke="#2E2A27"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M24 38Q48 26 68 32L60 44Q44 38 18 48Z"
          fill={c.stripe}
          opacity="0.92"
        />
        <ellipse cx="38" cy="59" rx="26" ry="7" fill="#EAE0D0" stroke="#2E2A27" strokeWidth="2" />
      </motion.svg>

      {/* Center burst sparkles */}
      <motion.div
        initial={{ scale: 0.25, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.45, ease: 'easeOut' }}
        className="flex flex-col items-center gap-1 mx-1"
      >
        <SnowflakeDot className="w-4 h-4" />
        <span className="text-gold text-base leading-none">✦</span>
      </motion.div>

      {/* Right cracked top half */}
      <motion.svg
        viewBox="0 0 90 76"
        className="w-20 h-16 -ml-2"
        fill="none"
        initial={{ x: -18, y: 28, rotate: -14, opacity: 0 }}
        animate={{ x: 12, y: -2, rotate: 24, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 155, damping: 16 }}
        aria-hidden="true"
      >
        <path
          d="M78 60A42 42 0 0 0 12 24L38 62L78 60Z"
          fill={c.accent}
          stroke="#2E2A27"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M66 38Q42 26 22 32L30 44Q46 38 72 48Z"
          fill={c.top}
          opacity="0.88"
        />
        <ellipse cx="52" cy="59" rx="26" ry="7" fill="#EAE0D0" stroke="#2E2A27" strokeWidth="2" />
      </motion.svg>
    </div>
  )
}

export function CapsuleBottomBowl({
  style = 'cranberry-stripe',
}: {
  style?: CapsuleStyle
}) {
  const c = CAPSULE_COLORS[style]
  return (
    <motion.svg
      viewBox="0 0 130 72"
      className="w-28 h-16 mx-auto"
      fill="none"
      initial={{ y: -16, scale: 0.88, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 170, damping: 17, delay: 0.08 }}
      aria-hidden="true"
    >
      <ellipse cx="65" cy="64" rx="34" ry="5" fill="#2E2A27" opacity="0.1" />
      {/* Outer bottom bowl */}
      <path
        d="M21 20C21 48 40 62 65 62C90 62 109 48 109 20H21Z"
        fill={c.bottom}
        stroke="#2E2A27"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Decorative band */}
      <path
        d="M26 36Q65 46 104 36L101 46Q65 55 29 46Z"
        fill={c.accent}
        opacity="0.9"
      />
      {[42, 57, 73, 88].map((x) => (
        <circle key={x} cx={x} cy="44" r="2.3" fill={c.top} />
      ))}
      {/* Open inner rim */}
      <ellipse
        cx="65"
        cy="20"
        rx="44"
        ry="10"
        fill="#EDE4D5"
        stroke="#2E2A27"
        strokeWidth="2.4"
      />
      <ellipse cx="65" cy="21" rx="36" ry="6.5" fill="#D9CEBC" />
    </motion.svg>
  )
}

export function RibbonBowCrest() {
  return (
    <div className="flex items-center justify-center -mb-3 relative z-10" aria-hidden="true">
      <HollySprig className="w-6 h-6 -mr-1.5 rotate-[-14deg]" />
      <svg viewBox="0 0 64 38" className="w-12 h-8" fill="none">
        <path
          d="M32 18C22 8 8 6 6 16C5 24 18 26 32 18Z"
          fill="#B44B48"
          stroke="#2E2A27"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M32 18C42 8 56 6 58 16C59 24 46 26 32 18Z"
          fill="#B44B48"
          stroke="#2E2A27"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M28 21L18 35L27 32L31 22Z"
          fill="#9E3E3B"
          stroke="#2E2A27"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M36 21L46 35L37 32L33 22Z"
          fill="#9E3E3B"
          stroke="#2E2A27"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="18" r="5" fill="#C95A56" stroke="#2E2A27" strokeWidth="1.8" />
      </svg>
      <HollySprig className="w-6 h-6 -ml-1.5 rotate-[14deg]" flip />
    </div>
  )
}
