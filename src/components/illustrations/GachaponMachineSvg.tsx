import { motion } from 'framer-motion'
import type { CapsuleStyle, CouponItem } from '../../types/game'

export type MachineAnimStage =
  | 'ready'
  | 'inserting'
  | 'coins-inserted'
  | 'shuffling'
  | 'dropped'

interface GachaponMachineSvgProps {
  remainingCoupons: CouponItem[]
  droppedCapsuleStyle: CapsuleStyle | null
  stage: MachineAnimStage
  canTurnCrank: boolean
  onCrankClick: () => void
}

const GLOBE_CAPSULE_COLORS: Record<
  CapsuleStyle,
  { top: string; band: string; bottom: string }
> = {
  'cranberry-stripe': { top: '#B44B48', band: '#FAF6EF', bottom: '#5E7A65' },
  'evergreen-dots': { top: '#5E7A65', band: '#EBD8AE', bottom: '#B44B48' },
  'gold-ribbon': { top: '#C9A45C', band: '#FAF6EF', bottom: '#B44B48' },
  'blush-stripe': { top: '#E0BCC8', band: '#FAF6EF', bottom: '#C9A45C' },
  'frost-star': { top: '#9DB5C2', band: '#FAF6EF', bottom: '#5E7A65' },
}

// Cozy resting positions inside the glass dome (up to 7 visible capsules)
const RESTING_SLOTS = [
  { x: 102, y: 120, r: -14 },
  { x: 140, y: 126, r: 10 },
  { x: 178, y: 118, r: -22 },
  { x: 118, y: 92, r: 18 },
  { x: 158, y: 90, r: -8 },
  { x: 86, y: 100, r: 24 },
  { x: 192, y: 98, r: -18 },
]

// Playful orbital tumbling keyframes per capsule when shuffling
const SHUFFLE_OFFSETS = [
  { x: [0, 34, -18, 22, -6, 0], y: [0, -28, -14, -36, -8, 0], r: [-14, 110, 220, 310, 350, 360] },
  { x: [0, -32, 24, -16, 12, 0], y: [0, -36, -12, -26, -6, 0], r: [10, -100, -210, -300, -345, -350] },
  { x: [0, -26, -42, 10, -12, 0], y: [0, -22, -38, -14, -4, 0], r: [-22, 95, 200, 290, 330, 338] },
  { x: [0, 28, 40, -14, 8, 0], y: [0, 18, -22, 10, -6, 0], r: [18, 130, 240, 320, 365, 378] },
  { x: [0, -30, 14, 28, -10, 0], y: [0, 22, -18, 12, -4, 0], r: [-8, -120, -240, -310, -355, -368] },
  { x: [0, 38, 12, -10, 6, 0], y: [0, -18, 14, -24, 0, 0], r: [24, 140, 260, 330, 370, 384] },
  { x: [0, -34, -12, 16, -4, 0], y: [0, -16, 16, -20, 0, 0], r: [-18, -135, -250, -325, -365, -378] },
]

export function GachaponMachineSvg({
  remainingCoupons,
  droppedCapsuleStyle,
  stage,
  canTurnCrank,
  onCrankClick,
}: GachaponMachineSvgProps) {
  const isShuffling = stage === 'shuffling'
  const isInserting = stage === 'inserting'
  const showDroppedInChute = stage === 'dropped' && droppedCapsuleStyle
  const droppedColors = droppedCapsuleStyle
    ? GLOBE_CAPSULE_COLORS[droppedCapsuleStyle]
    : null

  return (
    <div className="relative w-full max-w-[280px] mx-auto select-none">
      <svg viewBox="0 0 280 345" className="w-full h-auto overflow-visible" fill="none">
        {/* Soft floor shadow */}
        <ellipse cx="140" cy="333" rx="88" ry="9" fill="#2E2A27" opacity="0.12" />

        {/* Twinkling stars & shake lines during shuffle */}
        {isShuffling && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 1, 0.4, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            <path d="M40 72C33 90 33 112 42 132" stroke="#2E2A27" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
            <path d="M240 72C247 90 247 112 238 132" stroke="#2E2A27" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
            <path d="M42 46L45 53L52 56L45 59L42 66L39 59L32 56L39 53L42 46Z" fill="#C9A45C" />
            <path d="M238 40L241 48L249 51L241 54L238 62L235 54L227 51L235 48L238 40Z" fill="#C9A45C" />
            <circle cx="248" cy="144" r="2.8" fill="#C9A45C" />
            <circle cx="32" cy="142" r="2.4" fill="#9DB5C2" />
          </motion.g>
        )}

        {/* Glass Globe Group (subtly rattles while shuffling) */}
        <motion.g
          animate={
            isShuffling
              ? { x: [0, -2.5, 2.5, -2, 2, 0], rotate: [0, -1, 1, -0.8, 0.8, 0] }
              : { x: 0, rotate: 0 }
          }
          transition={
            isShuffling
              ? { duration: 0.28, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.2 }
          }
          style={{ transformOrigin: '140px 104px' }}
        >
          {/* Back glass fill */}
          <circle
            cx="140"
            cy="102"
            r="78"
            fill="#DCE7EC"
            fillOpacity="0.45"
            stroke="#2E2A27"
            strokeWidth="2.6"
          />

          <defs>
            <clipPath id="gachapon-globe-clip">
              <circle cx="140" cy="102" r="75" />
            </clipPath>
          </defs>

          {/* Animated capsules inside the glass dome */}
          <g clipPath="url(#gachapon-globe-clip)">
            {remainingCoupons.slice(0, RESTING_SLOTS.length).map((coupon, idx) => {
              const slot = RESTING_SLOTS[idx]
              const anim = SHUFFLE_OFFSETS[idx % SHUFFLE_OFFSETS.length]
              const colors = GLOBE_CAPSULE_COLORS[coupon.capsuleStyle]

              return (
                <motion.g
                  key={coupon.id}
                  initial={false}
                  animate={
                    isShuffling
                      ? {
                          x: anim.x,
                          y: anim.y,
                          rotate: anim.r,
                        }
                      : {
                          x: 0,
                          y: 0,
                          rotate: slot.r,
                        }
                  }
                  transition={
                    isShuffling
                      ? {
                          duration: 1.15,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                      : { type: 'spring', stiffness: 200, damping: 20 }
                  }
                  style={{ transformOrigin: `${slot.x}px ${slot.y}px` }}
                >
                  <circle cx={slot.x} cy={slot.y} r="18" fill={colors.bottom} />
                  <path
                    d={`M${slot.x - 18} ${slot.y}A18 18 0 0 1 ${slot.x + 18} ${slot.y}H${slot.x - 18}Z`}
                    fill={colors.top}
                  />
                  <rect
                    x={slot.x - 18}
                    y={slot.y - 3}
                    width="36"
                    height="6"
                    fill={colors.band}
                    stroke="#2E2A27"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={slot.x}
                    cy={slot.y}
                    r="18"
                    stroke="#2E2A27"
                    strokeWidth="2"
                  />
                  <circle
                    cx={slot.x - 6}
                    cy={slot.y - 7}
                    r="2.4"
                    fill="#FAF6EF"
                    opacity="0.7"
                  />
                </motion.g>
              )
            })}
          </g>

          {/* Specular glass reflection */}
          <path
            d="M84 62C75 74 72 90 75 106"
            stroke="#FFFFFF"
            strokeWidth="5.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="88" cy="48" r="3.5" fill="#FFFFFF" opacity="0.75" />

          {/* Top terracotta lid */}
          <rect
            x="92"
            y="18"
            width="96"
            height="16"
            rx="8"
            fill="#C76A63"
            stroke="#2E2A27"
            strokeWidth="2.5"
          />
          <rect
            x="104"
            y="12"
            width="72"
            height="8"
            rx="4"
            fill="#B44B48"
            stroke="#2E2A27"
            strokeWidth="2.2"
          />
          <line x1="106" y1="24" x2="174" y2="24" stroke="#E9B9B5" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        </motion.g>

        {/* Cream neck collar */}
        <path
          d="M88 164H192L198 182H82L88 164Z"
          fill="#EFE5D4"
          stroke="#2E2A27"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Muted cranberry main housing */}
        <rect
          x="74"
          y="182"
          width="132"
          height="118"
          rx="10"
          fill="#C56760"
          stroke="#2E2A27"
          strokeWidth="2.6"
        />
        {/* Subtle shading panel */}
        <rect
          x="78"
          y="186"
          width="10"
          height="110"
          rx="4"
          fill="#E5A29B"
          opacity="0.28"
        />

        {/* Cream base plinth */}
        <path
          d="M66 300H214L220 326C220 329 217 332 213 332H67C63 332 60 329 60 326L66 300Z"
          fill="#EFE5D4"
          stroke="#2E2A27"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line x1="72" y1="316" x2="208" y2="316" stroke="#2E2A27" strokeWidth="1.4" opacity="0.25" />

        {/* Brass Coin Slot (Upper Right) */}
        <g>
          <rect
            x="177"
            y="196"
            width="16"
            height="28"
            rx="3.5"
            fill="#EBD8AE"
            stroke="#2E2A27"
            strokeWidth="2"
          />
          <rect x="183" y="201" width="4" height="18" rx="1.5" fill="#2E2A27" />
        </g>

        {/* Animated Gold Coin Dropping into Slot */}
        {isInserting && (
          <motion.g
            initial={{ x: 0, y: -52, opacity: 0, scale: 1.05 }}
            animate={{
              x: [0, 0, 0],
              y: [-48, -10, 4],
              opacity: [0, 1, 1, 0],
              scaleX: [1, 0.85, 0.35],
            }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            style={{ transformOrigin: '185px 206px' }}
          >
            <circle cx="185" cy="204" r="13" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="2" />
            <circle cx="185" cy="204" r="8.5" fill="#D5B268" stroke="#8C6B2D" strokeWidth="1.2" />
          </motion.g>
        )}

        {/* Coin inserted sparkle pulse near slot */}
        {stage === 'coins-inserted' && (
          <motion.path
            d="M204 196L206 201L211 203L206 205L204 210L202 205L197 203L202 201L204 196Z"
            fill="#EBD8AE"
            stroke="#2E2A27"
            strokeWidth="1"
            animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{ transformOrigin: '204px 203px' }}
          />
        )}

        {/* Dispenser Chute (Bottom Left) */}
        <g>
          <path
            d="M86 298V268C86 259 93 252 102 252H112C121 252 128 259 128 268V298H86Z"
            fill="#3B332F"
            stroke="#2E2A27"
            strokeWidth="2.4"
          />
          <rect x="82" y="295" width="50" height="7" rx="3" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="2" />

          {/* Dropped capsule visible inside chute right before reveal */}
          {showDroppedInChute && droppedColors && (
            <motion.g
              initial={{ y: -22, opacity: 0, scale: 0.7 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            >
              <circle cx="107" cy="282" r="13" fill={droppedColors.bottom} />
              <path d="M94 282A13 13 0 0 1 120 282H94Z" fill={droppedColors.top} />
              <rect x="94" y="279.5" width="26" height="5" fill={droppedColors.band} stroke="#2E2A27" strokeWidth="1.2" />
              <circle cx="107" cy="282" r="13" stroke="#2E2A27" strokeWidth="1.8" />
            </motion.g>
          )}
        </g>

        {/* Central Scalloped Starburst Crank Assembly (Clickable!) */}
        <g
          onClick={canTurnCrank ? onCrankClick : undefined}
          style={{ cursor: canTurnCrank ? 'pointer' : 'default' }}
          role={canTurnCrank ? 'button' : undefined}
          aria-label={canTurnCrank ? 'Turn the crank handle' : undefined}
        >
          {/* Outer crank housing */}
          <circle
            cx="144"
            cy="236"
            r="30"
            fill="#EFE5D4"
            stroke="#2E2A27"
            strokeWidth="2.5"
          />
          <circle
            cx="144"
            cy="236"
            r="23"
            fill={canTurnCrank ? '#EBD8AE' : '#DDD3C2'}
            stroke="#2E2A27"
            strokeWidth="1.8"
          />

          {/* Rotating starburst flower knob */}
          <motion.g
            animate={
              isShuffling
                ? { rotate: 360 }
                : canTurnCrank
                  ? { rotate: [0, 14, 0] }
                  : { rotate: 0 }
            }
            transition={
              isShuffling
                ? { duration: 0.75, ease: [0.34, 1.35, 0.64, 1] }
                : canTurnCrank
                  ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.2 }
            }
            style={{ transformOrigin: '144px 236px' }}
          >
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={angle}
                cx="144"
                cy="225"
                rx="4.2"
                ry="10.5"
                fill="#FAF6EF"
                stroke="#2E2A27"
                strokeWidth="1.6"
                transform={`rotate(${angle} 144 236)`}
              />
            ))}
            <circle cx="144" cy="236" r="5" fill="#C9A45C" stroke="#2E2A27" strokeWidth="1.6" />
          </motion.g>

          {/* Curved clockwise turn arrow indicator */}
          {canTurnCrank && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.1, repeat: Infinity }}
            >
              <path
                d="M174 214C184 224 186 244 178 258"
                stroke="#2E2A27"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M174 252L177.5 260L185 256"
                stroke="#2E2A27"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          )}
        </g>
      </svg>
    </div>
  )
}
