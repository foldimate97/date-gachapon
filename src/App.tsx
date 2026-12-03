import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AppShell } from './components/AppShell'
import { DevToolbar } from './components/DevToolbar'
import { SnowflakeDot } from './components/HolidayAccents'
import { MachineScreen } from './screens/MachineScreen'
import { OnboardingScreen } from './screens/OnboardingScreen'
import { QuizScreen } from './screens/QuizScreen'
import { RedeemScreen } from './screens/RedeemScreen'
import { RevealScreen } from './screens/RevealScreen'
import { SignInScreen } from './screens/SignInScreen'
import { WalletScreen } from './screens/WalletScreen'
import { initAudioUnlockOnFirstGesture } from './services/soundEffects'
import { GameProvider, useGame } from './store/GameContext'

function renderScreen(activeScreen: ReturnType<typeof useGame>['activeScreen']) {
  switch (activeScreen) {
    case 'signin':
      return <SignInScreen />
    case 'onboarding':
      return <OnboardingScreen />
    case 'quiz':
      return <QuizScreen />
    case 'machine':
      return <MachineScreen />
    case 'reveal':
      return <RevealScreen />
    case 'wallet':
      return <WalletScreen />
    case 'redeem':
      return <RedeemScreen />
  }
}

function ScreenRouter() {
  const { authStatus, activeScreen } = useGame()

  if (authStatus === 'loading') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center">
        <SnowflakeDot className="w-6 h-6 animate-spin" />
        <p className="font-display italic text-sm text-ink-muted">
          Preparing your holiday surprise...
        </p>
      </div>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeScreen}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="flex-1 flex flex-col"
      >
        {renderScreen(activeScreen)}
      </motion.div>
    </AnimatePresence>
  )
}

export function App() {
  useEffect(() => {
    initAudioUnlockOnFirstGesture()
  }, [])

  return (
    <GameProvider>
      <AppShell>
        <ScreenRouter />
      </AppShell>
      <DevToolbar />
    </GameProvider>
  )
}

export default App
