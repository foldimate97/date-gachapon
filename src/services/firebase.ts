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

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() ?? '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ?? '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() ?? '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ?? '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ?? '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() ?? '',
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
