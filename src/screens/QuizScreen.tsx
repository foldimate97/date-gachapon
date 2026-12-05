import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Maximize2, X } from 'lucide-react'
import { playRightAnswerChime } from '../services/soundEffects'
import { useGame, type QuizAnswerResult } from '../store/GameContext'
import { GoldCoinIcon, HollySprig } from '../components/HolidayAccents'
import { QuizSceneIllustration } from '../components/illustrations/QuizIllustrations'
import type { QuizOptionTone, QuizWrongAlert } from '../types/game'

const OPTION_TONE_CLASSES: Record<QuizOptionTone, string> = {
  gold: 'bg-gold-soft/80 hover:bg-gold-soft',
  sage: 'bg-evergreen-soft/80 hover:bg-evergreen-soft',
  blush: 'bg-blush/85 hover:bg-blush',
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D']

export function QuizScreen() {
  const {
    content,
    currentQuiz,
    currentQuizIndex,
    progress,
    canAffordPull,
    allCouponsCollected,
    answerQuiz,
    advanceToNextQuiz,
    setActiveScreen,
  } = useGame()

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<QuizAnswerResult | null>(null)
  const [shakeAttempt, setShakeAttempt] = useState(0)
  const [activeAlertModal, setActiveAlertModal] = useState<QuizWrongAlert | null>(null)
  const [isPhotoZoomed, setIsPhotoZoomed] = useState(false)

  useEffect(() => {
    setSelectedOptionId(null)
    setFeedback(null)
    setShakeAttempt(0)
    setActiveAlertModal(null)
    setIsPhotoZoomed(false)
  }, [currentQuiz.id])

  useEffect(() => {
    if (!activeAlertModal && !isPhotoZoomed) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveAlertModal(null)
        setIsPhotoZoomed(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeAlertModal, isPhotoZoomed])

  const handleSelectOption = (optionId: string) => {
    if (feedback?.correct) return
    const coinsBefore = progress.coins
    setSelectedOptionId(optionId)
    const result = answerQuiz(currentQuiz.id, optionId)
    setFeedback(result)
    if (!result.correct) {
      setShakeAttempt((n) => n + 1)
      if (result.alertModal) {
        setActiveAlertModal(result.alertModal)
      }
    } else {
      setActiveAlertModal(null)
      const reachedPullThreshold =
        !allCouponsCollected &&
        result.earnedCoins > 0 &&
        coinsBefore < content.settings.coinsPerPull &&
        coinsBefore + result.earnedCoins >= content.settings.coinsPerPull
      playRightAnswerChime(reachedPullThreshold)
    }
  }

  const imageSrc = currentQuiz.image
    ? `${import.meta.env.BASE_URL}${currentQuiz.image.replace(/^\//, '')}`
    : null

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between gap-2 -my-1.5 relative">
      {/* Full-screen Polaroid Lightbox when she taps a real photo question */}
      <AnimatePresence>
        {isPhotoZoomed && imageSrc && (
          <motion.div
            id="quiz-photo-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Full size memory photo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsPhotoZoomed(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-5 bg-ink/75 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[356px] rounded-3xl bg-paper p-3 pb-4 shadow-2xl border border-ink/20"
            >
              <button
                type="button"
                id="btn-close-photo-lightbox"
                onClick={() => setIsPhotoZoomed(false)}
                aria-label="Close photo"
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-paper text-ink border border-ink/20 shadow-md flex items-center justify-center hover:bg-paper-warm"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={imageSrc}
                alt={currentQuiz.question}
                className="w-full max-h-[72dvh] rounded-2xl object-contain bg-paper-warm"
              />
              <p className="text-center text-xs text-ink-muted mt-2.5">
                Tap outside or close to answer
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dramatic center-screen reaction overlay (big red box or giant centered emoji) */}
      <AnimatePresence>
        {activeAlertModal && (
          <motion.div
            id="quiz-wrong-alert-overlay"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={
              activeAlertModal.variant === 'emoji-pop'
                ? 'quiz-wrong-alert-emoji'
                : 'quiz-wrong-alert-title'
            }
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveAlertModal(null)}
            className={`fixed inset-0 z-50 flex items-center justify-center p-5 backdrop-blur-[2px] ${
              activeAlertModal.variant === 'emoji-pop' ? 'bg-ink/45' : 'bg-ink/60'
            }`}
          >
            {activeAlertModal.variant === 'emoji-pop' ? (
              <motion.button
                type="button"
                id="quiz-wrong-alert-emoji-btn"
                initial={{ opacity: 0, scale: 0.3, rotate: -12 }}
                animate={{
                  opacity: 1,
                  scale: [0.3, 1.15, 0.96, 1],
                  rotate: [-12, 7, -4, 0],
                }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
                onClick={() => setActiveAlertModal(null)}
                className="flex flex-col items-center justify-center gap-5 focus:outline-none"
              >
                <span
                  id="quiz-wrong-alert-emoji"
                  className="text-[132px] leading-none select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.3)]"
                >
                  {activeAlertModal.emoji}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-paper/90 border border-ink/15 text-xs font-semibold text-ink shadow-sm">
                  {activeAlertModal.dismissLabel ?? 'Tap anywhere to try again'}
                </span>
              </motion.button>
            ) : (
              <motion.div
                id="quiz-wrong-alert-box"
                initial={{ opacity: 0, scale: 0.72, rotate: -2 }}
                animate={{
                  opacity: 1,
                  scale: [0.72, 1.05, 1],
                  rotate: [0, -2.5, 2.5, -1.2, 0],
                }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[340px] rounded-[26px] bg-[#C62828] border-[3px] border-[#FFF5F5] px-7 py-9 text-center shadow-[0_24px_50px_-10px_rgba(140,18,18,0.65)] space-y-5"
              >
                <p
                  id="quiz-wrong-alert-title"
                  className={`font-display font-extrabold text-white tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.22)] ${
                    (activeAlertModal.title?.length ?? 0) > 28
                      ? 'text-[24px] leading-snug'
                      : 'text-[34px] leading-[1.12]'
                  }`}
                >
                  {activeAlertModal.title}
                </p>

                {activeAlertModal.subtitle && (
                  <p className="text-sm text-white/90 leading-relaxed">
                    {activeAlertModal.subtitle}
                  </p>
                )}

                <button
                  type="button"
                  id="btn-dismiss-wrong-alert"
                  onClick={() => setActiveAlertModal(null)}
                  className="w-full py-3 px-5 rounded-full bg-white text-[#A61B1B] font-bold text-sm shadow-sm hover:bg-[#FFF3F3] active:scale-[0.98] transition"
                >
                  {activeAlertModal.dismissLabel ?? 'Try Again'}
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating +1 Coin celebration burst on correct answer */}
      <AnimatePresence>
        {feedback?.correct && feedback.earnedCoins > 0 && (
          <motion.div
            key={`coin-pop-${currentQuiz.id}`}
            initial={{ opacity: 0, y: 18, scale: 0.7 }}
            animate={{ opacity: [0, 1, 1, 0], y: [-6, -24, -42, -56], scale: [0.75, 1.08, 1, 0.92] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: 'easeOut' }}
            aria-hidden="true"
            className="pointer-events-none absolute top-1 right-2 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-soft border border-gold shadow-md text-xs font-bold text-ink"
          >
            <GoldCoinIcon className="w-4 h-4" />
            <span>+{feedback.earnedCoins} Coin!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-2 shrink-0">
        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.15em] text-ink-muted font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <HollySprig className="w-3.5 h-3.5" />
            <span>{currentQuiz.subtitle ?? 'Dating Memory Quiz'}</span>
          </span>
          <span>
            Memory {currentQuizIndex + 1} / {content.quizzes.length}
          </span>
        </div>

        {/* Proportioned Polaroid Card (preserves full 300x170 illustration while fitting iPhone screens with zero scroll) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuiz.id}
            initial={{ opacity: 0, y: 8, rotate: -0.8 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="relative max-w-[264px] mx-auto"
          >
            {/* Subtle parchment masking tape strip at top center */}
            <div
              aria-hidden="true"
              className="w-13 h-2.5 bg-gold-soft/75 border border-ink/12 rounded-xs mx-auto -mb-1.5 relative z-10 -rotate-1"
            />
            <div className="stationery-card rounded-2xl p-1.5 pb-2">
              <div className="relative h-[126px] rounded-xl bg-paper-warm border border-ink/15 overflow-hidden">
                {imageSrc ? (
                  <button
                    type="button"
                    id="btn-zoom-quiz-photo"
                    onClick={() => setIsPhotoZoomed(true)}
                    aria-label="Tap to view full photo"
                    className="relative w-full h-full block focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry"
                  >
                    <img
                      src={imageSrc}
                      alt={currentQuiz.question}
                      style={{ objectPosition: currentQuiz.imagePosition ?? '50% 50%' }}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-ink/70 text-paper text-[9.5px] font-semibold backdrop-blur-[2px]">
                      <Maximize2 className="w-2.5 h-2.5" />
                      <span>Tap</span>
                    </span>
                  </button>
                ) : (
                  <QuizSceneIllustration type={currentQuiz.illustration} />
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="text-center px-1">
          <h1 className="font-display text-[19px] leading-[1.22] font-semibold text-ink">
            {currentQuiz.question}
          </h1>
        </div>
      </div>

      {/* Answer pills with wrong-answer wiggle (zero haptics on quiz answers) */}
      <div className="space-y-2 shrink-0">
        {currentQuiz.options.map((option, idx) => {
          const isPicked = selectedOptionId === option.id
          const isCorrectPicked = isPicked && feedback?.correct
          const isWrongPicked = isPicked && feedback && !feedback.correct

          return (
            <motion.button
              key={`${currentQuiz.id}-${option.id}-${isWrongPicked ? shakeAttempt : 0}`}
              type="button"
              id={`quiz-option-${option.id}`}
              disabled={Boolean(feedback?.correct)}
              onClick={() => handleSelectOption(option.id)}
              whileTap={!feedback?.correct ? { scale: 0.985 } : undefined}
              animate={
                isWrongPicked
                  ? { x: [0, -7, 7, -5, 4, 0] }
                  : isCorrectPicked
                    ? { scale: [1, 1.025, 1] }
                    : { x: 0 }
              }
              transition={{ duration: 0.34 }}
              className={`stationery-pill w-full py-2 px-3.5 rounded-2xl text-left text-[13px] leading-snug font-semibold text-ink flex items-center justify-between gap-2 ${
                OPTION_TONE_CLASSES[option.tone]
              } ${isWrongPicked ? 'ring-2 ring-cranberry/65' : ''} ${
                isCorrectPicked ? 'ring-2 ring-evergreen' : ''
              } ${
                feedback?.correct && !isCorrectPicked ? 'opacity-55' : ''
              }`}
            >
              <span className="flex items-start gap-2">
                <span className="font-display font-bold text-ink/75 shrink-0">
                  {OPTION_LETTERS[idx] ?? idx + 1}.
                </span>
                <span>{option.label}</span>
              </span>
              <span className="shrink-0 text-sm">
                {isCorrectPicked ? (
                  <Check className="w-4 h-4 text-evergreen-deep" />
                ) : (
                  option.emoji ?? ''
                )}
              </span>
            </motion.button>
          )
        })}
      </div>

      {/* Teasing wrong-quip speech bubble OR celebratory coin banner (always fits on screen without scrolling) */}
      <div className="min-h-[82px] flex flex-col justify-end shrink-0">
        <AnimatePresence mode="wait">
          {feedback && !feedback.correct && (
            <motion.div
              key={`wrong-${selectedOptionId}-${shakeAttempt}`}
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              role="status"
              className="rounded-2xl bg-cranberry-soft/45 border border-cranberry/35 px-3.5 py-2.5 text-[12px] text-ink text-center leading-snug"
            >
              {feedback.message}
            </motion.div>
          )}

          {feedback?.correct && (
            <motion.div
              key={`correct-${currentQuiz.id}`}
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              role="status"
              className="rounded-2xl bg-evergreen-soft/65 border border-evergreen/45 px-3.5 py-2.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11.5px] leading-snug font-medium text-ink">
                  {feedback.message}
                </p>
                {feedback.earnedCoins > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-soft border border-gold text-[10.5px] font-bold text-ink shrink-0">
                    <GoldCoinIcon className="w-3 h-3" />+{feedback.earnedCoins}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {canAffordPull && !allCouponsCollected ? (
                  <button
                    type="button"
                    id="btn-quiz-to-machine"
                    onClick={() => {
                      advanceToNextQuiz()
                      setActiveScreen('machine')
                    }}
                    className="stationery-pill flex-1 py-2 px-4 rounded-full bg-cranberry text-paper text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-cranberry-deep"
                  >
                    <span>
                      Machine Ready ({progress.coins}/{content.settings.coinsPerPull})
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    id="btn-next-quiz"
                    onClick={advanceToNextQuiz}
                    className="stationery-pill flex-1 py-2 px-4 rounded-full bg-evergreen text-paper text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-evergreen-deep"
                  >
                    <span>Next Memory</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
