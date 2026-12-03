const MUTE_STORAGE_KEY = 'holiday-date-gachapon:v1:muted'

type Listener = (muted: boolean) => void

interface WarmAudioBus {
  ctx: AudioContext
  dry: GainNode
  wet: GainNode
}

let busInstance: WarmAudioBus | null = null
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

/**
 * Synthesizes a soft, warm 1.5s living-room reverb impulse response so every
 * music-box & harp note decays naturally instead of sounding dry or synthetic.
 */
function createWarmRoomImpulse(ctx: AudioContext): AudioBuffer {
  const duration = 1.55
  const length = Math.floor(ctx.sampleRate * duration)
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate)

  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel)
    let lp = 0
    for (let i = 0; i < length; i += 1) {
      const t = i / length
      // Smooth exponential room fade with gentle fade-in (no initial click)
      const fadeIn = Math.min(1, i / (ctx.sampleRate * 0.015))
      const decay = Math.pow(1 - t, 2.8) * fadeIn
      const white = Math.random() * 2 - 1
      // One-pole low-pass inside the IR keeps the reverb tail velvety warm
      lp = lp * 0.82 + white * 0.18
      data[i] = lp * decay
    }
  }
  return impulse
}

function ensureWarmBus(): WarmAudioBus | null {
  if (typeof window === 'undefined' || isMutedState) return null
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!Ctx) return null

  if (!busInstance) {
    const ctx = new Ctx()

    // Warm master low-pass strips any harsh/tinny phone-speaker highs
    const warmthFilter = ctx.createBiquadFilter()
    warmthFilter.type = 'lowpass'
    warmthFilter.frequency.setValueAtTime(1950, ctx.currentTime)
    warmthFilter.Q.setValueAtTime(0.55, ctx.currentTime)

    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(0.62, ctx.currentTime)

    const dry = ctx.createGain()
    dry.gain.setValueAtTime(0.72, ctx.currentTime)

    const convolver = ctx.createConvolver()
    convolver.buffer = createWarmRoomImpulse(ctx)

    const wet = ctx.createGain()
    wet.gain.setValueAtTime(0.36, ctx.currentTime)

    dry.connect(warmthFilter)
    wet.connect(convolver)
    convolver.connect(warmthFilter)
    warmthFilter.connect(masterGain)
    masterGain.connect(ctx.destination)

    busInstance = { ctx, dry, wet }
  }

  if (busInstance.ctx.state === 'suspended') {
    void busInstance.ctx.resume().catch(() => {})
  }

  return busInstance
}

/**
 * Unlocks iOS Safari Web Audio cleanly on the very first touch/click anywhere.
 */
export function initAudioUnlockOnFirstGesture(): void {
  if (typeof window === 'undefined' || gestureUnlockBound) return
  gestureUnlockBound = true

  const unlock = () => {
    const bus = ensureWarmBus()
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

/**
 * Soft acoustic music-box / harp note:
 * pure sine fundamental + subtle octave shimmer + velvety rounded attack.
 */
function playWarmMusicBoxNote(
  bus: WarmAudioBus,
  opts: {
    freq: number
    startOffset?: number
    duration?: number
    volume?: number
    reverbSend?: number
  },
) {
  const { ctx, dry, wet } = bus
  const now = ctx.currentTime + (opts.startOffset ?? 0)
  const duration = opts.duration ?? 1.1
  const vol = opts.volume ?? 0.14
  const reverbSend = opts.reverbSend ?? 0.85

  const noteGain = ctx.createGain()
  noteGain.gain.setValueAtTime(0.0001, now)
  // Soft 18ms rounded onset eliminates any sharp synthetic click
  noteGain.gain.linearRampToValueAtTime(vol, now + 0.018)
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  const wetSend = ctx.createGain()
  wetSend.gain.setValueAtTime(reverbSend, now)

  noteGain.connect(dry)
  noteGain.connect(wetSend)
  wetSend.connect(wet)

  // Warm fundamental
  const fund = ctx.createOscillator()
  fund.type = 'sine'
  fund.frequency.setValueAtTime(opts.freq, now)
  fund.connect(noteGain)
  fund.start(now)
  fund.stop(now + duration + 0.04)

  // Gentle music-box octave bloom that fades smoothly faster than fundamental
  const overtoneGain = ctx.createGain()
  overtoneGain.gain.setValueAtTime(0.0001, now)
  overtoneGain.gain.linearRampToValueAtTime(vol * 0.2, now + 0.014)
  overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.48)
  overtoneGain.connect(dry)
  overtoneGain.connect(wet)

  const overtone = ctx.createOscillator()
  overtone.type = 'sine'
  overtone.frequency.setValueAtTime(opts.freq * 2, now)
  overtone.connect(overtoneGain)
  overtone.start(now)
  overtone.stop(now + duration * 0.52 + 0.04)
}

/**
 * Muffled warm wooden marble / felt percussive tap (for gentle machine rolling & stamp).
 */
function playMuffledWoodTap(
  bus: WarmAudioBus,
  opts: {
    freq: number
    endFreq: number
    startOffset?: number
    duration?: number
    volume?: number
    reverbSend?: number
  },
) {
  const { ctx, dry, wet } = bus
  const now = ctx.currentTime + (opts.startOffset ?? 0)
  const duration = opts.duration ?? 0.11
  const vol = opts.volume ?? 0.11

  const osc = ctx.createOscillator()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(opts.freq, now)
  osc.frequency.exponentialRampToValueAtTime(Math.max(35, opts.endFreq), now + duration)

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(vol, now + 0.009)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  const wetSend = ctx.createGain()
  wetSend.gain.setValueAtTime(opts.reverbSend ?? 0.35, now)

  osc.connect(gain)
  gain.connect(dry)
  gain.connect(wetSend)
  wetSend.connect(wet)

  osc.start(now)
  osc.stop(now + duration + 0.03)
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

// ============================================================================
// 5 Calm, Warm, Festive Moments (All Routine Taps Stay Peacefully Silent)
// ============================================================================

/** 1. First-Time Wax-Seal Envelope: hushed 3-note warm winter harp swell */
export function playEnvelopeOpen(): void {
  const bus = ensureWarmBus()
  if (!bus) return
  playWarmMusicBoxNote(bus, { freq: 392.0, startOffset: 0.04, duration: 1.3, volume: 0.12 }) // G4
  playWarmMusicBoxNote(bus, { freq: 493.88, startOffset: 0.16, duration: 1.4, volume: 0.12 }) // B4
  playWarmMusicBoxNote(bus, { freq: 587.33, startOffset: 0.28, duration: 1.7, volume: 0.13 }) // D5
}

/** 2. Quiz Right Answer: soft, velvety 2-note holiday celesta chime */
export function playRightAnswerChime(reachedPullThreshold = false): void {
  const bus = ensureWarmBus()
  if (!bus) return
  playWarmMusicBoxNote(bus, { freq: 523.25, startOffset: 0.0, duration: 0.95, volume: 0.13 }) // C5
  playWarmMusicBoxNote(bus, { freq: 659.25, startOffset: 0.11, duration: 1.25, volume: 0.14 }) // E5
  if (reachedPullThreshold) {
    // Subtle extra warm resolution when coins reach coinsPerPull
    playWarmMusicBoxNote(bus, { freq: 783.99, startOffset: 0.23, duration: 1.5, volume: 0.13 }) // G5
  }
}

/** 3. Machine Rolling / Shuffling: soft muffled wooden marble tumble + warm settle bell */
export function playMachineRoll(): void {
  const bus = ensureWarmBus()
  if (!bus) return

  // Gentle wooden capsules tumbling softly inside the glass globe
  const rollNotes = [
    { t: 0.06, f: 293.66, v: 0.095 }, // D4
    { t: 0.22, f: 329.63, v: 0.105 }, // E4
    { t: 0.38, f: 392.0, v: 0.11 },   // G4
    { t: 0.54, f: 329.63, v: 0.1 },   // E4
    { t: 0.71, f: 440.0, v: 0.11 },   // A4
    { t: 0.89, f: 392.0, v: 0.105 },  // G4
    { t: 1.07, f: 329.63, v: 0.095 }, // E4
  ]

  rollNotes.forEach(({ t, f, v }) => {
    playMuffledWoodTap(bus, {
      freq: f,
      endFreq: f * 0.82,
      startOffset: t,
      duration: 0.13,
      volume: v,
      reverbSend: 0.45,
    })
  })

  // Cushioned soft settle in the dispenser chute + gentle single music-box note
  playMuffledWoodTap(bus, {
    freq: 196.0,
    endFreq: 118.0,
    startOffset: 1.25,
    duration: 0.18,
    volume: 0.15,
    reverbSend: 0.3,
  })
  playWarmMusicBoxNote(bus, {
    freq: 587.33, // D5
    startOffset: 1.32,
    duration: 1.3,
    volume: 0.12,
  })
}

/** 4A. Prize Opening Buildup: hushed 1.9s rising harp/music-box anticipation shimmer */
export function playPrizeOpeningSwell(): void {
  const bus = ensureWarmBus()
  if (!bus) return
  const buildup = [
    { freq: 261.63, offset: 0.05, duration: 1.1, volume: 0.065 }, // C4
    { freq: 329.63, offset: 0.38, duration: 1.15, volume: 0.075 }, // E4
    { freq: 392.0, offset: 0.72, duration: 1.2, volume: 0.085 },   // G4
    { freq: 440.0, offset: 1.05, duration: 1.2, volume: 0.095 },   // A4
    { freq: 523.25, offset: 1.38, duration: 1.25, volume: 0.105 }, // C5
    { freq: 587.33, offset: 1.66, duration: 1.1, volume: 0.11 },   // D5
  ]
  buildup.forEach((n) => {
    playWarmMusicBoxNote(bus, {
      freq: n.freq,
      startOffset: n.offset,
      duration: n.duration,
      volume: n.volume,
      reverbSend: 0.9,
    })
  })
}

/** 4B. Prize Opens: dreamy, cozy Christmas music-box & harp arpeggio bloom */
export function playPrizeOpenChord(): void {
  const bus = ensureWarmBus()
  if (!bus) return
  // Warm F major 9 holiday music-box arpeggio (cozy, gentle, magical)
  const chord = [
    { freq: 349.23, offset: 0.0, duration: 1.5, volume: 0.12 },  // F4
    { freq: 440.0, offset: 0.1, duration: 1.55, volume: 0.125 }, // A4
    { freq: 523.25, offset: 0.2, duration: 1.65, volume: 0.13 }, // C5
    { freq: 659.25, offset: 0.31, duration: 1.8, volume: 0.13 }, // E5
    { freq: 783.99, offset: 0.43, duration: 2.0, volume: 0.11 }, // G5
  ]
  chord.forEach((n) => {
    playWarmMusicBoxNote(bus, {
      freq: n.freq,
      startOffset: n.offset,
      duration: n.duration,
      volume: n.volume,
      reverbSend: 0.95,
    })
  })
}

/** 5. Redeem Voucher Stamp: calm, cushioned soft felt ink-pad press */
export function playSoftStamp(): void {
  const bus = ensureWarmBus()
  if (!bus) return
  playMuffledWoodTap(bus, {
    freq: 130,
    endFreq: 54,
    startOffset: 0,
    duration: 0.19,
    volume: 0.22,
    reverbSend: 0.25,
  })
  // One hushed warm harp confirmation note fading softly behind the stamp
  playWarmMusicBoxNote(bus, {
    freq: 523.25, // C5
    startOffset: 0.12,
    duration: 1.35,
    volume: 0.1,
    reverbSend: 0.8,
  })
}
