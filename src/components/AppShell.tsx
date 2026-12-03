import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  HelpCircle,
  LogOut,
  Sparkles,
  Ticket,
  Volume2,
  VolumeX,
  Wallet,
} from 'lucide-react'
import {
  getSoundMuted,
  playSoftTap,
  subscribeSoundMuted,
  toggleSoundMuted,
} from '../services/soundEffects'
import { triggerVibration } from '../services/haptics'
import { useGame } from '../store/GameContext'
import type { ScreenId } from '../types/game'
import { GoldCoinIcon } from './HolidayAccents'

interface AppShellProps {
  children: ReactNode
}

const CHROME_HIDDEN_SCREENS = new Set<ScreenId>(['signin', 'onboarding', 'redeem'])

export function AppShell({ children }: AppShellProps) {
  const {
    content,
    activeScreen,
    setActiveScreen,
    progress,
    canAffordPull,
    pendingCoupon,
    syncError,
    openOnboardingGuide,
    signOut,
  } = useGame()

  const [isMuted, setIsMuted] = useState<boolean>(() => getSoundMuted())

  useEffect(() => {
    return subscribeSoundMuted(setIsMuted)
  }, [])

  const showChrome = !CHROME_HIDDEN_SCREENS.has(activeScreen)
  const unlockedCount = progress.unlockedCoupons.length
  const coinsPerPull = content.settings.coinsPerPull

  const navItems: Array<{
    id: 'quiz' | 'machine' | 'wallet'
    label: string
    icon: typeof Sparkles
    badge?: string | number
    highlight?: boolean
  }> = [
    {
      id: 'quiz',
      label: 'Quiz',
      icon: Sparkles,
    },
    {
      id: 'machine',
      label: 'Machine',
      icon: Ticket,
      highlight: canAffordPull || Boolean(pendingCoupon),
    },
    {
      id: 'wallet',
      label: 'Wallet',
      icon: Wallet,
      badge: unlockedCount > 0 ? unlockedCount : undefined,
    },
  ]

  const activeNavId =
    activeScreen === 'reveal' ? 'machine' : activeScreen

  return (
    <div className="min-h-[100dvh] w-full flex justify-center sm:items-center sm:py-6 sm:px-4">
      <div className="paper-surface relative w-full max-w-[390px] h-[100dvh] sm:h-[812px] sm:max-h-[calc(100dvh-3rem)] sm:rounded-[34px] sm:border sm:border-ink/15 sm:shadow-[0_24px_60px_-24px_rgba(46,42,39,0.35)] flex flex-col overflow-hidden">
        {showChrome && (
          <header className="safe-top px-4 pb-2 flex items-center justify-between gap-2 border-b border-ink/10 bg-paper/90 backdrop-blur-sm z-20">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                id="btn-open-guide"
                onClick={() => {
                  playSoftTap()
                  triggerVibration('soft')
                  openOnboardingGuide()
                }}
                aria-label="How to play guide"
                title="How to play"
                className="w-8 h-8 rounded-full border border-ink/15 bg-paper-warm/80 flex items-center justify-center text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
              <button
                type="button"
                id="btn-toggle-sound"
                onClick={() => {
                  const nextMuted = toggleSoundMuted()
                  triggerVibration('soft')
                  if (!nextMuted) {
                    playSoftTap()
                  }
                }}
                aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
                aria-pressed={isMuted}
                title={isMuted ? 'Sound off' : 'Sound on'}
                className="w-8 h-8 rounded-full border border-ink/15 bg-paper-warm/80 flex items-center justify-center text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-cranberry" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                id="btn-sign-out"
                onClick={() => {
                  playSoftTap()
                  void signOut()
                }}
                aria-label="Sign out"
                title="Sign out"
                className="w-8 h-8 rounded-full border border-ink/15 bg-paper-warm/80 flex items-center justify-center text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>

            <motion.div
              key={progress.coins}
              id="coin-balance-pill"
              initial={{ scale: 1.14 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold tracking-tight transition-colors ${
                canAffordPull
                  ? 'bg-gold-soft border-gold text-ink'
                  : 'bg-paper-warm border-ink/15 text-ink'
              }`}
            >
              <GoldCoinIcon className="w-4 h-4 shrink-0" />
              <span>
                {progress.coins} / {coinsPerPull} Coins
              </span>
            </motion.div>
          </header>
        )}

        {syncError && showChrome && (
          <div className="px-4 py-1.5 bg-gold-soft/70 border-b border-gold/40 text-[11px] text-center text-ink">
            {syncError}
          </div>
        )}

        <main className="flex-1 flex flex-col overflow-y-auto px-5 py-4">
          {children}
        </main>

        {showChrome && (
          <nav
            aria-label="Primary navigation"
            className="safe-bottom px-4 pt-2 border-t border-ink/10 bg-paper/95 backdrop-blur-sm z-20"
          >
            <div className="grid grid-cols-3 gap-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = activeNavId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    id={`nav-${item.id}`}
                    onClick={() => {
                      playSoftTap()
                      triggerVibration('soft')
                      if (item.id === 'machine' && pendingCoupon) {
                        setActiveScreen('reveal')
                      } else {
                        setActiveScreen(item.id)
                      }
                    }}
                    className={`relative flex flex-col items-center justify-center gap-1 py-2 rounded-2xl text-[11px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-paper-warm text-ink border border-ink/15'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <div className="relative">
                      <Icon className="w-4 h-4" />
                      {item.highlight && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-cranberry ring-2 ring-paper"
                        />
                      )}
                    </div>
                    <span>{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="absolute top-1.5 right-3 min-w-[18px] h-[18px] px-1 rounded-full bg-evergreen text-paper text-[10px] font-bold flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </nav>
        )}
      </div>
    </div>
  )
}
