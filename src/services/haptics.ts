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
  | 'prizeOpeningExtended'
  | 'walletSave'
  | 'sliderTick'
  | 'stampSlam'

const VIBRATION_PATTERNS: Record<HapticPattern, number | number[]> = {
  tap: 12,
  soft: 8,
  // ~2.6s dramatic crescendo synced to the 1.95s crack buildup + 0.65s prize reveal
  prizeOpeningExtended: [
    45, 115, // 0.00s initial touch
    55, 115, // 0.16s gentle tremor
    70, 105, // 0.33s building wobble
    90, 95,  // 0.505s seam starts glowing
    115, 85, // 0.69s crack draws across seam
    135, 80, // 0.89s faster tremors
    160, 75, // 1.105s golden sparkles leak out
    190, 65, // 1.34s rapid anticipation
    275, 80, // 1.595s peak rumble + breathless pause right before pop
    180, 65, // 1.95s POP! halves burst apart + music-box chord
    195, 70, // 2.195s ticket springs up
    140,     // 2.46s–2.60s gentle settle hum as prize finishes opening
  ],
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
