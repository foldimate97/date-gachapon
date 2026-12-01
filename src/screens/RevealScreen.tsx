import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { useGame } from '../store/GameContext'
import {
  CapsuleEmblem,
  HollySprig,
  SnowflakeDot,
} from '../components/HolidayAccents'

export function RevealScreen() {
  const {
    progress,
    pendingCoupon,
    crackPendingCapsule,
    savePendingCapsuleToWallet,
    setActiveScreen,
  } = useGame()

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

  // Stage 3A: Closed capsule waiting to be tapped/cracked open
  if (!progress.pendingCapsuleCracked) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center py-6 space-y-6">
        <div className="flex items-center gap-5 opacity-80">
          <SnowflakeDot className="w-4 h-4" />
          <SnowflakeDot className="w-5 h-5" />
          <SnowflakeDot className="w-4 h-4" />
        </div>

        <motion.button
          type="button"
          id="btn-crack-capsule"
          onClick={crackPendingCapsule}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92, rotate: -6 }}
          animate={{ rotate: [0, -3, 3, -2, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.9 }}
          aria-label="Tap to crack open capsule"
          className="relative p-6 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry cursor-pointer"
        >
          <CapsuleEmblem
            style={pendingCoupon.capsuleStyle}
            className="w-36 h-36 drop-shadow-[0_14px_22px_rgba(46,42,39,0.2)]"
          />
        </motion.button>

        <div className="space-y-1.5">
          <h1 className="font-display text-[24px] font-semibold text-ink">
            You got a capsule!
          </h1>
          <p className="text-sm text-ink-muted">Tap the capsule to crack it open</p>
        </div>
      </div>
    )
  }

  // Stage 3B: Cracked open -> prize ticket reveal + Save to Wallet
  return (
    <div className="flex-1 flex flex-col justify-between items-center text-center py-4 gap-5">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-muted font-semibold">
        <SnowflakeDot className="w-4 h-4" />
        <span>Capsule Opened</span>
        <SnowflakeDot className="w-4 h-4" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="w-full space-y-4"
      >
        <div className="relative stationery-card rounded-[24px] px-6 py-7 border-2 border-dashed border-gold bg-paper">
          <div className="flex items-center justify-center gap-2 mb-3">
            <HollySprig className="w-6 h-6" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-cranberry">
              {pendingCoupon.eyebrow}
            </span>
            <HollySprig className="w-6 h-6" flip />
          </div>

          <p className="text-3xl mb-2" aria-hidden="true">
            {pendingCoupon.emoji}
          </p>

          <h1 className="font-display text-[26px] leading-tight font-bold text-ink mb-2">
            {pendingCoupon.title}
          </h1>

          <p className="text-sm text-ink-muted leading-relaxed">
            {pendingCoupon.description}
          </p>
        </div>
      </motion.div>

      <button
        type="button"
        id="btn-save-to-wallet"
        onClick={savePendingCapsuleToWallet}
        className="stationery-pill w-full py-3.5 px-6 rounded-full bg-evergreen text-paper text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-evergreen-deep"
      >
        <span>Save to Wallet</span>
        <Download className="w-4 h-4" />
      </button>
    </div>
  )
}
