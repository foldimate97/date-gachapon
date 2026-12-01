import { useEffect, useRef, useState } from 'react'
import { ArrowRight, RotateCw, Sparkles } from 'lucide-react'
import { useGame } from '../store/GameContext'
import {
  CapsuleEmblem,
  GoldCoinIcon,
  HollySprig,
  SnowflakeDot,
} from '../components/HolidayAccents'

type MachineStage = 'ready' | 'coins-inserted' | 'shuffling'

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

  const [stage, setStage] = useState<MachineStage>('ready')
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const coinsPerPull = content.settings.coinsPerPull
  const coinsNeeded = Math.max(0, coinsPerPull - progress.coins)

  const handleInsertCoins = () => {
    if (!canAffordPull || stage !== 'ready') return
    setStage('coins-inserted')
  }

  const handleTurnCrank = () => {
    if (stage !== 'coins-inserted') return
    const pulled = insertCoinsAndPull()
    if (!pulled) {
      setStage('ready')
      return
    }
    setStage('shuffling')
    timerRef.current = window.setTimeout(() => {
      setStage('ready')
      setActiveScreen('reveal')
    }, 1050)
  }

  if (pendingCoupon && stage !== 'shuffling') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-5">
        <CapsuleEmblem style={pendingCoupon.capsuleStyle} className="w-20 h-20" />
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

  if (allCouponsCollected) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
        <div className="stationery-card rounded-[26px] px-6 py-8 space-y-4 w-full">
          <div className="flex items-center justify-center gap-2">
            <HollySprig className="w-7 h-7" />
            <SnowflakeDot className="w-5 h-5" />
            <HollySprig className="w-7 h-7" flip />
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

  return (
    <div className="flex-1 flex flex-col justify-between gap-4">
      <div className="text-center space-y-1">
        <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-semibold">
          {remainingCoupons.length} of {content.coupons.length} Capsules Inside
        </p>
        <h1 className="font-display text-[24px] font-semibold text-ink">
          Holiday Capsule Machine
        </h1>
      </div>

      {/* Phase 1 boutique machine skeleton (full layered SVG + physics in Phase 2) */}
      <div className="stationery-card rounded-[28px] p-5 flex flex-col items-center gap-4">
        {/* Glass globe */}
        <div className="relative w-52 h-44 rounded-[48%] bg-frost/25 border-2 border-ink/25 flex flex-wrap items-center justify-center gap-2 p-5 overflow-hidden">
          {remainingCoupons.map((coupon) => (
            <div
              key={coupon.id}
              className={stage === 'shuffling' ? 'animate-bounce' : ''}
            >
              <CapsuleEmblem style={coupon.capsuleStyle} className="w-10 h-10" />
            </div>
          ))}
        </div>

        {/* Machine body with coin slot & crank */}
        <div className="w-52 rounded-2xl bg-cranberry/85 border-2 border-ink/25 p-4 text-paper space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-semibold text-paper/85">
              {stage === 'coins-inserted'
                ? 'Coins inserted!'
                : stage === 'shuffling'
                  ? 'Dropping...'
                  : `${coinsPerPull} Coins / Pull`}
            </div>
            <div className="w-4 h-7 rounded bg-gold-soft border border-ink/40 flex items-center justify-center">
              <div className="w-1 h-4 rounded-full bg-ink/70" />
            </div>
          </div>

          <div className="flex items-center justify-center">
            <button
              type="button"
              id="btn-turn-crank"
              disabled={stage !== 'coins-inserted'}
              onClick={handleTurnCrank}
              aria-label="Turn the gachapon crank"
              className={`w-16 h-16 rounded-full border-2 border-ink/40 flex items-center justify-center transition-transform ${
                stage === 'coins-inserted'
                  ? 'bg-gold-soft text-ink shadow-md hover:scale-105 active:rotate-90 cursor-pointer'
                  : stage === 'shuffling'
                    ? 'bg-gold-soft text-ink animate-spin'
                    : 'bg-paper/80 text-ink/40 cursor-not-allowed'
              }`}
            >
              <RotateCw className="w-7 h-7" />
            </button>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="w-11 h-9 rounded-t-xl bg-ink/80 border border-ink/50" />
            <span className="text-[10px] uppercase tracking-widest text-paper/80">
              {stage === 'shuffling' ? 'Click! Crank!' : 'Boutique No. 25'}
            </span>
          </div>
        </div>
      </div>

      {/* Action footer */}
      <div className="space-y-2">
        {stage === 'shuffling' ? (
          <div className="py-3 px-4 rounded-full bg-paper-warm border border-ink/15 text-center text-sm font-semibold text-ink inline-flex items-center justify-center gap-2 w-full">
            <Sparkles className="w-4 h-4 text-gold" />
            <span>Shuffling your surprise...</span>
          </div>
        ) : stage === 'coins-inserted' ? (
          <button
            type="button"
            id="btn-crank-cta"
            onClick={handleTurnCrank}
            className="stationery-pill w-full py-3 px-5 rounded-full bg-cranberry text-paper text-sm font-semibold hover:bg-cranberry-deep"
          >
            Turn the Crank!
          </button>
        ) : canAffordPull ? (
          <button
            type="button"
            id="btn-insert-coins"
            onClick={handleInsertCoins}
            className="stationery-pill w-full py-3 px-5 rounded-full bg-evergreen text-paper text-sm font-semibold hover:bg-evergreen-deep inline-flex items-center justify-center gap-2"
          >
            <GoldCoinIcon className="w-4 h-4" />
            <span>Insert {coinsPerPull} Coins</span>
          </button>
        ) : (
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
