import type { CapsuleStyle } from '../types/game'

export function HollySprig({
  className = 'w-6 h-6',
  flip = false,
}: {
  className?: string
  flip?: boolean
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M17 19C12 14 7 13 4 16C7 19 8 23 5 26C10 26 14 23 17 19Z"
        fill="#5E7A65"
        stroke="#2E2A27"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M18 18C22 12 24 7 21 4C18 7 14 8 11 5C11 10 14 14 18 18Z"
        fill="#728F78"
        stroke="#2E2A27"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="2.7" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.2" />
      <circle cx="25" cy="17" r="2.3" fill="#B44B48" stroke="#2E2A27" strokeWidth="1.2" />
      <circle cx="24" cy="22.5" r="2.1" fill="#C95F5B" stroke="#2E2A27" strokeWidth="1.2" />
    </svg>
  )
}

export function SnowflakeDot({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2V22M2 12H22M5 5L19 19M19 5L5 19"
        stroke="#9DB5C2"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2" fill="#FAF6EF" stroke="#9DB5C2" strokeWidth="1.3" />
    </svg>
  )
}

export function GoldCoinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
      <circle cx="14" cy="14" r="11.5" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.6" />
      <circle cx="14" cy="14" r="8" fill="#D5B268" stroke="#8C6B2D" strokeWidth="1.1" />
      <path
        d="M14 9.5L15.1 12.6L18.3 13.7L15.1 14.8L14 18L12.9 14.8L9.7 13.7L12.9 12.6L14 9.5Z"
        fill="#FAF6EF"
      />
    </svg>
  )
}

const CAPSULE_PALETTE: Record<
  CapsuleStyle,
  { top: string; band: string; bottom: string }
> = {
  'cranberry-stripe': { top: '#B44B48', band: '#FAF6EF', bottom: '#5E7A65' },
  'evergreen-dots': { top: '#5E7A65', band: '#EBD8AE', bottom: '#B44B48' },
  'gold-ribbon': { top: '#C9A45C', band: '#FAF6EF', bottom: '#B44B48' },
  'blush-stripe': { top: '#DFBAC6', band: '#FAF6EF', bottom: '#C9A45C' },
  'frost-star': { top: '#9DB5C2', band: '#FAF6EF', bottom: '#5E7A65' },
}

export function CapsuleEmblem({
  style = 'cranberry-stripe',
  className = 'w-12 h-12',
}: {
  style?: CapsuleStyle
  className?: string
}) {
  const colors = CAPSULE_PALETTE[style]
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="25" fill={colors.bottom} />
      <path d="M7.3 29.5A25 25 0 0 1 56.7 29.5H7.3Z" fill={colors.top} />
      <rect x="7" y="28.5" width="50" height="7" fill={colors.band} stroke="#2E2A27" strokeWidth="2" />
      <circle cx="32" cy="32" r="25" stroke="#2E2A27" strokeWidth="2.4" />
      <circle cx="22" cy="19" r="3" fill="#FAF6EF" opacity="0.65" />
    </svg>
  )
}

export function WaxSealIcon({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 6C37 6 40 9 45 10C50 11 55 15 56 21C57 26 59 30 57 36C55 41 53 47 48 51C43 55 38 58 32 57C26 58 20 55 15 51C10 47 8 41 7 35C6 29 8 24 10 19C12 13 17 10 22 9C26 8 28 6 32 6Z"
        fill="#B44B48"
        stroke="#2E2A27"
        strokeWidth="2"
      />
      <circle cx="32" cy="32" r="18" fill="#A13E3B" stroke="#7E2F2D" strokeWidth="1.4" />
      <path
        d="M32 39.5C32 39.5 23.5 34.4 23.5 28.8C23.5 26 25.7 24 28.2 24C29.9 24 31.3 24.9 32 26.3C32.7 24.9 34.1 24 35.8 24C38.3 24 40.5 26 40.5 28.8C40.5 34.4 32 39.5 32 39.5Z"
        fill="#EEDEB9"
        stroke="#7E2F2D"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}
