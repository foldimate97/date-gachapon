import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import { Check, ChevronsRight } from 'lucide-react'
import { triggerVibration } from '../services/haptics'
import { playSliderSnapBack, playSliderTick } from '../services/soundEffects'

interface SlideToRedeemBarProps {
  onRedeem: () => void
  disabled?: boolean
}

const KNOB_SIZE = 48
const TRACK_PADDING = 5
const REDEEM_THRESHOLD = 0.82
const DETENT_THRESHOLDS = [0.22, 0.45, 0.66, 0.82]

export function SlideToRedeemBar({
  onRedeem,
  disabled = false,
}: SlideToRedeemBarProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [maxDragX, setMaxDragX] = useState(220)
  const [isDragging, setIsDragging] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [isNearThreshold, setIsNearThreshold] = useState(false)
  const [earlyReleaseHint, setEarlyReleaseHint] = useState(false)

  const x = useMotionValue(0)
  const hintTimerRef = useRef<number | null>(null)
  const pointerIdRef = useRef<number | null>(null)
  const dragOriginClientXRef = useRef<number>(0)
  const dragOriginKnobXRef = useRef<number>(0)
  const lastDetentStepRef = useRef<number>(0)

  // Measure responsive track width so drag bounds stay exact across 320px–390px+ screens
  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const measure = () => {
      const width = el.getBoundingClientRect().width
      const nextMax = Math.max(80, width - KNOB_SIZE - TRACK_PADDING * 2)
      setMaxDragX(nextMax)
    }

    measure()

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(measure)
      observer.observe(el)
      return () => observer.disconnect()
    }

    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    return () => {
      if (hintTimerRef.current !== null) {
        window.clearTimeout(hintTimerRef.current)
      }
    }
  }, [])

  const progressWidth = useTransform(x, (latest) =>
    Math.max(KNOB_SIZE + TRACK_PADDING * 2, latest + KNOB_SIZE + TRACK_PADDING * 2),
  )

  const labelOpacity = useTransform(x, [0, maxDragX * 0.45], [1, 0])

  const commitRedeem = () => {
    if (isCompleted || disabled) return
    setIsCompleted(true)
    setIsDragging(false)
    setIsNearThreshold(false)
    setEarlyReleaseHint(false)

    triggerVibration('stampSlam')

    animate(x, maxDragX, {
      type: 'spring',
      stiffness: 420,
      damping: 30,
    })

    window.setTimeout(() => {
      onRedeem()
    }, 140)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || isCompleted) return
    if (e.button !== 0 && e.pointerType === 'mouse') return

    e.currentTarget.setPointerCapture(e.pointerId)
    pointerIdRef.current = e.pointerId
    dragOriginClientXRef.current = e.clientX
    dragOriginKnobXRef.current = x.get()
    lastDetentStepRef.current = 0
    setIsDragging(true)
    setEarlyReleaseHint(false)
    playSliderTick(0)
    triggerVibration('sliderTick')
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId || isCompleted || disabled) return

    const rawNext =
      dragOriginKnobXRef.current + (e.clientX - dragOriginClientXRef.current)
    let clamped = Math.max(0, rawNext)
    if (clamped > maxDragX) {
      clamped = maxDragX
    }

    x.set(clamped)
    const ratio = maxDragX > 0 ? clamped / maxDragX : 0
    setIsNearThreshold(ratio >= REDEEM_THRESHOLD)

    // Progressive tactile detent ticks as she slides across the track
    let step = 0
    for (let i = 0; i < DETENT_THRESHOLDS.length; i += 1) {
      if (ratio >= DETENT_THRESHOLDS[i]) {
        step = i + 1
      }
    }
    if (step !== lastDetentStepRef.current) {
      if (step > lastDetentStepRef.current) {
        playSliderTick(step)
        triggerVibration('sliderTick')
      }
      lastDetentStepRef.current = step
    }

    if (ratio >= 0.98) {
      pointerIdRef.current = null
      commitRedeem()
    }
  }

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return
    pointerIdRef.current = null
    setIsDragging(false)

    if (isCompleted) return

    const ratio = maxDragX > 0 ? x.get() / maxDragX : 0
    if (ratio >= REDEEM_THRESHOLD) {
      commitRedeem()
      return
    }

    setIsNearThreshold(false)
    lastDetentStepRef.current = 0
    animate(x, 0, {
      type: 'spring',
      stiffness: 460,
      damping: 28,
    })

    if (ratio >= 0.14) {
      playSliderSnapBack()
      triggerVibration('soft')
    }

    if (ratio >= 0.22) {
      setEarlyReleaseHint(true)
      if (hintTimerRef.current !== null) {
        window.clearTimeout(hintTimerRef.current)
      }
      hintTimerRef.current = window.setTimeout(() => {
        setEarlyReleaseHint(false)
      }, 2200)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || isCompleted) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      commitRedeem()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      const next = Math.min(maxDragX, x.get() + maxDragX * 0.35)
      if (next / maxDragX >= REDEEM_THRESHOLD) {
        commitRedeem()
      } else {
        animate(x, next, { type: 'spring', stiffness: 400, damping: 28 })
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      const next = Math.max(0, x.get() - maxDragX * 0.35)
      animate(x, next, { type: 'spring', stiffness: 400, damping: 28 })
    }
  }

  const currentPercent = Math.round(
    maxDragX > 0 ? Math.min(100, Math.max(0, (x.get() / maxDragX) * 100)) : 0,
  )

  return (
    <div className="space-y-1.5">
      <div
        ref={trackRef}
        id="slide-to-redeem-track"
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label="Slide to redeem coupon"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={isCompleted ? 100 : currentPercent}
        aria-disabled={disabled || isCompleted}
        onKeyDown={handleKeyDown}
        className={`relative h-[58px] w-full rounded-full border-[1.8px] border-ink/45 overflow-hidden select-none touch-none shadow-[inset_0_2px_6px_rgba(46,42,39,0.28),0_4px_12px_-6px_rgba(46,42,39,0.3)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
          isNearThreshold || isCompleted ? 'bg-cranberry-deep' : 'bg-cranberry'
        }`}
      >
        {/* Expanding warm progress trail behind the sliding knob */}
        <motion.div
          aria-hidden="true"
          style={{ width: progressWidth }}
          className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cranberry-deep/85 via-cranberry-deep/65 to-gold/35"
        />

        {/* Centered track prompt text */}
        <motion.div
          style={{ opacity: isCompleted ? 0 : labelOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center pl-8 pr-4"
        >
          <span className="inline-flex items-center gap-1.5 text-[13px] font-bold tracking-[0.14em] text-paper/95 uppercase">
            <span>{isNearThreshold ? 'Release to Stamp' : 'Slide to Redeem'}</span>
            <motion.span
              animate={{ x: [0, 4, 0], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ChevronsRight className="w-4 h-4" />
            </motion.span>
          </span>
        </motion.div>

        {/* Subtle target ring on right side */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-[7px] top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-dashed transition-colors ${
            isNearThreshold
              ? 'border-gold-soft bg-gold-soft/20'
              : 'border-paper/25'
          }`}
        />

        {/* Draggable tactile circular knob */}
        <motion.div
          id="slide-to-redeem-knob"
          style={{ x }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          animate={{
            scale: isDragging ? 1.06 : isCompleted ? 1.02 : 1,
          }}
          transition={{ type: 'spring', stiffness: 450, damping: 26 }}
          className={`absolute left-[5px] top-[3px] w-12 h-12 rounded-full border-[1.8px] border-ink/40 flex items-center justify-center shadow-[0_3px_10px_rgba(46,42,39,0.28)] cursor-grab active:cursor-grabbing ${
            isCompleted
              ? 'bg-evergreen text-paper'
              : isNearThreshold
                ? 'bg-gold-soft text-cranberry-deep'
                : 'bg-paper text-cranberry'
          }`}
        >
          {isCompleted ? (
            <Check className="w-5 h-5 stroke-[2.6]" />
          ) : (
            <ChevronsRight className="w-5 h-5 stroke-[2.4]" />
          )}
        </motion.div>
      </div>

      <p className="text-center text-[11px] text-ink-muted min-h-[16px]">
        {earlyReleaseHint
          ? 'Keep sliding all the way across to stamp it!'
          : 'Slide all the way across when we use this together'}
      </p>
    </div>
  )
}
