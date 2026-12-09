import rawContent from './coupons.json'
import type { CouponItem, GameContent } from '../types/game'

export function expandPrizeToWalletCoupons(prize: CouponItem): CouponItem[] {
  if (!prize.bundle || prize.bundle.length === 0) {
    return [prize]
  }
  return prize.bundle.map((item) => ({
    ...prize,
    id: item.id,
    eyebrow: item.eyebrow,
    title: item.title,
    description: item.description ?? prize.description,
    barcodeCode: item.barcodeCode,
    bundle: undefined,
  }))
}

export function isPrizeOwned(
  prize: CouponItem,
  ownedIds: Set<string>,
): boolean {
  if (prize.bundle && prize.bundle.length > 0) {
    return (
      ownedIds.has(prize.id) ||
      prize.bundle.some((item) => ownedIds.has(item.id))
    )
  }
  return ownedIds.has(prize.id)
}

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

    if (coupon.bundle) {
      for (const item of coupon.bundle) {
        if (seenCouponIds.has(item.id)) {
          throw new Error(
            `Duplicate bundled coupon id "${item.id}" in src/data/coupons.json.`,
          )
        }
        seenCouponIds.add(item.id)
      }
    }
  }

  return data
}

export const gameContent: GameContent = validateContent(
  rawContent as unknown as GameContent,
)

/** Flat ordered list of all individual vouchers that can live in the wallet */
export const allWalletCoupons: CouponItem[] = gameContent.coupons.flatMap(
  expandPrizeToWalletCoupons,
)
