const MUTE_STORAGE_KEY = 'holiday-date-gachapon:v1:muted'

type Listener = (muted: boolean) => void

let audioCtx: AudioContext | null = null
let masterBus: DynamicsCompressorNode | null = null
let gestureUnlockBound = false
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

function ensureAudioBus(): { ctx: AudioContext; out: AudioNode } | null {
  if (typeof window === 'undefined' || isMutedState) return null
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!Ctx) return null

  if (!audioCtx) {
    audioCtx = new Ctx()
    // Gentle master limiter keeps layered phone-speaker foley warm and never clipped
    masterBus = audioCtx.createDynamicsCompressor()
    masterBus.threshold.setValueAtTime(-14, audioCtx.currentTime)
    masterBus.knee.setValueAtTime(18, audioCtx.currentTime)
    masterBus.ratio.setValueAtTime(6, audioCtx.currentTime)
    masterBus.attack.setValueAtTime(0.004, audioCtx.currentTime)
    masterBus.release.setValueAtTime(0.12, audioCtx.currentTime)
    masterBus.connect(audioCtx.destination)
  }

  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {})
  }

  return { ctx: audioCtx, out: masterBus ?? audioCtx.destination }
}

/**
 * Unlocks iOS Safari Web Audio cleanly on the very first touch/click anywhere in the app.
 */
export function initAudioUnlockOnFirstGesture(): void {
  if (typeof window === 'undefined' || gestureUnlockBound) return
  gestureUnlockBound = true

  const unlock = () => {
    const bus = ensureAudioBus()
    if (bus && bus.ctx.state === 'suspended') {
      void bus.ctx.resume().catch(() => {})
    }
    window.removeEventListener('pointerdown', unlock)
    window.removeEventListener('touchstart', unlock)
    window.removeEventListener('keydown', unlock)
  }

  window.addEventListener('pointerdown', unlock, { passive: true })
  window.addEventListener('touchstart', unlock, { passive: true })
  window.addEventListener('keydown', unlock, { passive: true })
}

function playTone(
  bus: { ctx: AudioContext; out: AudioNode },
  opts: {
    freq: number
    endFreq?: number
    startOffset?: number
    duration: number
    type?: OscillatorType
    volume?: number
    attack?: number
  },
) {
  const { ctx, out } = bus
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

  const peak = opts.volume ?? 0.16
  const attack = opts.attack ?? Math.min(0.012, opts.duration * 0.2)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(peak, now + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration)

  osc.connect(gain)
  gain.connect(out)

  osc.start(now)
  osc.stop(now + opts.duration + 0.025)
}

function playFilteredNoise(
  bus: { ctx: AudioContext; out: AudioNode },
  opts: {
    startOffset?: number
    duration: number
    filterFreq: number
    endFilterFreq?: number
    filterType?: BiquadFilterType
    q?: number
    volume?: number
  },
) {
  const { ctx, out } = bus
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
  filter.type = opts.filterType ?? 'bandpass'
  filter.frequency.setValueAtTime(opts.filterFreq, now)
  if (opts.endFilterFreq !== undefined) {
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(80, opts.endFilterFreq),
      now + opts.duration,
    )
  }
  filter.Q.setValueAtTime(opts.q ?? 1.6, now)

  const gain = ctx.createGain()
  const peak = opts.volume ?? 0.12
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(peak, now + Math.min(0.015, opts.duration * 0.25))
  gain.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration)

  source.connect(filter)
  filter.connect(gain)
  gain.connect(out)

  source.start(now)
  source.stop(now + opts.duration + 0.025)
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

/** Ultra-subtle warm wooden tap tick for bottom navigation & UI toggles */
export function playSoftTap(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  playTone(bus, {
    freq: 640,
    endFreq: 360,
    duration: 0.04,
    type: 'triangle',
    volume: 0.09,
    attack: 0.003,
  })
}

/** Crisp wax-seal crack + parchment unfold rustle + warm 3-note celesta chime */
export function playEnvelopeOpen(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  // Crisp wax seal snap
  playFilteredNoise(bus, {
    duration: 0.06,
    filterFreq: 2600,
    q: 2.2,
    volume: 0.16,
  })
  playTone(bus, {
    freq: 420,
    endFreq: 210,
    duration: 0.065,
    type: 'triangle',
    volume: 0.12,
  })
  // Velvety parchment unfold
  playFilteredNoise(bus, {
    startOffset: 0.07,
    duration: 0.28,
    filterFreq: 1300,
    endFilterFreq: 2400,
    q: 1.0,
    volume: 0.11,
  })
  // Cozy holiday celesta flourish
  playTone(bus, { freq: 659.25, duration: 0.34, startOffset: 0.12, type: 'sine', volume: 0.14 })
  playTone(bus, { freq: 830.61, duration: 0.36, startOffset: 0.21, type: 'sine', volume: 0.14 })
  playTone(bus, { freq: 987.77, duration: 0.48, startOffset: 0.3, type: 'sine', volume: 0.15 })
  playTone(bus, { freq: 1975.5, duration: 0.32, startOffset: 0.31, type: 'triangle', volume: 0.035 })
}

/** Tactile thick-paper page turn when swiping onboarding cards */
export function playPageFlip(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  playFilteredNoise(bus, {
    duration: 0.12,
    filterFreq: 1600,
    endFilterFreq: 2900,
    q: 1.3,
    volume: 0.1,
  })
  playTone(bus, {
    freq: 520,
    endFreq: 680,
    duration: 0.055,
    type: 'sine',
    volume: 0.05,
  })
}

/** Playful, cheeky warm wooden marimba double-boop on a wrong quiz guess */
export function playWrongQuip(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  playTone(bus, {
    freq: 360,
    endFreq: 315,
    duration: 0.13,
    type: 'triangle',
    volume: 0.18,
  })
  playTone(bus, {
    freq: 278,
    endFreq: 230,
    duration: 0.18,
    startOffset: 0.11,
    type: 'triangle',
    volume: 0.17,
  })
  // Soft woody click accent
  playFilteredNoise(bus, {
    duration: 0.035,
    filterFreq: 950,
    q: 2.5,
    volume: 0.07,
  })
}

/** Bright glockenspiel sparkle + realistic antique brass coin clink */
export function playCoinChime(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  // Bright two-note chime
  playTone(bus, { freq: 987.77, duration: 0.18, type: 'sine', volume: 0.16 })
  playTone(bus, { freq: 1318.5, duration: 0.42, startOffset: 0.08, type: 'sine', volume: 0.19 })
  // Metallic brass coin shimmer partials
  playTone(bus, { freq: 2637.0, duration: 0.28, startOffset: 0.09, type: 'triangle', volume: 0.055 })
  playTone(bus, { freq: 3951.1, duration: 0.18, startOffset: 0.095, type: 'sine', volume: 0.04 })
}

/** Extra celebratory shimmer when coin balance reaches coinsPerPull ("Machine Ready!") */
export function playCoinsFullFanfare(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  const notes = [783.99, 987.77, 1174.66, 1567.98]
  notes.forEach((freq, idx) => {
    playTone(bus, {
      freq,
      duration: idx === notes.length - 1 ? 0.5 : 0.24,
      startOffset: 0.22 + idx * 0.075,
      type: 'sine',
      volume: 0.13,
    })
  })
}

/** Double metallic coin-slot clink + coin dropping down the brass chute */
export function playCoinInsert(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  // First coin clink
  playTone(bus, { freq: 1860, endFreq: 1520, duration: 0.085, type: 'triangle', volume: 0.15 })
  playTone(bus, { freq: 3720, duration: 0.06, type: 'sine', volume: 0.05 })
  // Second coin clink
  playTone(bus, {
    freq: 1620,
    endFreq: 1280,
    duration: 0.1,
    startOffset: 0.15,
    type: 'triangle',
    volume: 0.16,
  })
  playTone(bus, { freq: 3240, duration: 0.07, startOffset: 0.15, type: 'sine', volume: 0.05 })
  // Internal latch unlock chime
  playTone(bus, { freq: 880, duration: 0.22, startOffset: 0.34, type: 'sine', volume: 0.13 })
  playTone(bus, { freq: 1174.66, duration: 0.26, startOffset: 0.42, type: 'sine', volume: 0.12 })
}

/** Mechanical ratchet crank clicks -> hollow globe capsules clattering -> chute clunk */
export function playCrankAndTumble(): void {
  const bus = ensureAudioBus()
  if (!bus) return

  // 4 distinct mechanical ratchet gear clicks
  const clicks = [0, 0.13, 0.27, 0.42]
  clicks.forEach((offset, idx) => {
    playFilteredNoise(bus, {
      startOffset: offset,
      duration: 0.048,
      filterFreq: 1800 + idx * 180,
      q: 3.4,
      volume: 0.18,
    })
    playTone(bus, {
      startOffset: offset,
      freq: 560 + idx * 55,
      endFreq: 260,
      duration: 0.06,
      type: 'triangle',
      volume: 0.13,
    })
  })

  // Hollow plastic capsules clattering inside the glass globe
  const tumbles = [0.56, 0.68, 0.8, 0.91, 1.03, 1.14]
  tumbles.forEach((offset, idx) => {
    playTone(bus, {
      startOffset: offset,
      freq: 430 + ((idx * 145) % 310),
      endFreq: 270,
      duration: 0.07,
      type: 'sine',
      volume: 0.11,
    })
    playFilteredNoise(bus, {
      startOffset: offset,
      duration: 0.032,
      filterFreq: 2300,
      q: 2.2,
      volume: 0.06,
    })
  })

  // Heavy hollow capsule landing in the metal chute
  playTone(bus, {
    startOffset: 1.24,
    freq: 235,
    endFreq: 78,
    duration: 0.16,
    type: 'sine',
    volume: 0.26,
  })
  playFilteredNoise(bus, {
    startOffset: 1.24,
    duration: 0.06,
    filterFreq: 950,
    q: 1.4,
    volume: 0.12,
  })
  // Tiny celebratory sparkle ping on drop
  playTone(bus, {
    startOffset: 1.34,
    freq: 1046.5,
    duration: 0.28,
    type: 'sine',
    volume: 0.12,
  })
}

/** Crisp plastic shell crack snap right as she taps the closed capsule */
export function playCapsuleCrackSnap(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  playFilteredNoise(bus, {
    duration: 0.055,
    filterFreq: 2800,
    q: 2.4,
    volume: 0.2,
  })
  playTone(bus, {
    freq: 540,
    endFreq: 260,
    duration: 0.065,
    type: 'triangle',
    volume: 0.14,
  })
}

/** Hollow cork POP! + magical holiday bell bloom when the prize ticket appears */
export function playCapsulePop(): void {
  const bus = ensureAudioBus()
  if (!bus) return

  // Crisp cork/capsule POP
  playTone(bus, { freq: 210, endFreq: 860, duration: 0.095, type: 'sine', volume: 0.25 })
  playFilteredNoise(bus, { duration: 0.075, filterFreq: 2500, q: 1.5, volume: 0.15 })

  // Radiant holiday bell chord bloom
  playTone(bus, { freq: 783.99, duration: 0.36, startOffset: 0.07, type: 'sine', volume: 0.15 })
  playTone(bus, { freq: 1046.5, duration: 0.42, startOffset: 0.14, type: 'sine', volume: 0.17 })
  playTone(bus, { freq: 1318.5, duration: 0.52, startOffset: 0.21, type: 'sine', volume: 0.16 })
  playTone(bus, { freq: 1567.98, duration: 0.58, startOffset: 0.28, type: 'sine', volume: 0.14 })
  playTone(bus, { freq: 3135.96, duration: 0.3, startOffset: 0.29, type: 'triangle', volume: 0.035 })
}

/** Soft leather pouch tuck + warm resolving chord when saving to Wallet */
export function playWalletSave(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  playFilteredNoise(bus, {
    duration: 0.14,
    filterFreq: 900,
    endFilterFreq: 1800,
    q: 1.2,
    volume: 0.09,
  })
  playTone(bus, { freq: 523.25, duration: 0.22, startOffset: 0.04, type: 'sine', volume: 0.13 })
  playTone(bus, { freq: 659.25, duration: 0.26, startOffset: 0.11, type: 'sine', volume: 0.14 })
  playTone(bus, { freq: 783.99, duration: 0.36, startOffset: 0.18, type: 'sine', volume: 0.15 })
}

/** Heavy boutique cardstock "thwip" slide when peeking, fanning, or expanding Wallet passes */
export function playCardSlide(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  playFilteredNoise(bus, {
    duration: 0.11,
    filterFreq: 1200,
    endFilterFreq: 2600,
    q: 1.1,
    volume: 0.13,
  })
  playTone(bus, {
    freq: 320,
    endFreq: 490,
    duration: 0.065,
    type: 'sine',
    volume: 0.075,
  })
}

/** Subtle rising detent click while dragging the Slide-to-Redeem bar */
export function playSliderTick(step: number): void {
  const bus = ensureAudioBus()
  if (!bus) return
  const baseFreq = 520 + Math.min(4, Math.max(0, step)) * 120
  playTone(bus, {
    freq: baseFreq,
    endFreq: baseFreq * 0.72,
    duration: 0.038,
    type: 'triangle',
    volume: 0.11,
    attack: 0.002,
  })
}

/** Soft spring zip-back swoosh when releasing Slide-to-Redeem before the threshold */
export function playSliderSnapBack(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  playTone(bus, {
    freq: 460,
    endFreq: 210,
    duration: 0.14,
    type: 'sine',
    volume: 0.11,
  })
  playFilteredNoise(bus, {
    duration: 0.11,
    filterFreq: 1600,
    endFilterFreq: 750,
    q: 1.3,
    volume: 0.07,
  })
}

/** Heavy wooden rubber-stamp ker-THUNK + paper slap + celebratory triumph chime */
export function playStampThud(): void {
  const bus = ensureAudioBus()
  if (!bus) return

  // Weighted low-end rubber stamp body thud
  playTone(bus, {
    freq: 175,
    endFreq: 42,
    duration: 0.22,
    type: 'sine',
    volume: 0.34,
    attack: 0.003,
  })
  playTone(bus, {
    freq: 125,
    endFreq: 38,
    duration: 0.17,
    type: 'triangle',
    volume: 0.24,
    attack: 0.003,
  })
  // Crisp paper slap transient
  playFilteredNoise(bus, {
    duration: 0.095,
    filterFreq: 1050,
    endFilterFreq: 520,
    q: 1.0,
    volume: 0.22,
  })

  // Warm celebratory triumph chord right after impact
  playTone(bus, { freq: 880, duration: 0.36, startOffset: 0.15, type: 'sine', volume: 0.14 })
  playTone(bus, { freq: 1108.73, duration: 0.4, startOffset: 0.23, type: 'sine', volume: 0.14 })
  playTone(bus, { freq: 1318.5, duration: 0.52, startOffset: 0.31, type: 'sine', volume: 0.15 })
}

/** Cozy 5-note holiday music-box flourish when all capsules are collected */
export function playFinaleChime(): void {
  const bus = ensureAudioBus()
  if (!bus) return
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]
  notes.forEach((freq, idx) => {
    playTone(bus, {
      freq,
      duration: idx === notes.length - 1 ? 0.65 : 0.3,
      startOffset: idx * 0.09,
      type: 'sine',
      volume: 0.13,
    })
  })
}
