import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  allWalletCoupons,
  expandPrizeToWalletCoupons,
  gameContent,
  isPrizeOwned,
} from '../data/loadContent'
import {
  isEmailAllowed,
  isFirebaseConfigured,
  resolvePendingRedirectSignIn,
  signInWithGoogleAccount,
  signOutFirebase,
  subscribeToFirebaseAuth,
} from '../services/firebase'
import {
  createDefaultProgress,
  getProgressRepository,
} from '../services/progressRepository'
import type {
  AuthStatus,
  AuthUser,
  CouponItem,
  GameContent,
  QuizItem,
  QuizWrongAlert,
  ScreenId,
  UnlockedCouponRecord,
  UserProgress,
} from '../types/game'

const DEV_SESSION_KEY = 'holiday-date-gachapon:v1:dev-session'

const DEV_USER: AuthUser = {
  uid: 'local-preview-user',
  email: 'preview@holiday.local',
  displayName: gameContent.meta.recipientName,
  isDevUser: true,
}

export interface QuizAnswerResult {
  correct: boolean
  message: string
  earnedCoins: number
  alertModal?: QuizWrongAlert
}

interface GameContextValue {
  content: GameContent
  allWalletCoupons: CouponItem[]
  isDevMode: boolean
  isFirebaseConfigured: boolean
  storageMode: 'firestore' | 'local'
  authStatus: AuthStatus
  authError: string | null
  syncError: string | null
  user: AuthUser | null
  progress: UserProgress
  activeScreen: ScreenId
  selectedCouponId: string | null
  currentQuiz: QuizItem
  currentQuizIndex: number
  remainingCoupons: CouponItem[]
  pendingCoupon: CouponItem | null
  canAffordPull: boolean
  allCouponsCollected: boolean
  setActiveScreen: (screen: ScreenId) => void
  openRedeemCoupon: (couponId: string) => void
  getCouponById: (couponId: string) => CouponItem | undefined
  getUnlockedRecord: (couponId: string) => UnlockedCouponRecord | undefined
  signInWithGoogle: () => Promise<void>
  signInAsDevUser: () => Promise<void>
  signOut: () => Promise<void>
  completeOnboarding: () => void
  openOnboardingGuide: () => void
  answerQuiz: (quizId: string, optionId: string) => QuizAnswerResult
  advanceToNextQuiz: () => void
  insertCoinsAndPull: () => CouponItem | null
  crackPendingCapsule: () => void
  savePendingCapsuleToWallet: () => void
  redeemCoupon: (couponId: string) => void
  // ?dev=true testing actions
  devResetAll: () => Promise<void>
  devReplayOnboarding: () => void
  devAddCoins: (amount: number) => void
  devFillCoins: () => void
  devUnlockNext: () => void
  devUnlockAll: () => void
  devUnredeemAll: () => void
  devJumpTo: (
    screen: ScreenId,
    options?: { pendingCracked?: boolean },
  ) => void
}

const GameContext = createContext<GameContextValue | null>(null)

function readDevModeFromUrl(): boolean {
  if (typeof window === 'undefined') return false
  const params = new URLSearchParams(window.location.search)
  return params.get('dev') === 'true'
}

export function GameProvider({ children }: { children: ReactNode }) {
  const isDevMode = useMemo(() => readDevModeFromUrl(), [])
  const [authStatus, setAuthStatus] = useState<AuthStatus>('loading')
  const [authError, setAuthError] = useState<string | null>(null)
  const [syncError, setSyncError] = useState<string | null>(null)
  const [user, setUser] = useState<AuthUser | null>(null)
  const [progress, setProgress] = useState<UserProgress>(() =>
    createDefaultProgress(DEV_USER),
  )
  const [activeScreen, setActiveScreenState] = useState<ScreenId>('signin')
  const [selectedCouponId, setSelectedCouponId] = useState<string | null>(null)
  const [quizCursor, setQuizCursor] = useState<number>(0)

  const progressRef = useRef<UserProgress>(progress)
  progressRef.current = progress
  const userRef = useRef<AuthUser | null>(user)
  userRef.current = user

  const storageMode: 'firestore' | 'local' =
    user && !user.isDevUser && isFirebaseConfigured ? 'firestore' : 'local'

  const persistProgress = useCallback(async (next: UserProgress, activeUser: AuthUser | null) => {
    if (!activeUser) return
    try {
      const repo = getProgressRepository(activeUser)
      await repo.save(next)
      setSyncError(null)
    } catch {
      setSyncError('Saved on this device; will sync when back online.')
    }
  }, [])

  const updateProgress = useCallback(
    (updater: (prev: UserProgress) => UserProgress): UserProgress => {
      const next: UserProgress = {
        ...updater(progressRef.current),
        updatedAt: new Date().toISOString(),
      }
      progressRef.current = next
      setProgress(next)
      void persistProgress(next, userRef.current)
      return next
    },
    [persistProgress],
  )

  const hydrateForUser = useCallback(async (signedInUser: AuthUser) => {
    setUser(signedInUser)
    userRef.current = signedInUser
    const repo = getProgressRepository(signedInUser)
    const loaded = await repo.load(signedInUser)
    progressRef.current = loaded
    setProgress(loaded)
    setAuthStatus('signed-in')
    setAuthError(null)

    // Pick first unanswered non-alwaysLast quiz first; only show alwaysLast once all others are done
    const firstRegularUnansweredIdx = gameContent.quizzes.findIndex(
      (quiz) => !quiz.alwaysLast && !loaded.answeredQuizIds.includes(quiz.id),
    )
    const firstFinalUnansweredIdx = gameContent.quizzes.findIndex(
      (quiz) => quiz.alwaysLast && !loaded.answeredQuizIds.includes(quiz.id),
    )
    const initialIdx =
      firstRegularUnansweredIdx >= 0
        ? firstRegularUnansweredIdx
        : firstFinalUnansweredIdx >= 0
          ? firstFinalUnansweredIdx
          : 0
    setQuizCursor(initialIdx)

    // Land the user cleanly on the right screen
    if (!loaded.hasSeenOnboarding) {
      setActiveScreenState('onboarding')
    } else if (loaded.pendingCapsuleCouponId) {
      setActiveScreenState('reveal')
    } else if (loaded.coins >= gameContent.settings.coinsPerPull) {
      setActiveScreenState('machine')
    } else {
      setActiveScreenState('quiz')
    }
  }, [])

  useEffect(() => {
    let active = true

    async function bootstrapAuth() {
      // If user previously entered local preview while ?dev=true or Firebase not configured
      const hasLocalPreviewSession =
        window.sessionStorage.getItem(DEV_SESSION_KEY) === 'true'

      if (!isFirebaseConfigured) {
        if (hasLocalPreviewSession && active) {
          await hydrateForUser(DEV_USER)
        } else if (active) {
          setAuthStatus('signed-out')
          setActiveScreenState('signin')
        }
        return
      }

      await resolvePendingRedirectSignIn()
    }

    void bootstrapAuth()

    if (!isFirebaseConfigured) {
      return () => {
        active = false
      }
    }

    const unsubscribe = subscribeToFirebaseAuth((firebaseUser) => {
      if (!active) return

      if (!firebaseUser) {
        const hasLocalPreviewSession =
          isDevMode && window.sessionStorage.getItem(DEV_SESSION_KEY) === 'true'
        if (hasLocalPreviewSession) {
          void hydrateForUser(DEV_USER)
          return
        }
        setUser(null)
        userRef.current = null
        setAuthStatus('signed-out')
        setActiveScreenState('signin')
        return
      }

      if (!isEmailAllowed(firebaseUser.email)) {
        setUser(firebaseUser)
        userRef.current = firebaseUser
        setAuthStatus('unauthorized')
        setActiveScreenState('signin')
        return
      }

      void hydrateForUser(firebaseUser)
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [hydrateForUser, isDevMode])

  const setActiveScreen = useCallback((screen: ScreenId) => {
    setActiveScreenState(screen)
  }, [])

  const openRedeemCoupon = useCallback((couponId: string) => {
    setSelectedCouponId(couponId)
    setActiveScreenState('redeem')
  }, [])

  const getCouponById = useCallback((couponId: string) => {
    return (
      allWalletCoupons.find((c) => c.id === couponId) ??
      gameContent.coupons.find((c) => c.id === couponId)
    )
  }, [])

  const getUnlockedRecord = useCallback(
    (couponId: string) => {
      return progress.unlockedCoupons.find((u) => u.couponId === couponId)
    },
    [progress.unlockedCoupons],
  )

  const remainingCoupons = useMemo(() => {
    const ownedIds = new Set(progress.unlockedCoupons.map((u) => u.couponId))
    if (progress.pendingCapsuleCouponId) {
      ownedIds.add(progress.pendingCapsuleCouponId)
    }
    return gameContent.coupons.filter((c) => !isPrizeOwned(c, ownedIds))
  }, [progress.unlockedCoupons, progress.pendingCapsuleCouponId])

  const pendingCoupon = useMemo(() => {
    if (!progress.pendingCapsuleCouponId) return null
    return (
      gameContent.coupons.find(
        (c) => c.id === progress.pendingCapsuleCouponId,
      ) ?? null
    )
  }, [progress.pendingCapsuleCouponId])

  const allCouponsCollected =
    remainingCoupons.length === 0 && !progress.pendingCapsuleCouponId

  const canAffordPull =
    progress.coins >= gameContent.settings.coinsPerPull &&
    remainingCoupons.length > 0 &&
    !progress.pendingCapsuleCouponId

  const currentQuizIndex =
    ((quizCursor % gameContent.quizzes.length) + gameContent.quizzes.length) %
    gameContent.quizzes.length
  const currentQuiz = gameContent.quizzes[currentQuizIndex]

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null)
    try {
      await signInWithGoogleAccount()
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to sign in with Google.'
      setAuthError(message)
    }
  }, [])

  const signInAsDevUser = useCallback(async () => {
    setAuthError(null)
    window.sessionStorage.setItem(DEV_SESSION_KEY, 'true')
    await hydrateForUser(DEV_USER)
  }, [hydrateForUser])

  const signOut = useCallback(async () => {
    window.sessionStorage.removeItem(DEV_SESSION_KEY)
    if (isFirebaseConfigured && userRef.current && !userRef.current.isDevUser) {
      await signOutFirebase()
    }
    setUser(null)
    userRef.current = null
    setSelectedCouponId(null)
    setAuthStatus('signed-out')
    setActiveScreenState('signin')
  }, [])

  const completeOnboarding = useCallback(() => {
    const next = updateProgress((prev) => ({
      ...prev,
      hasSeenOnboarding: true,
    }))
    if (next.pendingCapsuleCouponId) {
      setActiveScreenState('reveal')
    } else if (next.coins >= gameContent.settings.coinsPerPull) {
      setActiveScreenState('machine')
    } else {
      setActiveScreenState('quiz')
    }
  }, [updateProgress])

  const openOnboardingGuide = useCallback(() => {
    setActiveScreenState('onboarding')
  }, [])

  const answerQuiz = useCallback(
    (quizId: string, optionId: string): QuizAnswerResult => {
      const quiz = gameContent.quizzes.find((q) => q.id === quizId)
      if (!quiz) {
        return { correct: false, message: 'Question not found.', earnedCoins: 0 }
      }

      const isCorrect = quiz.allOptionsCorrect
        ? true
        : optionId === quiz.correctOptionId

      if (!isCorrect) {
        const quip = quiz.wrongQuips?.[optionId] ?? quiz.defaultWrongQuip
        const alertModal = quiz.wrongAlerts?.[optionId]
        return { correct: false, message: quip, earnedCoins: 0, alertModal }
      }

      const alreadyAnswered = progressRef.current.answeredQuizIds.includes(quizId)
      const allQuizzesAnswered =
        progressRef.current.answeredQuizIds.length >= gameContent.quizzes.length

      // Award coins on first answer, OR if all unique quizzes are exhausted and coupons remain
      const shouldAwardCoin = !alreadyAnswered || allQuizzesAnswered
      const earnedCoins = shouldAwardCoin
        ? gameContent.settings.coinsPerCorrectAnswer
        : 0

      updateProgress((prev) => ({
        ...prev,
        coins: prev.coins + earnedCoins,
        answeredQuizIds: prev.answeredQuizIds.includes(quizId)
          ? prev.answeredQuizIds
          : [...prev.answeredQuizIds, quizId],
      }))

      return {
        correct: true,
        message: quiz.correctNotes?.[optionId] ?? quiz.correctNote,
        earnedCoins,
      }
    },
    [updateProgress],
  )

  const advanceToNextQuiz = useCallback(() => {
    const total = gameContent.quizzes.length
    const answered = new Set(progressRef.current.answeredQuizIds)

    // 1. Prefer the next unanswered regular (non-alwaysLast) quiz first
    for (let offset = 1; offset <= total; offset += 1) {
      const idx = (currentQuizIndex + offset) % total
      const candidate = gameContent.quizzes[idx]
      if (!candidate.alwaysLast && !answered.has(candidate.id)) {
        setQuizCursor(idx)
        return
      }
    }

    // 2. Once every other question is answered, reveal the alwaysLast final question
    for (let offset = 1; offset <= total; offset += 1) {
      const idx = (currentQuizIndex + offset) % total
      const candidate = gameContent.quizzes[idx]
      if (candidate.alwaysLast && !answered.has(candidate.id)) {
        setQuizCursor(idx)
        return
      }
    }

    setQuizCursor((prev) => (prev + 1) % total)
  }, [currentQuizIndex])

  const insertCoinsAndPull = useCallback((): CouponItem | null => {
    const current = progressRef.current
    if (current.pendingCapsuleCouponId) {
      const existing = gameContent.coupons.find(
        (c) => c.id === current.pendingCapsuleCouponId,
      )
      return existing ?? null
    }

    if (current.coins < gameContent.settings.coinsPerPull) {
      return null
    }

    const ownedIds = new Set(current.unlockedCoupons.map((u) => u.couponId))
    const pool = gameContent.coupons.filter((c) => !isPrizeOwned(c, ownedIds))
    if (pool.length === 0) {
      return null
    }

    const selected = gameContent.settings.shuffleCoupons
      ? pool[Math.floor(Math.random() * pool.length)]
      : pool[0]

    // Persist immediately so refreshing Safari mid-animation never loses the capsule
    updateProgress((prev) => ({
      ...prev,
      coins: Math.max(0, prev.coins - gameContent.settings.coinsPerPull),
      pendingCapsuleCouponId: selected.id,
      pendingCapsuleCracked: false,
    }))

    return selected
  }, [updateProgress])

  const crackPendingCapsule = useCallback(() => {
    if (!progressRef.current.pendingCapsuleCouponId) return
    updateProgress((prev) => ({
      ...prev,
      pendingCapsuleCracked: true,
    }))
  }, [updateProgress])

  const savePendingCapsuleToWallet = useCallback(() => {
    const pendingId = progressRef.current.pendingCapsuleCouponId
    if (!pendingId) {
      setActiveScreenState('wallet')
      return
    }

    const prize = gameContent.coupons.find((c) => c.id === pendingId)
    const expandedVouchers = prize
      ? expandPrizeToWalletCoupons(prize)
      : []

    updateProgress((prev) => {
      const existingIds = new Set(prev.unlockedCoupons.map((item) => item.couponId))
      const now = new Date().toISOString()
      const newRecords: UnlockedCouponRecord[] = expandedVouchers
        .filter((v) => !existingIds.has(v.id))
        .map((v) => ({
          couponId: v.id,
          unlockedAt: now,
          redeemedAt: null,
        }))

      return {
        ...prev,
        pendingCapsuleCouponId: null,
        pendingCapsuleCracked: false,
        unlockedCoupons: [...prev.unlockedCoupons, ...newRecords],
      }
    })

    setActiveScreenState('wallet')
  }, [updateProgress])

  const redeemCoupon = useCallback(
    (couponId: string) => {
      updateProgress((prev) => ({
        ...prev,
        unlockedCoupons: prev.unlockedCoupons.map((item) =>
          item.couponId === couponId && !item.redeemedAt
            ? { ...item, redeemedAt: new Date().toISOString() }
            : item,
        ),
      }))
    },
    [updateProgress],
  )

  // --- ?dev=true testing helpers ---

  const devResetAll = useCallback(async () => {
    const activeUser = userRef.current ?? DEV_USER
    const repo = getProgressRepository(activeUser)
    const fresh = await repo.reset(activeUser)
    progressRef.current = fresh
    setProgress(fresh)
    setQuizCursor(0)
    setSelectedCouponId(null)
    if (authStatus === 'signed-in') {
      setActiveScreenState('onboarding')
    }
  }, [authStatus])

  const devReplayOnboarding = useCallback(() => {
    updateProgress((prev) => ({
      ...prev,
      hasSeenOnboarding: false,
    }))
    setActiveScreenState('onboarding')
  }, [updateProgress])

  const devAddCoins = useCallback(
    (amount: number) => {
      updateProgress((prev) => ({
        ...prev,
        coins: Math.max(0, prev.coins + amount),
      }))
    },
    [updateProgress],
  )

  const devFillCoins = useCallback(() => {
    updateProgress((prev) => ({
      ...prev,
      coins: Math.max(prev.coins, gameContent.settings.coinsPerPull),
    }))
  }, [updateProgress])

  const devUnlockNext = useCallback(() => {
    const current = progressRef.current
    const owned = new Set(current.unlockedCoupons.map((u) => u.couponId))
    const nextPrize = gameContent.coupons.find((c) => !isPrizeOwned(c, owned))
    if (!nextPrize) return

    const expanded = expandPrizeToWalletCoupons(nextPrize)
    const now = new Date().toISOString()

    updateProgress((prev) => {
      const existingIds = new Set(prev.unlockedCoupons.map((u) => u.couponId))
      const newRecords: UnlockedCouponRecord[] = expanded
        .filter((v) => !existingIds.has(v.id))
        .map((v) => ({
          couponId: v.id,
          unlockedAt: now,
          redeemedAt: null,
        }))

      return {
        ...prev,
        pendingCapsuleCouponId:
          prev.pendingCapsuleCouponId === nextPrize.id
            ? null
            : prev.pendingCapsuleCouponId,
        unlockedCoupons: [...prev.unlockedCoupons, ...newRecords],
      }
    })
  }, [updateProgress])

  const devUnlockAll = useCallback(() => {
    updateProgress((prev) => {
      const existingMap = new Map(
        prev.unlockedCoupons.map((u) => [u.couponId, u]),
      )
      const now = new Date().toISOString()
      const allRecords: UnlockedCouponRecord[] = allWalletCoupons.map(
        (coupon) =>
          existingMap.get(coupon.id) ?? {
            couponId: coupon.id,
            unlockedAt: now,
            redeemedAt: null,
          },
      )
      return {
        ...prev,
        pendingCapsuleCouponId: null,
        pendingCapsuleCracked: false,
        unlockedCoupons: allRecords,
      }
    })
  }, [updateProgress])

  const devUnredeemAll = useCallback(() => {
    updateProgress((prev) => ({
      ...prev,
      unlockedCoupons: prev.unlockedCoupons.map((u) => ({
        ...u,
        redeemedAt: null,
      })),
    }))
  }, [updateProgress])

  const devJumpTo = useCallback(
    (screen: ScreenId, options?: { pendingCracked?: boolean }) => {
      if (screen === 'signin') {
        setActiveScreenState('signin')
        return
      }

      // Ensure signed-in dev profile when jumping directly into app screens
      if (!userRef.current) {
        window.sessionStorage.setItem(DEV_SESSION_KEY, 'true')
        setUser(DEV_USER)
        userRef.current = DEV_USER
        setAuthStatus('signed-in')
      }

      if (screen === 'reveal') {
        const current = progressRef.current
        const owned = new Set(current.unlockedCoupons.map((u) => u.couponId))
        const fallbackCoupon =
          gameContent.coupons.find((c) => !isPrizeOwned(c, owned)) ??
          gameContent.coupons[0]

        updateProgress((prev) => ({
          ...prev,
          hasSeenOnboarding: true,
          pendingCapsuleCouponId:
            prev.pendingCapsuleCouponId ?? fallbackCoupon.id,
          pendingCapsuleCracked: Boolean(options?.pendingCracked),
        }))
        setActiveScreenState('reveal')
        return
      }

      if (screen === 'redeem') {
        const current = progressRef.current
        const validIds = new Set(allWalletCoupons.map((c) => c.id))
        const firstUnlocked = current.unlockedCoupons.find((u) =>
          validIds.has(u.couponId),
        )?.couponId
        if (!firstUnlocked) {
          const first = allWalletCoupons[0]
          updateProgress((prev) => ({
            ...prev,
            hasSeenOnboarding: true,
            unlockedCoupons: [
              {
                couponId: first.id,
                unlockedAt: new Date().toISOString(),
                redeemedAt: null,
              },
            ],
          }))
          setSelectedCouponId(first.id)
        } else {
          if (!current.hasSeenOnboarding) {
            updateProgress((prev) => ({ ...prev, hasSeenOnboarding: true }))
          }
          setSelectedCouponId(firstUnlocked)
        }
        setActiveScreenState('redeem')
        return
      }

      if (screen !== 'onboarding' && !progressRef.current.hasSeenOnboarding) {
        updateProgress((prev) => ({ ...prev, hasSeenOnboarding: true }))
      }

      setActiveScreenState(screen)
    },
    [updateProgress],
  )

  const value = useMemo<GameContextValue>(
    () => ({
      content: gameContent,
      allWalletCoupons,
      isDevMode,
      isFirebaseConfigured,
      storageMode,
      authStatus,
      authError,
      syncError,
      user,
      progress,
      activeScreen,
      selectedCouponId,
      currentQuiz,
      currentQuizIndex,
      remainingCoupons,
      pendingCoupon,
      canAffordPull,
      allCouponsCollected,
      setActiveScreen,
      openRedeemCoupon,
      getCouponById,
      getUnlockedRecord,
      signInWithGoogle,
      signInAsDevUser,
      signOut,
      completeOnboarding,
      openOnboardingGuide,
      answerQuiz,
      advanceToNextQuiz,
      insertCoinsAndPull,
      crackPendingCapsule,
      savePendingCapsuleToWallet,
      redeemCoupon,
      devResetAll,
      devReplayOnboarding,
      devAddCoins,
      devFillCoins,
      devUnlockNext,
      devUnlockAll,
      devUnredeemAll,
      devJumpTo,
    }),
    [
      isDevMode,
      storageMode,
      authStatus,
      authError,
      syncError,
      user,
      progress,
      activeScreen,
      selectedCouponId,
      currentQuiz,
      currentQuizIndex,
      remainingCoupons,
      pendingCoupon,
      canAffordPull,
      allCouponsCollected,
      setActiveScreen,
      openRedeemCoupon,
      getCouponById,
      getUnlockedRecord,
      signInWithGoogle,
      signInAsDevUser,
      signOut,
      completeOnboarding,
      openOnboardingGuide,
      answerQuiz,
      advanceToNextQuiz,
      insertCoinsAndPull,
      crackPendingCapsule,
      savePendingCapsuleToWallet,
      redeemCoupon,
      devResetAll,
      devReplayOnboarding,
      devAddCoins,
      devFillCoins,
      devUnlockNext,
      devUnlockAll,
      devUnredeemAll,
      devJumpTo,
    ],
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext)
  if (!ctx) {
    throw new Error('useGame must be used inside a GameProvider.')
  }
  return ctx
}
