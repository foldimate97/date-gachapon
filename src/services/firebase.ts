import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app'
import {
  browserLocalPersistence,
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'
import type { AuthUser } from '../types/game'

const CONFIG_KEYS = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
] as const

type FirebaseConfigKey = (typeof CONFIG_KEYS)[number]

function parseFirebaseConfigBlob(
  raw: string,
): Partial<Record<FirebaseConfigKey, string>> {
  const result: Partial<Record<FirebaseConfigKey, string>> = {}
  if (!raw.trim()) return result

  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    for (const key of CONFIG_KEYS) {
      if (typeof parsed[key] === 'string' && parsed[key].trim()) {
        result[key] = parsed[key].trim()
      }
    }
    if (Object.keys(result).length > 0) return result
  } catch {
    // Handle pasted JS snippet (const firebaseConfig = { apiKey: "...", ... })
  }

  for (const key of CONFIG_KEYS) {
    const match = raw.match(
      new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']+)["']`),
    )
    if (match?.[1]?.trim()) {
      result[key] = match[1].trim()
    }
  }

  return result
}

const blobConfig = parseFirebaseConfigBlob(
  import.meta.env.VITE_FIREBASE_CONFIG ?? '',
)

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY?.trim() || blobConfig.apiKey || '',
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ||
    blobConfig.authDomain ||
    '',
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() ||
    blobConfig.projectId ||
    '',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ||
    blobConfig.storageBucket ||
    '',
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ||
    blobConfig.messagingSenderId ||
    '',
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID?.trim() || blobConfig.appId || '',
}

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
)

const allowedEmailsRaw = import.meta.env.VITE_ALLOWED_EMAILS?.trim() ?? ''
const allowedEmailSet = new Set(
  allowedEmailsRaw
    .split(',')
    .map((entry: string) => entry.trim().toLowerCase())
    .filter(Boolean),
)

export function isEmailAllowed(email: string | null | undefined): boolean {
  if (allowedEmailSet.size === 0) return true
  if (!email) return false
  return allowedEmailSet.has(email.trim().toLowerCase())
}

let appInstance: FirebaseApp | null = null
let authInstance: Auth | null = null
let dbInstance: Firestore | null = null

if (isFirebaseConfigured) {
  appInstance = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
  authInstance = getAuth(appInstance)
  dbInstance = getFirestore(appInstance)
  void setPersistence(authInstance, browserLocalPersistence).catch(() => {
    // Safari private mode can reject indexedDB persistence; memory persistence still works.
  })
}

export function getFirebaseAuth(): Auth | null {
  return authInstance
}

export function getFirebaseDb(): Firestore | null {
  return dbInstance
}

export function toAuthUser(user: User): AuthUser {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
  }
}

export async function signInWithGoogleAccount(): Promise<AuthUser | null> {
  if (!authInstance) {
    throw new Error('Firebase is not configured yet.')
  }

  const provider = new GoogleAuthProvider()
  provider.setCustomParameters({ prompt: 'select_account' })

  try {
    const result = await signInWithPopup(authInstance, provider)
    return toAuthUser(result.user)
  } catch (err: unknown) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : ''

    // iOS Safari / standalone PWA often blocks popups -> fall back cleanly to redirect
    if (
      code === 'auth/popup-blocked' ||
      code === 'auth/operation-not-supported-in-this-environment'
    ) {
      await signInWithRedirect(authInstance, provider)
      return null
    }
    throw err
  }
}

export async function resolvePendingRedirectSignIn(): Promise<void> {
  if (!authInstance) return
  try {
    await getRedirectResult(authInstance)
  } catch {
    // Redirect errors surface naturally via sign-in screen if user retries.
  }
}

export function subscribeToFirebaseAuth(
  callback: (user: AuthUser | null) => void,
): () => void {
  if (!authInstance) {
    return () => {}
  }
  return onAuthStateChanged(authInstance, (user) => {
    callback(user ? toAuthUser(user) : null)
  })
}

export async function signOutFirebase(): Promise<void> {
  if (!authInstance) return
  await signOut(authInstance)
}
