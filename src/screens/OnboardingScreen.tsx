import { useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useGame } from '../store/GameContext'
import {
  CapsuleEmblem,
  GoldCoinIcon,
  HollySprig,
  SnowflakeDot,
  WaxSealIcon,
} from '../components/HolidayAccents'
import type { OnboardingIllustration } from '../types/game'

function SlideSpotArt({ type }: { type: OnboardingIllustration }) {
  if (type === 'gift-tag') {
    return (
      <div className="flex items-center justify-center gap-3 py-4">
        <HollySprig className="w-8 h-8" />
        <WaxSealIcon className="w-16 h-16" />
        <HollySprig className="w-8 h-8" flip />
      </div>
    )
  }

  if (type === 'gachapon-mini') {
    return (
      <div className="flex items-center justify-center gap-3 py-4">
        <GoldCoinIcon className="w-11 h-11" />
        <CapsuleEmblem style="cranberry-stripe" className="w-14 h-14" />
        <CapsuleEmblem style="evergreen-dots" className="w-11 h-11" />
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center py-4">
      <div className="relative w-32 h-20">
        <div className="absolute inset-x-3 top-0 h-11 rounded-xl bg-gold-soft border border-ink/25 wallet-gold-stripes" />
        <div className="absolute inset-x-1.5 top-4 h-12 rounded-xl bg-evergreen-soft border border-ink/25" />
        <div className="absolute inset-x-0 top-8 h-12 rounded-xl bg-cranberry text-paper border border-ink/25 flex items-center justify-center text-[11px] font-semibold tracking-wide">
          DATE COUPONS
        </div>
      </div>
    </div>
  )
}

export function OnboardingScreen() {
  const { content, completeOnboarding } = useGame()
  const [envelopeOpened, setEnvelopeOpened] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)

  const slides = content.onboarding.slides
  const currentSlide = slides[slideIndex]
  const isLastSlide = slideIndex === slides.length - 1

  const goNext = () => {
    if (isLastSlide) {
      completeOnboarding()
    } else {
      setSlideIndex((prev) => Math.min(slides.length - 1, prev + 1))
    }
  }

  const goPrev = () => {
    setSlideIndex((prev) => Math.max(0, prev - 1))
  }

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -45) {
      goNext()
    } else if (info.offset.x > 45) {
      goPrev()
    }
  }

  if (!envelopeOpened) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
        <div className="flex items-center gap-6 mb-8 opacity-75">
          <SnowflakeDot className="w-5 h-5" />
          <SnowflakeDot className="w-3.5 h-3.5" />
          <SnowflakeDot className="w-4 h-4" />
        </div>

        <motion.button
          type="button"
          id="btn-open-envelope"
          onClick={() => setEnvelopeOpened(true)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="group relative w-64 h-44 rounded-2xl bg-paper-warm border-[1.5px] border-ink/25 shadow-[0_14px_30px_-14px_rgba(46,42,39,0.28)] flex items-center justify-center overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry"
        >
          {/* Envelope fold lines */}
          <svg
            viewBox="0 0 256 176"
            className="absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 2L128 96L254 2"
              stroke="rgba(46,42,39,0.24)"
              strokeWidth="1.5"
            />
            <path
              d="M2 174L92 98M254 174L164 98"
              stroke="rgba(46,42,39,0.16)"
              strokeWidth="1.3"
            />
          </svg>
          <div className="relative z-10 transition-transform group-hover:scale-105">
            <WaxSealIcon className="w-16 h-16 drop-shadow-sm" />
          </div>
        </motion.button>

        <div className="mt-8 space-y-1.5">
          <p className="font-display text-lg text-ink">
            — {content.onboarding.envelopeTo} —
          </p>
          <p className="font-display italic text-sm text-ink-muted">
            {content.onboarding.envelopePrompt}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col justify-between py-4">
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

      <div className="my-auto py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
            className="stationery-card rounded-[26px] px-6 py-8 text-center cursor-grab active:cursor-grabbing select-none"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-muted font-semibold mb-2">
              — {currentSlide.eyebrow} —
            </p>
            <h1 className="font-display text-[25px] leading-tight font-semibold text-ink mb-4">
              {currentSlide.title}
            </h1>

            <SlideSpotArt type={currentSlide.illustration} />

            <p className="text-sm text-ink-muted leading-relaxed mt-3">
              {currentSlide.body}
            </p>
          </motion.div>
        </AnimatePresence>

        <p className="text-center text-[11px] text-ink-muted mt-3">
          Swipe card or tap below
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
              onClick={() => setSlideIndex(idx)}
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
          <button
            type="button"
            id="btn-onboarding-next"
            onClick={goNext}
            className="stationery-pill flex-1 py-3 px-5 rounded-full bg-evergreen text-paper text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-evergreen-deep"
          >
            <span>{isLastSlide ? content.onboarding.ctaLabel : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
