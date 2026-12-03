import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { HapticButton } from '../components/HapticButton'
import { triggerVibration } from '../services/haptics'
import {
  playCoinChime,
  playCoinsFullFanfare,
  playSoftTap,
  playWrongQuip,
} from '../services/soundEffects'
import { useGame, type QuizAnswerResult } from '../store/GameContext'
import { GoldCoinIcon, HollySprig } from '../components/HolidayAccents'
import { QuizSceneIllustration } from '../components/illustrations/QuizIllustrations'
import type { QuizOptionTone } from '../types/game'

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

  useEffect(() => {
    setSelectedOptionId(null)
    setFeedback(null)
    setShakeAttempt(0)
  }, [currentQuiz.id])

  const handleSelectOption = (optionId: string) => {
    if (feedback?.correct) return
    const coinsBefore = progress.coins
    setSelectedOptionId(optionId)
    const result = answerQuiz(currentQuiz.id, optionId)
    setFeedback(result)
    if (!result.correct) {
      playWrongQuip()
      triggerVibration('wrong')
      setShakeAttempt((n) => n + 1)
    } else {
      playCoinChime()
      triggerVibration('coin')
      if (
        !allCouponsCollected &&
        result.earnedCoins > 0 &&
        coinsBefore < content.settings.coinsPerPull &&
        coinsBefore + result.earnedCoins >= content.settings.coinsPerPull
      ) {
        playCoinsFullFanfare()
      }
    }
  }

  const imageSrc = currentQuiz.image
    ? `${import.meta.env.BASE_URL}${currentQuiz.image.replace(/^\//, '')}`
    : null

  return (
    <div className="flex-1 flex flex-col justify-between gap-3.5 relative">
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

      <div className="space-y-3">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-ink-muted font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <HollySprig className="w-4 h-4" />
            <span>{currentQuiz.subtitle ?? 'Dating Memory Quiz'}</span>
          </span>
          <span>
            Memory {currentQuizIndex + 1} / {content.quizzes.length}
          </span>
        </div>

        {/* Framed Polaroid Card with bespoke SVG art or optional couple photo */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuiz.id}
            initial={{ opacity: 0, y: 10, rotate: -0.8 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="relative"
          >
            {/* Subtle parchment masking tape strip at top center */}
            <div
              aria-hidden="true"
              className="w-16 h-3.5 bg-gold-soft/75 border border-ink/12 rounded-xs mx-auto -mb-2 relative z-10 -rotate-1"
            />
            <div className="stationery-card rounded-2xl p-2.5 pb-3.5">
              <div className="relative h-42 rounded-xl bg-paper-warm border border-ink/15 overflow-hidden">
                {imageSrc ? (
                  <img
                    src={imageSrc}
                    alt={currentQuiz.question}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <QuizSceneIllustration type={currentQuiz.illustration} />
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="text-center px-1 pt-0.5">
          <h1 className="font-display text-[22px] leading-snug font-semibold text-ink">
            {currentQuiz.question}
          </h1>
          <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted/80 mt-1">
            Quick-tap a memory
          </p>
        </div>
      </div>

      {/* Answer pills with wrong-answer wiggle */}
      <div className="space-y-2.5">
        {currentQuiz.options.map((option, idx) => {
          const isPicked = selectedOptionId === option.id
          const isCorrectPicked = isPicked && feedback?.correct
          const isWrongPicked = isPicked && feedback && !feedback.correct

          return (
            <HapticButton
              key={`${currentQuiz.id}-${option.id}-${isWrongPicked ? shakeAttempt : 0}`}
              id={`quiz-option-${option.id}`}
              haptic="soft"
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
              className={`stationery-pill w-full py-3 px-4 rounded-full text-left text-sm font-semibold text-ink flex items-center justify-between gap-2 ${
                OPTION_TONE_CLASSES[option.tone]
              } ${isWrongPicked ? 'ring-2 ring-cranberry/65' : ''} ${
                isCorrectPicked ? 'ring-2 ring-evergreen' : ''
              } ${
                feedback?.correct && !isCorrectPicked ? 'opacity-55' : ''
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className="font-display font-bold text-ink/75">
                  {OPTION_LETTERS[idx] ?? idx + 1}.
                </span>
                <span>{option.label}</span>
              </span>
              <span className="shrink-0 text-base">
                {isCorrectPicked ? (
                  <Check className="w-4 h-4 text-evergreen-deep" />
                ) : (
                  option.emoji ?? ''
                )}
              </span>
            </HapticButton>
          )
        })}
      </div>

      {/* Teasing wrong-quip speech bubble OR celebratory coin banner */}
      <div className="min-h-[86px] flex flex-col justify-end">
        <AnimatePresence mode="wait">
          {feedback && !feedback.correct && (
            <motion.div
              key={`wrong-${selectedOptionId}-${shakeAttempt}`}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              role="status"
              className="rounded-2xl bg-cranberry-soft/45 border border-cranberry/35 px-4 py-3 text-xs text-ink text-center leading-relaxed"
            >
              {feedback.message}
            </motion.div>
          )}

          {feedback?.correct && (
            <motion.div
              key={`correct-${currentQuiz.id}`}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              role="status"
              className="rounded-2xl bg-evergreen-soft/65 border border-evergreen/45 px-4 py-3 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-ink">{feedback.message}</p>
                {feedback.earnedCoins > 0 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold-soft border border-gold text-[11px] font-bold text-ink shrink-0">
                    <GoldCoinIcon className="w-3.5 h-3.5" />+{feedback.earnedCoins} Coin
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {canAffordPull && !allCouponsCollected ? (
                  <HapticButton
                    id="btn-quiz-to-machine"
                    haptic="tap"
                    onClick={() => {
                      playSoftTap()
                      advanceToNextQuiz()
                      setActiveScreen('machine')
                    }}
                    className="stationery-pill flex-1 py-2.5 px-4 rounded-full bg-cranberry text-paper text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-cranberry-deep"
                  >
                    <span>
                      Machine Ready ({progress.coins}/{content.settings.coinsPerPull})
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </HapticButton>
                ) : (
                  <HapticButton
                    id="btn-next-quiz"
                    haptic="tap"
                    onClick={() => {
                      playSoftTap()
                      advanceToNextQuiz()
                    }}
                    className="stationery-pill flex-1 py-2.5 px-4 rounded-full bg-evergreen text-paper text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-evergreen-deep"
                  >
                    <span>Next Memory</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </HapticButton>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
