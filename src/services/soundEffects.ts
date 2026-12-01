const MUTE_STORAGE_KEY = 'holiday-date-gachapon:v1:muted'

type Listener = (muted: boolean) => void

let audioCtx: AudioContext | null = null
const listeners = new Set<Listener>()

function readInitialMuted(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(MUTE_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

let isMutedState = readInitialMuted()

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || isMutedState) return null
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!Ctx) return null

  if (!audioCtx) {
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function playTone(
  ctx: AudioContext,
  opts: {
    freq: number
    endFreq?: number
    startOffset?: number
    duration: number
    type?: OscillatorType
    volume?: number
  },
) {
  const now = ctx.currentTime + (opts.startOffset ?? 0)
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = opts.type ?? 'sine'
  osc.frequency.setValueAtTime(opts.freq, now)
  if (opts.endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, opts.endFreq),
      now + opts.duration,
    )
  }

  const peak = opts.volume ?? 0.08
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(peak, now + Math.min(0.015, opts.duration * 0.25))
  gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + opts.duration + 0.02)
}

function playFilteredNoise(
  ctx: AudioContext,
  opts: {
    startOffset?: number
    duration: number
    filterFreq: number
    q?: number
    volume?: number
  },
) {
  const now = ctx.currentTime + (opts.startOffset ?? 0)
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * opts.duration))
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < sampleCount; i += 1) {
    data[i] = Math.random() * 2 - 1
  }

  const source = ctx.createBufferSource()
  source.buffer = buffer

  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(opts.filterFreq, now)
  filter.Q.setValueAtTime(opts.q ?? 1.6, now)

  const gain = ctx.createGain()
  const peak = opts.volume ?? 0.05
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(peak, now + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration)

  source.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)

  source.start(now)
  source.stop(now + opts.duration + 0.02)
}

export function getSoundMuted(): boolean {
  return isMutedState
}

export function setSoundMuted(muted: boolean): void {
  isMutedState = muted
  try {
    window.localStorage.setItem(MUTE_STORAGE_KEY, String(muted))
  } catch {
    // Ignore storage quota errors
  }
  for (const listener of listeners) {
    listener(muted)
  }
}

export function toggleSoundMuted(): boolean {
  const next = !isMutedState
  setSoundMuted(next)
  return next
}

export function subscribeSoundMuted(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** Soft paper rustle + warm celesta chime when breaking the wax seal */
export function playEnvelopeOpen(): void {
  const ctx = getAudioContext()
  if (!ctx) return
  playFilteredNoise(ctx, { duration: 0.22, filterFreq: 1600, q: 1.2, volume: 0.045 })
  playTone(ctx, { freq: 659.25, duration: 0.28, startOffset: 0.06, type: 'sine', volume: 0.06 })
  playTone(ctx, { freq: 987.77, duration: 0.42, startOffset: 0.16, type: 'sine', volume: 0.055 })
}

/** Subtle paper flutter when advancing onboarding cards */
export function playPageFlip(): void {
  const ctx = getAudioContext()
  if (!ctx) return
  playFilteredNoise(ctx, { duration: 0.09, filterFreq: 2100, q: 1.5, volume: 0.025 })
}

/** Playful, friendly wooden boop on a teasing wrong quiz guess */
export function playWrongQuip(): void {
  const ctx = getAudioContext()
  if (!ctx) return
  playTone(ctx, { freq: 340, endFreq: 295, duration: 0.12, type: 'triangle', volume: 0.06 })
  playTone(ctx, { freq: 270, endFreq: 235, duration: 0.14, startOffset: 0.1, type: 'triangle', volume: 0.05 })
}

/** Crisp antique gold coin sparkle chime when earning +1 Coin */
export function playCoinChime(): void {
  const ctx = getAudioContext()
  if (!ctx) return
  playTone(ctx, { freq: 987.77, duration: 0.14, type: 'sine', volume: 0.065 })
  playTone(ctx, { freq: 1318.5, duration: 0.34, startOffset: 0.08, type: 'sine', volume: 0.07 })
  playTone(ctx, { freq: 2637, duration: 0.2, startOffset: 0.09, type: 'triangle', volume: 0.02 })
}

/** Metallic slot clink when coins drop into the gachapon coin slot */
export function playCoinInsert(): void {
  const ctx = getAudioContext()
  if (!ctx) return
  playTone(ctx, { freq: 1480, endFreq: 1220, duration: 0.09, type: 'triangle', volume: 0.05 })
  playTone(ctx, { freq: 1120, endFreq: 880, duration: 0.11, startOffset: 0.14, type: 'triangle', volume: 0.055 })
  playTone(ctx, { freq: 740, duration: 0.16, startOffset: 0.28, type: 'sine', volume: 0.045 })
}

/** Mechanical ratchet clicks + tumbling globe capsules + chute drop */
export function playCrankAndTumble(): void {
  const ctx = getAudioContext()
  if (!ctx) return

  // 4 mechanical crank ratchet clicks
  const clicks = [0, 0.13, 0.27, 0.42]
  clicks.forEach((offset, idx) => {
    playFilteredNoise(ctx, {
      startOffset: offset,
      duration: 0.045,
      filterFreq: 1900 + idx * 140,
      q: 3.2,
      volume: 0.065,
    })
    playTone(ctx, {
      startOffset: offset,
      freq: 520 + idx * 45,
      endFreq: 280,
      duration: 0.055,
      type: 'triangle',
      volume: 0.04,
    })
  })

  // Light hollow tumbling capsules inside the globe
  const tumbles = [0.56, 0.7, 0.82, 0.96, 1.09]
  tumbles.forEach((offset, idx) => {
    playTone(ctx, {
      startOffset: offset,
      freq: 420 + ((idx * 130) % 280),
      endFreq: 290,
      duration: 0.065,
      type: 'sine',
      volume: 0.035,
    })
  })

  // Capsule landing softly in the dispenser chute
  playTone(ctx, {
    startOffset: 1.24,
    freq: 220,
    endFreq: 95,
    duration: 0.14,
    type: 'sine',
    volume: 0.08,
  })
  playTone(ctx, {
    startOffset: 1.32,
    freq: 587.33,
    duration: 0.22,
    type: 'sine',
    volume: 0.045,
  })
}

/** Tactile hollow pop + warm holiday bell triad when cracking open a capsule */
export function playCapsulePop(): void {
  const ctx = getAudioContext()
  if (!ctx) return

  // Cork/plastic shell pop
  playTone(ctx, { freq: 240, endFreq: 760, duration: 0.085, type: 'sine', volume: 0.09 })
  playFilteredNoise(ctx, { duration: 0.07, filterFreq: 2400, q: 1.4, volume: 0.05 })

  // Warm bell triad sparkle
  playTone(ctx, { freq: 783.99, duration: 0.28, startOffset: 0.07, type: 'sine', volume: 0.055 })
  playTone(ctx, { freq: 1046.5, duration: 0.34, startOffset: 0.14, type: 'sine', volume: 0.06 })
  playTone(ctx, { freq: 1318.5, duration: 0.44, startOffset: 0.21, type: 'sine', volume: 0.055 })
}

/** Warm tuck-in chord when saving a prize to the Holiday Wallet */
export function playWalletSave(): void {
  const ctx = getAudioContext()
  if (!ctx) return
  playTone(ctx, { freq: 523.25, duration: 0.18, type: 'sine', volume: 0.05 })
  playTone(ctx, { freq: 659.25, duration: 0.22, startOffset: 0.07, type: 'sine', volume: 0.055 })
  playTone(ctx, { freq: 783.99, duration: 0.3, startOffset: 0.14, type: 'sine', volume: 0.055 })
}

/** Heavy wooden rubber-stamp THUD + paper impact + subtle warm bell */
export function playStampThud(): void {
  const ctx = getAudioContext()
  if (!ctx) return

  // Weighted low-end rubber stamp impact
  playTone(ctx, { freq: 155, endFreq: 46, duration: 0.18, type: 'sine', volume: 0.16 })
  playTone(ctx, { freq: 110, endFreq: 40, duration: 0.14, type: 'triangle', volume: 0.11 })
  playFilteredNoise(ctx, { duration: 0.085, filterFreq: 900, q: 1.1, volume: 0.085 })

  // Gentle celebratory chime tail
  playTone(ctx, { freq: 880, duration: 0.32, startOffset: 0.12, type: 'sine', volume: 0.045 })
  playTone(ctx, { freq: 1174.66, duration: 0.38, startOffset: 0.2, type: 'sine', volume: 0.04 })
}
