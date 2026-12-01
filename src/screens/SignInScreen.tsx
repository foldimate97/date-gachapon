import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGame } from '../store/GameContext'
import {
  CapsuleEmblem,
  HollySprig,
  SnowflakeDot,
} from '../components/HolidayAccents'

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.5c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.4z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 5-.9 6.7-2.4l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.9v2.6C4.6 19.8 8 22 12 22z"
      />
      <path
        fill="#FBBC05"
        d="M6.2 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H2.9C2.3 8.9 2 10.4 2 12s.3 3.1.9 4.4l3.3-2.6z"
      />
      <path
        fill="#EA4335"
        d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.8 14.7 2 12 2 8 2 4.6 4.2 2.9 7.6l3.3 2.6c.8-2.5 3.1-4.3 5.8-4.3z"
      />
    </svg>
  )
}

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
    <div className="flex-1 flex flex-col justify-center py-4 relative">
      {/* Subtle ambient drifting snowflakes */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 8, 0], opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 left-4 pointer-events-none"
      >
        <SnowflakeDot className="w-4 h-4" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -7, 0], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        className="absolute bottom-8 right-5 pointer-events-none"
      >
        <SnowflakeDot className="w-3.5 h-3.5" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.42, ease: 'easeOut' }}
        className="stationery-card relative rounded-[28px] px-6 py-10 flex flex-col items-center text-center overflow-hidden"
      >
        {/* Fine inner boutique stationery frame line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[20px] border border-ink/10"
        />

        {/* Corner holly accents */}
        <HollySprig className="w-8 h-8 absolute top-2.5 left-2.5" />
        <HollySprig className="w-8 h-8 absolute top-2.5 right-2.5" flip />
        <HollySprig className="w-7 h-7 absolute bottom-2.5 left-2.5 opacity-85" />
        <HollySprig className="w-7 h-7 absolute bottom-2.5 right-2.5 opacity-85" flip />

        <div className="relative z-10 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-ink-muted font-semibold mb-4">
          <SnowflakeDot className="w-3.5 h-3.5" />
          <span>{content.meta.subtitle}</span>
          <SnowflakeDot className="w-3.5 h-3.5" />
        </div>

        <h1 className="relative z-10 font-display text-[32px] leading-[1.1] font-semibold tracking-tight text-ink mb-3">
          {content.meta.appTitle}
        </h1>

        <p className="relative z-10 font-display italic text-[15px] text-ink-muted max-w-[228px] leading-relaxed mb-7">
          {content.meta.signInGreeting}
        </p>

        <motion.div
          animate={{ y: [0, -4, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 mb-8"
        >
          <CapsuleEmblem style="gold-ribbon" className="w-14 h-14 drop-shadow-sm" />
        </motion.div>

        {authStatus === 'unauthorized' ? (
          <div className="relative z-10 w-full space-y-3">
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
          <div className="relative z-10 w-full space-y-3">
            {isFirebaseConfigured ? (
              <button
                type="button"
                id="btn-google-signin"
                disabled={busy}
                onClick={() => void handleGoogleSignIn()}
                className="stationery-pill w-full py-3 px-5 rounded-full bg-paper text-sm font-semibold text-ink border-gold hover:bg-gold-soft/40 disabled:opacity-60 flex items-center justify-center gap-2.5"
              >
                <GoogleMark />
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
      </motion.div>
    </div>
  )
}
