import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { HapticButton } from '../components/HapticButton'
import { triggerVibration } from '../services/haptics'
import {
  playCapsuleCrackSnap,
  playCapsulePop,
  playWalletSave,
} from '../services/soundEffects'
import { useGame } from '../store/GameContext'
import { FestiveBurst } from '../components/FestiveBurst'
import { SnowflakeDot } from '../components/HolidayAccents'
import {
  CapsuleBottomBowl,
  CapsuleSplitTop,
  PatternedCapsuleClosed,
  RibbonBowCrest,
} from '../components/illustrations/CapsuleArt'

export function RevealScreen() {
  const {
    progress,
    pendingCoupon,
    crackPendingCapsule,
    savePendingCapsuleToWallet,
    setActiveScreen,
  } = useGame()

  const [isCracking, setIsCracking] = useState(false)
  const crackTimerRef = useRef<number | null>(null)

  useEffect(() => {
    setIsCracking(false)
    return () => {
      if (crackTimerRef.current !== null) {
        window.clearTimeout(crackTimerRef.current)
      }
    }
  }, [pendingCoupon?.id])

  if (!pendingCoupon) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
        <p className="font-display text-lg text-ink">No capsule to open right now.</p>
        <button
          type="button"
          onClick={() => setActiveScreen('machine')}
          className="stationery-pill py-2.5 px-5 rounded-full bg-paper-warm text-sm font-semibold text-ink"
        >
          Back to Machine
        </button>
      </div>
    )
  }

  const handleTapCapsule = () => {
    if (isCracking) return
    setIsCracking(true)
    playCapsuleCrackSnap()
    crackTimerRef.current = window.setTimeout(() => {
      setIsCracking(false)
      playCapsulePop()
      triggerVibration('capsulePop')
      crackPendingCapsule()
    }, 260)
  }

  // Stage 3A: Closed patterned capsule hovering & wiggling until she cracks it open
  if (!progress.pendingCapsuleCracked) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center py-4 space-y-5 relative">
        {/* Ambient drifting snowflakes & gold sparkles */}
        <div
          aria-hidden="true"
          className="flex items-center gap-8 text-gold opacity-85"
        >
          <SnowflakeDot className="w-4 h-4" />
          <span className="text-sm">✦</span>
          <SnowflakeDot className="w-5 h-5" />
          <span className="text-xs">✦</span>
          <SnowflakeDot className="w-4 h-4" />
        </div>

        <HapticButton
          id="btn-crack-capsule"
          haptic="capsuleCrack"
          disabled={isCracking}
          onClick={handleTapCapsule}
          whileHover={!isCracking ? { scale: 1.04 } : undefined}
          whileTap={{ scale: 0.91 }}
          animate={
            isCracking
              ? {
                  scale: [1, 1.12, 0.9, 1.16],
                  rotate: [0, -9, 9, -6],
                }
              : {
                  y: [0, -6, 0],
                  rotate: [0, -4, 4, -2, 0],
                }
          }
          transition={
            isCracking
              ? { duration: 0.25, ease: 'easeOut' }
              : { duration: 2.2, repeat: Infinity, repeatDelay: 0.4, ease: 'easeInOut' }
          }
          aria-label="Tap to crack open capsule"
          className="relative p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry inline-flex items-center justify-center"
        >
          <PatternedCapsuleClosed
            style={pendingCoupon.capsuleStyle}
            cracking={isCracking}
            className="w-48 h-48 drop-shadow-[0_12px_20px_rgba(46,42,39,0.16)]"
          />
        </HapticButton>

        <div className="space-y-1.5">
          <h1 className="font-display text-[25px] leading-snug font-semibold text-ink">
            You got a capsule!
          </h1>
          <p className="text-sm text-ink-muted">
            {isCracking ? 'Cracking open...' : 'Tap to crack it open'}
          </p>
        </div>
      </div>
    )
  }

  // Stage 3B: Cracked top halves + tilted bow-topped scalloped ticket + bottom bowl
  return (
    <div className="flex-1 flex flex-col justify-between items-center text-center py-2 gap-3 relative">
      <FestiveBurst variant="capsule" />

      {/* Splitting top halves & burst sparkles */}
      <CapsuleSplitTop style={pendingCoupon.capsuleStyle} />

      {/* Bow-topped scalloped date coupon ticket */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72, y: 28, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: -1.8 }}
        transition={{ type: 'spring', stiffness: 250, damping: 18, delay: 0.06 }}
        className="w-full max-w-[310px] relative"
      >
        <RibbonBowCrest />

        <div className="relative rounded-[20px] bg-paper border-[2px] border-ink/75 px-6 py-6 shadow-[0_14px_28px_-14px_rgba(46,42,39,0.3)]">
          {/* Decorative ticket side notches */}
          <span
            aria-hidden="true"
            className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-paper border-r-[2px] border-ink/75"
          />
          <span
            aria-hidden="true"
            className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-paper border-l-[2px] border-ink/75"
          />
          {/* Fine dashed inner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-[14px] border border-dashed border-gold"
          />

          <p className="relative z-10 text-[11px] uppercase tracking-[0.2em] font-bold text-cranberry mb-1.5">
            {pendingCoupon.eyebrow}
          </p>

          <h1 className="relative z-10 font-display text-[26px] leading-tight font-bold text-ink mb-2">
            {pendingCoupon.title}{' '}
            <span aria-hidden="true" className="inline-block align-baseline text-2xl">
              {pendingCoupon.emoji}
            </span>
          </h1>

          <p className="relative z-10 text-xs text-ink-muted leading-relaxed">
            {pendingCoupon.description}
          </p>
        </div>
      </motion.div>

      {/* Resting bottom capsule bowl */}
      <div className="relative flex items-center justify-center gap-4">
        <SnowflakeDot className="w-4 h-4 opacity-70" />
        <CapsuleBottomBowl style={pendingCoupon.capsuleStyle} />
        <SnowflakeDot className="w-4 h-4 opacity-70" />
      </div>

      {/* Save to Wallet CTA */}
      <HapticButton
        id="btn-save-to-wallet"
        haptic="walletSave"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.22, duration: 0.28 }}
        onClick={() => {
          playWalletSave()
          savePendingCapsuleToWallet()
        }}
        className="stationery-pill w-full py-3.5 px-6 rounded-full bg-evergreen text-paper text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-evergreen-deep"
      >
        <span>Save to Wallet</span>
        <Download className="w-4 h-4" />
      </HapticButton>
    </div>
  )
}
