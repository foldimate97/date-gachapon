import { useState } from 'react'
import { useGame } from '../store/GameContext'
import {
  CapsuleEmblem,
  HollySprig,
  SnowflakeDot,
} from '../components/HolidayAccents'

export function SignInScreen() {
  const {
    content,
    authStatus,
    authError,
    isFirebaseConfigured,
    isDevMode,
    user,
    signInWithGoogle,
    signInAsDevUser,
    signOut,
  } = useGame()

  const [busy, setBusy] = useState(false)

  const handleGoogleSignIn = async () => {
    setBusy(true)
    try {
      await signInWithGoogle()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex-1 flex flex-col justify-center py-4">
      <div className="stationery-card relative rounded-[28px] px-6 py-10 flex flex-col items-center text-center overflow-hidden">
        {/* Corner holly accents */}
        <HollySprig className="w-8 h-8 absolute top-3 left-3" />
        <HollySprig className="w-8 h-8 absolute top-3 right-3" flip />
        <HollySprig className="w-7 h-7 absolute bottom-3 left-3 opacity-85" />
        <HollySprig className="w-7 h-7 absolute bottom-3 right-3 opacity-85" flip />

        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-ink-muted font-semibold mb-4">
          <SnowflakeDot className="w-3.5 h-3.5" />
          <span>{content.meta.subtitle}</span>
          <SnowflakeDot className="w-3.5 h-3.5" />
        </div>

        <h1 className="font-display text-[32px] leading-[1.12] font-semibold tracking-tight text-ink mb-3">
          {content.meta.appTitle}
        </h1>

        <p className="font-display italic text-[15px] text-ink-muted max-w-[230px] leading-relaxed mb-7">
          {content.meta.signInGreeting}
        </p>

        <div className="mb-8">
          <CapsuleEmblem style="gold-ribbon" className="w-14 h-14" />
        </div>

        {authStatus === 'unauthorized' ? (
          <div className="w-full space-y-3">
            <div className="rounded-2xl bg-cranberry-soft/45 border border-cranberry/30 px-4 py-3 text-xs text-ink">
              <p className="font-semibold mb-1">Private Holiday Gift</p>
              <p className="text-ink-muted">
                Signed in as <span className="font-medium text-ink">{user?.email}</span>,
                which isn&apos;t on this gift&apos;s guest list.
              </p>
            </div>
            <button
              type="button"
              id="btn-switch-account"
              onClick={() => void signOut()}
              className="stationery-pill w-full py-3 px-5 rounded-full bg-paper-warm text-sm font-semibold text-ink"
            >
              Try Another Google Account
            </button>
          </div>
        ) : (
          <div className="w-full space-y-3">
            {isFirebaseConfigured ? (
              <button
                type="button"
                id="btn-google-signin"
                disabled={busy}
                onClick={() => void handleGoogleSignIn()}
                className="stationery-pill w-full py-3 px-5 rounded-full bg-paper text-sm font-semibold text-ink hover:bg-gold-soft/45 disabled:opacity-60 flex items-center justify-center gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full bg-paper-warm border border-ink/15 text-[11px] font-bold flex items-center justify-center"
                >
                  G
                </span>
                <span>{busy ? 'Signing in...' : 'Continue with Google'}</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  id="btn-local-preview-signin"
                  onClick={() => void signInAsDevUser()}
                  className="stationery-pill w-full py-3 px-5 rounded-full bg-gold-soft/75 hover:bg-gold-soft text-sm font-semibold text-ink"
                >
                  Enter Local Preview
                </button>
                <p className="text-[11px] text-ink-muted leading-snug px-2">
                  Firebase keys aren&apos;t connected yet—progress saves locally on this
                  device until you add your Google Sign-In config.
                </p>
              </>
            )}

            {isFirebaseConfigured && isDevMode && (
              <button
                type="button"
                id="btn-dev-bypass-signin"
                onClick={() => void signInAsDevUser()}
                className="w-full py-2 px-4 rounded-full text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4"
              >
                Dev Bypass (Local Profile)
              </button>
            )}

            {authError && (
              <p className="text-xs text-cranberry font-medium px-2">{authError}</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
