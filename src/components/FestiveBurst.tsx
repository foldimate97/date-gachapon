import { motion, useReducedMotion } from 'framer-motion'

interface FestiveBurstProps {
  variant?: 'capsule' | 'stamp' | 'finale'
}

interface ParticleSpec {
  id: string
  dx: number
  dy: number
  rotate: number
  delay: number
  color: string
  shape: 'star' | 'dot' | 'flake' | 'ribbon'
}

const CAPSULE_PARTICLES: ParticleSpec[] = [
  { id: 'c1', dx: -112, dy: -92, rotate: -40, delay: 0.02, color: '#C9A45C', shape: 'star' },
  { id: 'c2', dx: -76, dy: -118, rotate: 30, delay: 0.05, color: '#9DB5C2', shape: 'flake' },
  { id: 'c3', dx: -28, dy: -126, rotate: 20, delay: 0.03, color: '#B44B48', shape: 'dot' },
  { id: 'c4', dx: 34, dy: -122, rotate: -25, delay: 0.06, color: '#5E7A65', shape: 'ribbon' },
  { id: 'c5', dx: 84, dy: -108, rotate: 45, delay: 0.04, color: '#C9A45C', shape: 'star' },
  { id: 'c6', dx: 116, dy: -74, rotate: -35, delay: 0.07, color: '#9DB5C2', shape: 'flake' },
  { id: 'c7', dx: -122, dy: -18, rotate: 60, delay: 0.08, color: '#E0BCC8', shape: 'ribbon' },
  { id: 'c8', dx: 124, dy: -12, rotate: -55, delay: 0.09, color: '#B44B48', shape: 'dot' },
  { id: 'c9', dx: -94, dy: 46, rotate: 25, delay: 0.1, color: '#5E7A65', shape: 'dot' },
  { id: 'c10', dx: 96, dy: 52, rotate: -20, delay: 0.11, color: '#C9A45C', shape: 'star' },
  { id: 'c11', dx: -44, dy: 72, rotate: 40, delay: 0.12, color: '#9DB5C2', shape: 'flake' },
  { id: 'c12', dx: 52, dy: 78, rotate: -45, delay: 0.1, color: '#E0BCC8', shape: 'dot' },
]

const STAMP_PARTICLES: ParticleSpec[] = [
  { id: 's1', dx: -86, dy: -56, rotate: -30, delay: 0.12, color: '#C9A45C', shape: 'star' },
  { id: 's2', dx: -22, dy: -78, rotate: 22, delay: 0.14, color: '#B44B48', shape: 'dot' },
  { id: 's3', dx: 48, dy: -72, rotate: 38, delay: 0.13, color: '#C9A45C', shape: 'star' },
  { id: 's4', dx: 92, dy: -32, rotate: -28, delay: 0.15, color: '#5E7A65', shape: 'ribbon' },
  { id: 's5', dx: -92, dy: 14, rotate: 42, delay: 0.16, color: '#9DB5C2', shape: 'flake' },
  { id: 's6', dx: 86, dy: 28, rotate: -40, delay: 0.16, color: '#B44B48', shape: 'dot' },
  { id: 's7', dx: -46, dy: 58, rotate: 18, delay: 0.17, color: '#C9A45C', shape: 'dot' },
  { id: 's8', dx: 36, dy: 62, rotate: -24, delay: 0.15, color: '#9DB5C2', shape: 'flake' },
]

function ParticleGlyph({ particle }: { particle: ParticleSpec }) {
  if (particle.shape === 'star') {
    return (
      <span style={{ color: particle.color }} className="text-sm leading-none">
        ✦
      </span>
    )
  }
  if (particle.shape === 'flake') {
    return (
      <span style={{ color: particle.color }} className="text-xs leading-none">
        ❄
      </span>
    )
  }
  if (particle.shape === 'ribbon') {
    return (
      <span
        style={{ backgroundColor: particle.color }}
        className="block w-2.5 h-1.5 rounded-[2px]"
      />
    )
  }
  return (
    <span
      style={{ backgroundColor: particle.color }}
      className="block w-1.5 h-1.5 rounded-full"
    />
  )
}

export function FestiveBurst({ variant = 'capsule' }: FestiveBurstProps) {
  const prefersReducedMotion = useReducedMotion()
  if (prefersReducedMotion) return null

  const particles = variant === 'stamp' ? STAMP_PARTICLES : CAPSULE_PARTICLES

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-30 flex items-center justify-center"
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ x: 0, y: 0, scale: 0.35, opacity: 0, rotate: 0 }}
          animate={{
            x: particle.dx,
            y: [0, particle.dy, particle.dy + 26],
            scale: [0.35, 1.12, 0.85],
            opacity: [0, 0.95, 0],
            rotate: particle.rotate,
          }}
          transition={{
            duration: variant === 'stamp' ? 0.95 : 1.25,
            delay: particle.delay,
            ease: [0.18, 0.84, 0.34, 1],
          }}
          className="absolute"
        >
          <ParticleGlyph particle={particle} />
        </motion.div>
      ))}
    </div>
  )
}
