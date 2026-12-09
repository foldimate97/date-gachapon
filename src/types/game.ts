export type QuizOptionTone = 'gold' | 'sage' | 'blush'

export type WalletTheme =
  | 'gold-stripe'
  | 'evergreen'
  | 'cranberry'
  | 'blush-ribbon'

export type CapsuleStyle =
  | 'cranberry-stripe'
  | 'evergreen-dots'
  | 'gold-ribbon'
  | 'blush-stripe'
  | 'frost-star'

export type OnboardingIllustration = 'gift-tag' | 'gachapon-mini' | 'wallet-mini'

export type QuizIllustration =
  | 'first-date-table'
  | 'storefront-kiss'
  | 'after-kiss-cravings'
  | 'cold-spring-river'
  | 'canada-trip'
  | 'cinema-date'
  | 'bar-football'
  | 'baseball-stadium'
  | 'bagel-shop'
  | 'shared-drink'
  | 'final-gift-promise'
  | 'winter-couple'
  | 'coffee-mugs'
  | 'snowy-walk'
  | 'cozy-home'

export interface GameMeta {
  appTitle: string
  subtitle: string
  recipientName: string
  signInGreeting: string
  allCollectedTitle: string
  allCollectedBody: string
}

export interface GameSettings {
  coinsPerCorrectAnswer: number
  coinsPerPull: number
  shuffleCoupons: boolean
  defaultValidity: string
}

export interface OnboardingSlide {
  id: string
  eyebrow: string
  title: string
  body: string
  illustration: OnboardingIllustration
}

export interface OnboardingConfig {
  envelopeTo: string
  envelopePrompt: string
  ctaLabel: string
  slides: OnboardingSlide[]
}

export interface QuizOption {
  id: string
  label: string
  emoji?: string
  tone: QuizOptionTone
}

export interface QuizWrongAlert {
  /** 'red-box' (default) renders a large centered red box; 'emoji-pop' renders a giant centered emoji */
  variant?: 'red-box' | 'emoji-pop'
  title?: string
  emoji?: string
  subtitle?: string
  dismissLabel?: string
}

export interface QuizItem {
  id: string
  question: string
  subtitle?: string
  /** Optional relative path inside public/, e.g. "photos/first-date.jpg" */
  image: string | null
  /** Optional CSS object-position for real photos inside the Polaroid card (e.g. "50% 28%") */
  imagePosition?: string
  illustration: QuizIllustration
  options: QuizOption[]
  correctOptionId: string
  /** When true, every option counts as correct and awards coins */
  allOptionsCorrect?: boolean
  /** When true, this question is always held back until all other questions are answered */
  alwaysLast?: boolean
  wrongQuips?: Partial<Record<string, string>>
  /** Optional dramatic center-screen modal/emoji reaction for specific wrong option IDs */
  wrongAlerts?: Partial<Record<string, QuizWrongAlert>>
  defaultWrongQuip: string
  correctNote: string
  /** Optional per-option celebratory/teasing message when correct (useful with allOptionsCorrect) */
  correctNotes?: Partial<Record<string, string>>
}

export type CouponRarity = 'basic' | 'rare' | 'grand'

export interface CouponBundleItem {
  id: string
  eyebrow: string
  title: string
  description?: string
  barcodeCode: string
}

export interface CouponItem {
  id: string
  eyebrow: string
  title: string
  emoji: string
  description: string
  /** Optional small readable condition/fine print (e.g. "*Maximum $50 value") */
  finePrint?: string
  /** Visual emphasis tier: basic rewards vs rare & grand prizes */
  rarity?: CouponRarity
  /** Optional foil badge text shown on rare/grand prizes */
  rarityLabel?: string
  validity?: string
  barcodeCode: string
  walletTheme: WalletTheme
  capsuleStyle: CapsuleStyle
  /** When set, unlocking this capsule pops up a fanned bundle and saves each voucher separately to the wallet */
  bundle?: CouponBundleItem[]
}

export interface GameContent {
  meta: GameMeta
  settings: GameSettings
  onboarding: OnboardingConfig
  quizzes: QuizItem[]
  coupons: CouponItem[]
}

export interface UnlockedCouponRecord {
  couponId: string
  unlockedAt: string
  redeemedAt: string | null
}

export interface UserProgress {
  uid: string
  email: string | null
  displayName: string | null
  hasSeenOnboarding: boolean
  coins: number
  answeredQuizIds: string[]
  /** Coupon ID dropped by the machine but not yet cracked/saved to wallet */
  pendingCapsuleCouponId: string | null
  /** Whether the pending capsule has already been cracked open */
  pendingCapsuleCracked: boolean
  /** Ordered list of unlocked coupons saved into the wallet */
  unlockedCoupons: UnlockedCouponRecord[]
  updatedAt: string
}

export interface AuthUser {
  uid: string
  email: string | null
  displayName: string | null
  photoURL?: string | null
  isDevUser?: boolean
}

export type AuthStatus = 'loading' | 'signed-out' | 'unauthorized' | 'signed-in'

export type ScreenId =
  | 'signin'
  | 'onboarding'
  | 'quiz'
  | 'machine'
  | 'reveal'
  | 'wallet'
  | 'redeem'

export interface ProgressRepository {
  readonly mode: 'firestore' | 'local'
  load(user: AuthUser): Promise<UserProgress>
  save(progress: UserProgress): Promise<void>
  reset(user: AuthUser): Promise<UserProgress>
}
