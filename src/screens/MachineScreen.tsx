import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { HapticButton } from '../components/HapticButton'
import { triggerVibration } from '../services/haptics'
import {
  playCoinInsert,
  playCrankAndTumble,
  playFinaleChime,
} from '../services/soundEffects'
import { useGame } from '../store/GameContext'
import { FestiveBurst } from '../components/FestiveBurst'
import {
  GoldCoinIcon,
  HollySprig,
  SnowflakeDot,
} from '../components/HolidayAccents'
import { PatternedCapsuleClosed } from '../components/illustrations/CapsuleArt'
import {
  GachaponMachineSvg,
  type MachineAnimStage,
} from '../components/illustrations/GachaponMachineSvg'
import type { CouponItem } from '../types/game'

export function MachineScreen() {
  const {
    content,
    progress,
    remainingCoupons,
    pendingCoupon,
    canAffordPull,
    allCouponsCollected,
    insertCoinsAndPull,
    setActiveScreen,
  } = useGame()

  const [stage, setStage] = useState<MachineAnimStage>('ready')
  const [droppedCoupon, setDroppedCoupon] = useState<CouponItem | null>(null)
  const timersRef = useRef<number[]>([])
  const playedFinaleRef = useRef(false)

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  useEffect(() => {
    if (allCouponsCollected && stage === 'ready' && !playedFinaleRef.current) {
      playedFinaleRef.current = true
      playFinaleChime()
    } else if (!allCouponsCollected) {
      playedFinaleRef.current = false
    }
  }, [allCouponsCollected, stage])

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
  }

  const coinsPerPull = content.settings.coinsPerPull
  const coinsNeeded = Math.max(0, coinsPerPull - progress.coins)

  const handleInsertCoins = () => {
    if (!canAffordPull || stage !== 'ready') return
    playCoinInsert()
    triggerVibration('coinInsert')
    setStage('inserting')
    schedule(() => {
      setStage('coins-inserted')
    }, 640)
  }

  const handleTurnCrank = () => {
    if (stage !== 'coins-inserted') return
    const pulled = insertCoinsAndPull()
    if (!pulled) {
      setStage('ready')
      return
    }
    playCrankAndTumble()
    triggerVibration('crank')
    setDroppedCoupon(pulled)
    setStage('shuffling')

    // Tumble capsules in globe -> drop won capsule visibly into chute -> open Screen 3
    schedule(() => {
      triggerVibration('capsuleCrack')
      setStage('dropped')
    }, 1250)

    schedule(() => {
      setStage('ready')
      setDroppedCoupon(null)
      setActiveScreen('reveal')
    }, 1900)
  }

  // If user returned to Machine while an unopened capsule is waiting (and not mid-animation)
  if (pendingCoupon && stage === 'ready') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-5 py-4">
        <motion.div
          animate={{ rotate: [-3, 3, -3], y: [0, -4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <PatternedCapsuleClosed
            style={pendingCoupon.capsuleStyle}
            className="w-36 h-36"
          />
        </motion.div>
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl font-semibold text-ink">
            A Capsule Is Waiting!
          </h1>
          <p className="text-sm text-ink-muted max-w-[260px]">
            Your surprise dropped from the chute and is ready to be cracked open.
          </p>
        </div>
        <button
          type="button"
          id="btn-resume-pending-capsule"
          onClick={() => setActiveScreen('reveal')}
          className="stationery-pill py-3 px-6 rounded-full bg-cranberry text-paper text-sm font-semibold inline-flex items-center gap-2 hover:bg-cranberry-deep"
        >
          <span>Open Your Capsule</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    )
  }

  // Emptied-globe celebration state once all coupons are collected
  if (allCouponsCollected && stage === 'ready') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center py-4 gap-4 relative">
        <FestiveBurst variant="finale" />
        <div className="w-44 opacity-85 pointer-events-none">
          <GachaponMachineSvg
            remainingCoupons={[]}
            droppedCapsuleStyle={null}
            stage="ready"
            canTurnCrank={false}
            onCrankClick={() => {}}
          />
        </div>
        <div className="stationery-card rounded-[26px] px-6 py-6 space-y-3 w-full">
          <div className="flex items-center justify-center gap-2">
            <HollySprig className="w-6 h-6" />
            <SnowflakeDot className="w-4 h-4" />
            <HollySprig className="w-6 h-6" flip />
          </div>
          <h1 className="font-display text-2xl font-semibold text-ink">
            {content.meta.allCollectedTitle}
          </h1>
          <p className="text-sm text-ink-muted leading-relaxed">
            {content.meta.allCollectedBody}
          </p>
          <button
            type="button"
            id="btn-empty-machine-to-wallet"
            onClick={() => setActiveScreen('wallet')}
            className="stationery-pill w-full py-3 px-5 rounded-full bg-evergreen text-paper text-sm font-semibold hover:bg-evergreen-deep"
          >
            Open My Holiday Wallet
          </button>
        </div>
      </div>
    )
  }

  // Keep the pulled capsule tumbling inside the dome until it drops visibly into the chute
  const globeCoupons =
    stage === 'shuffling' && droppedCoupon
      ? [droppedCoupon, ...remainingCoupons]
      : remainingCoupons

  const remainingDisplayCount =
    stage === 'shuffling' && droppedCoupon
      ? remainingCoupons.length + 1
      : remainingCoupons.length

  return (
    <div className="flex-1 flex flex-col justify-between gap-2 relative">
      {/* Subtle corner festive accents */}
      <HollySprig className="w-6 h-6 absolute top-0 left-0 opacity-85 pointer-events-none" />
      <SnowflakeDot className="w-4 h-4 absolute top-1 right-1 opacity-75 pointer-events-none" />

      <div className="text-center space-y-0.5 pt-0.5">
        <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-semibold">
          {remainingDisplayCount} of {content.coupons.length} Capsules Inside
        </p>
        <h1 className="font-display text-[23px] font-semibold text-ink">
          Holiday Capsule Machine
        </h1>
      </div>

      {/* Layered bespoke illustrated SVG Gachapon Machine */}
      <div className="my-auto py-1">
        <GachaponMachineSvg
          remainingCoupons={globeCoupons}
          droppedCapsuleStyle={droppedCoupon?.capsuleStyle ?? null}
          stage={stage}
          canTurnCrank={stage === 'coins-inserted'}
          onCrankClick={handleTurnCrank}
        />
      </div>

      {/* Stage-driven action footer */}
      <div className="space-y-1.5">
        {stage === 'inserting' && (
          <div className="py-3 px-4 rounded-full bg-gold-soft/75 border border-gold text-center text-sm font-semibold text-ink inline-flex items-center justify-center gap-2 w-full">
            <GoldCoinIcon className="w-4 h-4 animate-bounce" />
            <span>Dropping coins into the slot...</span>
          </div>
        )}

        {stage === 'shuffling' && (
          <div className="py-3 px-4 rounded-full bg-paper-warm border border-ink/15 text-center text-sm font-semibold text-ink inline-flex items-center justify-center gap-2 w-full">
            <Sparkles className="w-4 h-4 text-gold animate-pulse" />
            <span>Shuffling your surprise...</span>
          </div>
        )}

        {stage === 'dropped' && (
          <div className="py-3 px-4 rounded-full bg-evergreen-soft/75 border border-evergreen/40 text-center text-sm font-semibold text-evergreen-deep inline-flex items-center justify-center gap-2 w-full">
            <span>Click! Crank! A capsule dropped!</span>
          </div>
        )}

        {stage === 'coins-inserted' && (
          <div className="space-y-1.5">
            <HapticButton
              id="btn-crank-cta"
              haptic="crank"
              onClick={handleTurnCrank}
              className="stationery-pill w-full py-3 px-5 rounded-full bg-cranberry text-paper text-sm font-semibold hover:bg-cranberry-deep flex items-center justify-center"
            >
              Turn the Crank!
            </HapticButton>
            <p className="text-center text-[11px] text-ink-muted">
              Tap the crank handle or button to shuffle &amp; drop
            </p>
          </div>
        )}

        {stage === 'ready' && canAffordPull && (
          <HapticButton
            id="btn-insert-coins"
            haptic="coinInsert"
            onClick={handleInsertCoins}
            className="stationery-pill w-full py-3 px-5 rounded-full bg-evergreen text-paper text-sm font-semibold hover:bg-evergreen-deep inline-flex items-center justify-center gap-2"
          >
            <GoldCoinIcon className="w-4 h-4" />
            <span>Insert {coinsPerPull} Coins</span>
          </HapticButton>
        )}

        {stage === 'ready' && !canAffordPull && (
          <button
            type="button"
            id="btn-need-more-coins"
            onClick={() => setActiveScreen('quiz')}
            className="stationery-pill w-full py-3 px-5 rounded-full bg-paper-warm text-ink text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-gold-soft/50"
          >
            <span>
              Earn {coinsNeeded} more {coinsNeeded === 1 ? 'coin' : 'coins'} in Quiz
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
