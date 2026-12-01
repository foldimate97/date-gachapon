import rawContent from './coupons.json'
import type { GameContent } from '../types/game'

function validateContent(data: GameContent): GameContent {
  if (!data.quizzes || data.quizzes.length === 0) {
    throw new Error('src/data/coupons.json must define at least one quiz.')
  }

  if (!data.coupons || data.coupons.length === 0) {
    throw new Error('src/data/coupons.json must define at least one coupon.')
  }

  if (data.settings.coinsPerPull < 1 || data.settings.coinsPerCorrectAnswer < 1) {
    throw new Error(
      'src/data/coupons.json settings.coinsPerPull and coinsPerCorrectAnswer must be >= 1.',
    )
  }

  const seenQuizIds = new Set<string>()
  for (const quiz of data.quizzes) {
    if (seenQuizIds.has(quiz.id)) {
      throw new Error(`Duplicate quiz id "${quiz.id}" in src/data/coupons.json.`)
    }
    seenQuizIds.add(quiz.id)

    const hasCorrect = quiz.options.some((opt) => opt.id === quiz.correctOptionId)
    if (!hasCorrect) {
      throw new Error(
        `Quiz "${quiz.id}" has correctOptionId "${quiz.correctOptionId}" which does not match any option.`,
      )
    }
  }

  const seenCouponIds = new Set<string>()
  for (const coupon of data.coupons) {
    if (seenCouponIds.has(coupon.id)) {
      throw new Error(`Duplicate coupon id "${coupon.id}" in src/data/coupons.json.`)
    }
    seenCouponIds.add(coupon.id)
  }

  return data
}

export const gameContent: GameContent = validateContent(
  rawContent as unknown as GameContent,
)
