import { useEffect, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { useGame, type QuizAnswerResult } from '../store/GameContext'
import {
  GoldCoinIcon,
  HollySprig,
  SnowflakeDot,
} from '../components/HolidayAccents'
import type { QuizOptionTone } from '../types/game'

const OPTION_TONE_CLASSES: Record<QuizOptionTone, string> = {
  gold: 'bg-gold-soft/75 hover:bg-gold-soft',
  sage: 'bg-evergreen-soft/75 hover:bg-evergreen-soft',
  blush: 'bg-blush/80 hover:bg-blush',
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

  useEffect(() => {
    setSelectedOptionId(null)
    setFeedback(null)
  }, [currentQuiz.id])

  const handleSelectOption = (optionId: string) => {
    if (feedback?.correct) return
    setSelectedOptionId(optionId)
    const result = answerQuiz(currentQuiz.id, optionId)
    setFeedback(result)
  }

  const imageSrc = currentQuiz.image
    ? `${import.meta.env.BASE_URL}${currentQuiz.image.replace(/^\//, '')}`
    : null

  return (
    <div className="flex-1 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-ink-muted font-semibold">
          <span>{currentQuiz.subtitle ?? 'Dating Memory Quiz'}</span>
          <span>
            Memory {currentQuizIndex + 1} / {content.quizzes.length}
          </span>
        </div>

        {/* Polaroid / illustration frame */}
        <div className="stationery-card rounded-2xl p-2.5 pb-4">
          <div className="relative h-40 rounded-xl bg-paper-warm border border-ink/15 overflow-hidden flex flex-col items-center justify-center text-center px-4">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={currentQuiz.question}
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <div className="flex items-center gap-3 mb-2">
                  <SnowflakeDot className="w-4 h-4 opacity-70" />
                  <HollySprig className="w-8 h-8" />
                  <SnowflakeDot className="w-4 h-4 opacity-70" />
                </div>
                <p className="font-display italic text-sm text-ink-muted">
                  Cozy memory illustration
                </p>
                <p className="text-[10px] text-ink-muted/75 mt-0.5">
                  (Custom SVG art lands in Phase 2 — or drop a photo in public/photos/)
                </p>
              </>
            )}
          </div>
        </div>

        <div className="text-center px-1 pt-1">
          <h1 className="font-display text-[22px] leading-snug font-semibold text-ink">
            {currentQuiz.question}
          </h1>
        </div>
      </div>

      {/* Answer pills */}
      <div className="space-y-2.5">
        {currentQuiz.options.map((option, idx) => {
          const isPicked = selectedOptionId === option.id
          const isCorrectPicked = isPicked && feedback?.correct
          const isWrongPicked = isPicked && feedback && !feedback.correct

          return (
            <button
              key={option.id}
              type="button"
              id={`quiz-option-${option.id}`}
              disabled={Boolean(feedback?.correct)}
              onClick={() => handleSelectOption(option.id)}
              className={`stationery-pill w-full py-3 px-4 rounded-full text-left text-sm font-semibold text-ink flex items-center justify-between gap-2 ${
                OPTION_TONE_CLASSES[option.tone]
              } ${isWrongPicked ? 'ring-2 ring-cranberry/60' : ''} ${
                isCorrectPicked ? 'ring-2 ring-evergreen' : ''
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
            </button>
          )
        })}
      </div>

      {/* Feedback & next-step CTA */}
      <div className="min-h-[82px] flex flex-col justify-end">
        {feedback && !feedback.correct && (
          <div
            role="status"
            className="rounded-2xl bg-cranberry-soft/45 border border-cranberry/35 px-4 py-3 text-xs text-ink text-center"
          >
            {feedback.message}
          </div>
        )}

        {feedback?.correct && (
          <div
            role="status"
            className="rounded-2xl bg-evergreen-soft/60 border border-evergreen/40 px-4 py-3 space-y-2.5"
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
                <button
                  type="button"
                  id="btn-quiz-to-machine"
                  onClick={() => {
                    advanceToNextQuiz()
                    setActiveScreen('machine')
                  }}
                  className="stationery-pill flex-1 py-2.5 px-4 rounded-full bg-cranberry text-paper text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-cranberry-deep"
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
                  className="stationery-pill flex-1 py-2.5 px-4 rounded-full bg-evergreen text-paper text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-evergreen-deep"
                >
                  <span>Next Memory</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
