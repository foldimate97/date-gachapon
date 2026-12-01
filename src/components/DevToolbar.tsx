import { useState } from 'react'
import { Bug, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react'
import { useGame } from '../store/GameContext'

export function DevToolbar() {
  const {
    isDevMode,
    isFirebaseConfigured,
    storageMode,
    authStatus,
    activeScreen,
    progress,
    content,
    signInAsDevUser,
    devResetAll,
    devReplayOnboarding,
    devAddCoins,
    devFillCoins,
    devUnlockNext,
    devUnlockAll,
    devUnredeemAll,
    devJumpTo,
  } = useGame()

  const [open, setOpen] = useState(false)

  if (!isDevMode) return null

  return (
    <div className="fixed top-2.5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2">
      <button
        type="button"
        id="dev-toolbar-toggle"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ink text-paper text-[11px] font-semibold shadow-lg border border-paper/15 hover:bg-ink/90"
      >
        <Bug className="w-3.5 h-3.5 text-gold-soft" />
        <span>DEV</span>
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="w-[300px] max-w-[calc(100vw-1.5rem)] rounded-2xl bg-ink text-paper border border-paper/15 shadow-2xl p-3 text-xs space-y-3">
          <div className="flex items-center justify-between border-b border-paper/15 pb-2">
            <div>
              <p className="font-semibold text-gold-soft">Dev Mode (?dev=true)</p>
              <p className="text-[10px] text-paper/70">
                Store: {storageMode} · Firebase: {isFirebaseConfigured ? 'on' : 'off'} · Auth:{' '}
                {authStatus}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-paper/10"
              aria-label="Collapse dev panel"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[10px] bg-paper/10 rounded-xl p-2">
            <div>
              <span className="text-paper/60 block">Screen</span>
              <span className="font-semibold">{activeScreen}</span>
            </div>
            <div>
              <span className="text-paper/60 block">Coins</span>
              <span className="font-semibold">
                {progress.coins}/{content.settings.coinsPerPull}
              </span>
            </div>
            <div>
              <span className="text-paper/60 block">Wallet</span>
              <span className="font-semibold">
                {progress.unlockedCoupons.length}/{content.coupons.length}
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[10px] uppercase tracking-wider text-paper/60 font-semibold">
              State Actions
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                id="dev-reset-all"
                onClick={() => void devResetAll()}
                className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-cranberry text-paper font-semibold hover:bg-cranberry-deep"
              >
                <RotateCcw className="w-3 h-3" />
                Reset All
              </button>
              <button
                type="button"
                id="dev-replay-intro"
                onClick={devReplayOnboarding}
                className="py-1.5 px-2 rounded-lg bg-paper/15 hover:bg-paper/25 font-medium"
              >
                Replay Intro
              </button>
              <button
                type="button"
                id="dev-add-coin"
                onClick={() => devAddCoins(1)}
                className="py-1.5 px-2 rounded-lg bg-paper/15 hover:bg-paper/25 font-medium"
              >
                +1 Coin
              </button>
              <button
                type="button"
                id="dev-fill-coins"
                onClick={devFillCoins}
                className="py-1.5 px-2 rounded-lg bg-gold text-ink font-semibold hover:bg-gold-soft"
              >
                Fill Coins ({content.settings.coinsPerPull})
              </button>
              <button
                type="button"
                id="dev-unlock-next"
                onClick={devUnlockNext}
                className="py-1.5 px-2 rounded-lg bg-paper/15 hover:bg-paper/25 font-medium"
              >
                Unlock Next
              </button>
              <button
                type="button"
                id="dev-unlock-all"
                onClick={devUnlockAll}
                className="py-1.5 px-2 rounded-lg bg-evergreen text-paper font-semibold hover:bg-evergreen-deep"
              >
                Unlock All
              </button>
              <button
                type="button"
                id="dev-unredeem-all"
                onClick={devUnredeemAll}
                className="py-1.5 px-2 rounded-lg bg-paper/15 hover:bg-paper/25 font-medium"
              >
                Un-redeem All
              </button>
              <button
                type="button"
                id="dev-bypass-login"
                onClick={() => void signInAsDevUser()}
                className="py-1.5 px-2 rounded-lg bg-paper/15 hover:bg-paper/25 font-medium"
              >
                Dev Login
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[10px] uppercase tracking-wider text-paper/60 font-semibold">
              Jump to Screen
            </p>
            <div className="grid grid-cols-4 gap-1">
              <button
                type="button"
                onClick={() => devJumpTo('signin')}
                className="py-1 px-1.5 rounded-md bg-paper/10 hover:bg-paper/20 text-[10px]"
              >
                0A Sign
              </button>
              <button
                type="button"
                onClick={() => devJumpTo('onboarding')}
                className="py-1 px-1.5 rounded-md bg-paper/10 hover:bg-paper/20 text-[10px]"
              >
                0B Intro
              </button>
              <button
                type="button"
                onClick={() => devJumpTo('quiz')}
                className="py-1 px-1.5 rounded-md bg-paper/10 hover:bg-paper/20 text-[10px]"
              >
                1 Quiz
              </button>
              <button
                type="button"
                onClick={() => devJumpTo('machine')}
                className="py-1 px-1.5 rounded-md bg-paper/10 hover:bg-paper/20 text-[10px]"
              >
                2 Mach
              </button>
              <button
                type="button"
                onClick={() => devJumpTo('reveal', { pendingCracked: false })}
                className="py-1 px-1.5 rounded-md bg-paper/10 hover:bg-paper/20 text-[10px]"
              >
                3A Cap
              </button>
              <button
                type="button"
                onClick={() => devJumpTo('reveal', { pendingCracked: true })}
                className="py-1 px-1.5 rounded-md bg-paper/10 hover:bg-paper/20 text-[10px]"
              >
                3B Pop
              </button>
              <button
                type="button"
                onClick={() => devJumpTo('wallet')}
                className="py-1 px-1.5 rounded-md bg-paper/10 hover:bg-paper/20 text-[10px]"
              >
                4 Wall
              </button>
              <button
                type="button"
                onClick={() => devJumpTo('redeem')}
                className="py-1 px-1.5 rounded-md bg-paper/10 hover:bg-paper/20 text-[10px]"
              >
                5 Stamp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
