/**
 * Cross-platform tactile haptics helper.
 * - Android / Chromium mobile: uses native Web Vibration API patterns.
 * - iPhone / iOS Safari: Apple blocks navigator.vibrate(); native Taptic Engine
 *   ticks on direct taps are delivered by <HapticButton> via WebKit's native
 *   <input type="checkbox" switch> + <label> control.
 */

export type HapticPattern =
  | 'tap'
  | 'soft'
  | 'wrong'
  | 'coin'
  | 'coinInsert'
  | 'crank'
  | 'capsuleCrack'
  | 'capsulePop'
  | 'walletSave'
  | 'sliderTick'
  | 'stampSlam'

const VIBRATION_PATTERNS: Record<HapticPattern, number | number[]> = {
  tap: 12,
  soft: 8,
  wrong: [20, 42, 20],
  coin: [16, 26, 24],
  coinInsert: [14, 38, 18],
  crank: [16, 95, 16, 95, 16, 105, 26],
  capsuleCrack: 18,
  capsulePop: [18, 36, 48],
  walletSave: [12, 24, 18],
  sliderTick: 8,
  stampSlam: [24, 30, 72],
}

export function triggerVibration(pattern: HapticPattern): void {
  if (typeof navigator === 'undefined') return
  if (typeof navigator.vibrate !== 'function') return

  try {
    navigator.vibrate(VIBRATION_PATTERNS[pattern])
  } catch {
    // Gracefully ignore restricted vibration calls
  }
}
