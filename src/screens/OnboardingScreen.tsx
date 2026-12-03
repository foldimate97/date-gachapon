import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { HapticButton } from '../components/HapticButton'
import { playEnvelopeOpen, playPageFlip } from '../services/soundEffects'
import { useGame } from '../store/GameContext'
import {
  CapsuleEmblem,
  GoldCoinIcon,
  HollySprig,
  SnowflakeDot,
  WaxSealIcon,
} from '../components/HolidayAccents'
import { RibbonBowCrest } from '../components/illustrations/CapsuleArt'
import type { OnboardingIllustration } from '../types/game'

function SlideSpotArt({ type }: { type: OnboardingIllustration }) {
  if (type === 'gift-tag') {
    return (
      <div className="relative flex items-center justify-center py-5">
        <div className="relative rounded-2xl bg-paper-warm border-[1.5px] border-ink/20 px-6 py-4 flex items-center gap-3 shadow-sm">
          <HollySprig className="w-7 h-7" />
          <WaxSealIcon className="w-14 h-14" />
          <HollySprig className="w-7 h-7" flip />
        </div>
      </div>
    )
  }

  if (type === 'gachapon-mini') {
    return (
      <div className="flex items-center justify-center gap-2 py-4">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <GoldCoinIcon className="w-11 h-11 drop-shadow-xs" />
        </motion.div>
        <motion.div
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <CapsuleEmblem style="cranberry-stripe" className="w-14 h-14 drop-shadow-xs" />
        </motion.div>
        <div className="flex flex-col items-center">
          <div className="scale-75 -mb-2">
            <RibbonBowCrest />
          </div>
          <div className="rounded-lg bg-blush/85 border border-ink/25 px-2.5 py-2 text-[9px] font-bold tracking-widest text-ink uppercase -rotate-6 shadow-xs">
            TICKET
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center py-4">
      <div className="relative w-36 h-22">
        <div className="absolute inset-x-4 top-0 h-11 rounded-xl bg-gold-soft border border-ink/25 wallet-gold-stripes shadow-xs" />
        <div className="absolute inset-x-2 top-4 h-12 rounded-xl bg-evergreen-soft border border-ink/25 shadow-xs" />
        <div className="absolute inset-x-0 top-8 h-13 rounded-xl bg-cranberry text-paper border border-ink/25 flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-wider shadow-sm">
          <span>HOLIDAY WALLET</span>
        </div>
      </div>
    </div>
  )
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 70 : -70,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -70 : 70,
    opacity: 0,
    scale: 0.96,
  }),
}

export function OnboardingScreen() {
  const { content, completeOnboarding } = useGame()
  const [envelopePhase, setEnvelopePhase] = useState<'sealed' | 'opening' | 'opened'>('sealed')
  const [slideIndex, setSlideIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const openTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current)
      }
    }
  }, [])

  const slides = content.onboarding.slides
  const currentSlide = slides[slideIndex]
  const isLastSlide = slideIndex === slides.length - 1

  const handleOpenEnvelope = () => {
    if (envelopePhase !== 'sealed') return
    playEnvelopeOpen()
    setEnvelopePhase('opening')
    openTimerRef.current = window.setTimeout(() => {
      setEnvelopePhase('opened')
    }, 640)
  }

  const goToSlide = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx))
    if (clamped !== slideIndex) {
      playPageFlip()
    }
    setDirection(clamped >= slideIndex ? 1 : -1)
    setSlideIndex(clamped)
  }

  const goNext = () => {
    if (isLastSlide) {
      completeOnboarding()
    } else {
      goToSlide(slideIndex + 1)
    }
  }

  const goPrev = () => {
    goToSlide(slideIndex - 1)
  }

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -42) {
      goNext()
    } else if (info.offset.x > 42 && slideIndex > 0) {
      goPrev()
    }
  }

  // Stage 0B-1: Animated Wax-Seal Christmas Envelope Opening
  if (envelopePhase !== 'opened') {
    const isOpening = envelopePhase === 'opening'

    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center py-6 relative">
        {/* Ambient snowflakes & golden sparkles */}
        <motion.div
          animate={{ y: [0, -6, 0], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center gap-8 mb-10"
          aria-hidden="true"
        >
          <SnowflakeDot className="w-5 h-5" />
          <span className="text-gold text-sm">✦</span>
          <SnowflakeDot className="w-4 h-4" />
        </motion.div>

        <div className="relative" style={{ perspective: '900px' }}>
          <HapticButton
            id="btn-open-envelope"
            haptic="capsuleCrack"
            disabled={isOpening}
            onClick={handleOpenEnvelope}
            whileHover={!isOpening ? { scale: 1.025 } : undefined}
            whileTap={!isOpening ? { scale: 0.97 } : undefined}
            className="group relative w-68 h-46 rounded-2xl bg-paper-warm border-[1.6px] border-ink/28 shadow-[0_18px_36px_-18px_rgba(46,42,39,0.34)] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry"
          >
            {/* Emerging stationery letter card inside envelope */}
            <motion.div
              aria-hidden="true"
              initial={{ y: 8, opacity: 0 }}
              animate={isOpening ? { y: -42, opacity: 1 } : { y: 6, opacity: 0 }}
              transition={{ duration: 0.42, delay: 0.14, ease: 'easeOut' }}
              className="absolute inset-x-4 top-3 bottom-4 rounded-xl bg-paper border border-ink/20 shadow-sm flex flex-col items-center justify-center px-4"
            >
              <p className="text-[9px] uppercase tracking-[0.2em] text-cranberry font-bold">
                {content.onboarding.slides[0]?.eyebrow}
              </p>
              <p className="font-display text-sm font-semibold text-ink mt-1">
                {content.meta.appTitle}
              </p>
            </motion.div>

            {/* Bottom & side envelope folds */}
            <svg
              viewBox="0 0 272 184"
              className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 183L102 98H170L271 183H1Z"
                fill="#EFE5D5"
                stroke="rgba(46,42,39,0.18)"
                strokeWidth="1.4"
              />
              <path
                d="M1 2L102 98L1 182V2Z"
                fill="#F5EEE2"
                stroke="rgba(46,42,39,0.14)"
                strokeWidth="1.3"
              />
              <path
                d="M271 2L170 98L271 182V2Z"
                fill="#F5EEE2"
                stroke="rgba(46,42,39,0.14)"
                strokeWidth="1.3"
              />
            </svg>

            {/* Top unfolding triangular flap */}
            <motion.svg
              viewBox="0 0 272 108"
              className="absolute top-0 left-0 w-full pointer-events-none z-20"
              style={{ transformOrigin: '50% 0%' }}
              animate={
                isOpening
                  ? { rotateX: -165, opacity: 0.5 }
                  : { rotateX: 0, opacity: 1 }
              }
              transition={{ duration: 0.42, ease: 'easeInOut' }}
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 2H270L136 102L2 2Z"
                fill="#F7F1E7"
                stroke="rgba(46,42,39,0.24)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* Wax seal center emblem */}
            <motion.div
              animate={
                isOpening
                  ? { scale: [1, 1.22, 0.2], opacity: [1, 1, 0], rotate: 18 }
                  : { scale: [1, 1.05, 1] }
              }
              transition={
                isOpening
                  ? { duration: 0.34, ease: 'easeOut' }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative z-30 mt-3"
            >
              <WaxSealIcon className="w-16 h-16 drop-shadow-sm" />
            </motion.div>
          </HapticButton>

          {/* Sparkle burst on opening */}
          {isOpening && (
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.35, opacity: [0, 1, 0] }}
              transition={{ duration: 0.5 }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="text-gold text-2xl -translate-x-16 -translate-y-10">✦</span>
              <span className="text-cranberry text-lg translate-x-14 -translate-y-12">✦</span>
              <span className="text-gold text-xl translate-x-16 translate-y-8">✦</span>
            </motion.div>
          )}
        </div>

        <motion.div
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          className="mt-9 space-y-1.5"
        >
          <p className="font-display text-lg text-ink">
            — {content.onboarding.envelopeTo} —
          </p>
          <p className="font-display italic text-sm text-ink-muted">
            {content.onboarding.envelopePrompt}
          </p>
        </motion.div>
      </div>
    )
  }

  // Stage 0B-2: Swipeable Greeting & Rules Story Cards with Peeking Neighbors
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32 }}
      className="flex-1 flex flex-col justify-between py-3"
    >
      <div className="flex items-center justify-between text-xs text-ink-muted">
        <span className="uppercase tracking-[0.18em] font-semibold text-[10px]">
          {slideIndex + 1} of {slides.length}
        </span>
        <button
          type="button"
          id="btn-skip-onboarding"
          onClick={completeOnboarding}
          className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4"
        >
          Skip
        </button>
      </div>

      {/* Horizontal card stage with peeking neighbor cards */}
      <div className="my-auto py-3 relative -mx-5 px-5 overflow-hidden">
        {/* Left peek hint */}
        {slideIndex > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-7 bottom-11 w-3.5 rounded-r-2xl bg-paper-warm border-y border-r border-ink/15 opacity-75"
          />
        )}
        {/* Right peek hint */}
        {!isLastSlide && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-7 bottom-11 w-3.5 rounded-l-2xl bg-paper-warm border-y border-l border-ink/15 opacity-75"
          />
        )}

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide.id}
            custom={direction}
            variants={SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2, ease: 'easeOut' }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="stationery-card rounded-[26px] px-6 py-8 text-center cursor-grab active:cursor-grabbing select-none relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-ink/8"
            />
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-muted font-semibold mb-2">
              — {currentSlide.eyebrow} —
            </p>
            <h1 className="font-display text-[25px] leading-tight font-semibold text-ink mb-3">
              {currentSlide.title}
            </h1>

            <SlideSpotArt type={currentSlide.illustration} />

            <p className="text-sm text-ink-muted leading-relaxed mt-2">
              {currentSlide.body}
            </p>
          </motion.div>
        </AnimatePresence>

        <p className="text-center text-[11px] text-ink-muted mt-3">
          Swipe card left or right
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-center gap-2" role="tablist">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to card ${idx + 1}`}
              aria-selected={idx === slideIndex}
              onClick={() => goToSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === slideIndex
                  ? 'w-6 bg-cranberry'
                  : 'w-2 bg-ink/20 hover:bg-ink/35'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {slideIndex > 0 && (
            <button
              type="button"
              id="btn-onboarding-prev"
              onClick={goPrev}
              className="stationery-pill px-4 py-3 rounded-full bg-paper-warm text-ink text-sm font-semibold inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          )}
          <HapticButton
            id="btn-onboarding-next"
            haptic="tap"
            onClick={goNext}
            className="stationery-pill flex-1 py-3 px-5 rounded-full bg-evergreen text-paper text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-evergreen-deep"
          >
            <span>{isLastSlide ? content.onboarding.ctaLabel : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </HapticButton>
        </div>
      </div>
    </motion.div>
  )
}
