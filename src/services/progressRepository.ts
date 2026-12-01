import { doc, getDoc, setDoc } from 'firebase/firestore'
import type {
  AuthUser,
  ProgressRepository,
  UnlockedCouponRecord,
  UserProgress,
} from '../types/game'
import { getFirebaseDb } from './firebase'

const LOCAL_STORAGE_PREFIX = 'holiday-date-gachapon:v1:progress:'

export function createDefaultProgress(user: AuthUser): UserProgress {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    hasSeenOnboarding: false,
    coins: 0,
    answeredQuizIds: [],
    pendingCapsuleCouponId: null,
    pendingCapsuleCracked: false,
    unlockedCoupons: [],
    updatedAt: new Date().toISOString(),
  }
}

function normalizeUnlockedCoupons(raw: unknown): UnlockedCouponRecord[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter(
      (item): item is Record<string, unknown> =>
        typeof item === 'object' && item !== null && typeof item.couponId === 'string',
    )
    .map((item) => ({
      couponId: String(item.couponId),
      unlockedAt:
        typeof item.unlockedAt === 'string'
          ? item.unlockedAt
          : new Date().toISOString(),
      redeemedAt: typeof item.redeemedAt === 'string' ? item.redeemedAt : null,
    }))
}

export function normalizeProgress(
  raw: Partial<UserProgress> | undefined | null,
  user: AuthUser,
): UserProgress {
  const base = createDefaultProgress(user)
  if (!raw) return base

  return {
    uid: user.uid,
    email: user.email ?? raw.email ?? null,
    displayName: user.displayName ?? raw.displayName ?? null,
    hasSeenOnboarding: Boolean(raw.hasSeenOnboarding),
    coins: typeof raw.coins === 'number' && Number.isFinite(raw.coins)
      ? Math.max(0, Math.floor(raw.coins))
      : 0,
    answeredQuizIds: Array.isArray(raw.answeredQuizIds)
      ? raw.answeredQuizIds.filter((id): id is string => typeof id === 'string')
      : [],
    pendingCapsuleCouponId:
      typeof raw.pendingCapsuleCouponId === 'string'
        ? raw.pendingCapsuleCouponId
        : null,
    pendingCapsuleCracked: Boolean(
      raw.pendingCapsuleCouponId && raw.pendingCapsuleCracked,
    ),
    unlockedCoupons: normalizeUnlockedCoupons(raw.unlockedCoupons),
    updatedAt:
      typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString(),
  }
}

export class LocalProgressRepository implements ProgressRepository {
  readonly mode = 'local' as const

  private keyFor(uid: string): string {
    return `${LOCAL_STORAGE_PREFIX}${uid}`
  }

  async load(user: AuthUser): Promise<UserProgress> {
    try {
      const raw = window.localStorage.getItem(this.keyFor(user.uid))
      if (!raw) {
        const fresh = createDefaultProgress(user)
        await this.save(fresh)
        return fresh
      }
      const parsed = JSON.parse(raw) as Partial<UserProgress>
      return normalizeProgress(parsed, user)
    } catch {
      return createDefaultProgress(user)
    }
  }

  async save(progress: UserProgress): Promise<void> {
    try {
      window.localStorage.setItem(
        this.keyFor(progress.uid),
        JSON.stringify({
          ...progress,
          updatedAt: new Date().toISOString(),
        }),
      )
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }

  async reset(user: AuthUser): Promise<UserProgress> {
    const fresh = createDefaultProgress(user)
    await this.save(fresh)
    return fresh
  }
}

export class FirestoreProgressRepository implements ProgressRepository {
  readonly mode = 'firestore' as const
  private readonly localCache = new LocalProgressRepository()

  async load(user: AuthUser): Promise<UserProgress> {
    const db = getFirebaseDb()
    if (!db) {
      return this.localCache.load(user)
    }

    try {
      const ref = doc(db, 'users', user.uid)
      const snapshot = await getDoc(ref)
      if (!snapshot.exists()) {
        const fresh = createDefaultProgress(user)
        await setDoc(ref, fresh)
        await this.localCache.save(fresh)
        return fresh
      }
      const normalized = normalizeProgress(
        snapshot.data() as Partial<UserProgress>,
        user,
      )
      await this.localCache.save(normalized)
      return normalized
    } catch {
      // Fall back to last cached local state if temporarily offline
      return this.localCache.load(user)
    }
  }

  async save(progress: UserProgress): Promise<void> {
    const stamped: UserProgress = {
      ...progress,
      updatedAt: new Date().toISOString(),
    }
    await this.localCache.save(stamped)

    const db = getFirebaseDb()
    if (!db) return

    const ref = doc(db, 'users', progress.uid)
    await setDoc(ref, stamped)
  }

  async reset(user: AuthUser): Promise<UserProgress> {
    const fresh = createDefaultProgress(user)
    await this.save(fresh)
    return fresh
  }
}

const localRepository = new LocalProgressRepository()
const firestoreRepository = new FirestoreProgressRepository()

export function getProgressRepository(user: AuthUser): ProgressRepository {
  if (user.isDevUser || !getFirebaseDb()) {
    return localRepository
  }
  return firestoreRepository
}
