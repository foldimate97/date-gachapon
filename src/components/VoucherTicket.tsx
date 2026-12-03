import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import type { CouponItem } from '../types/game'
import { HollySprig, SnowflakeDot } from './HolidayAccents'

interface VoucherTicketProps {
  coupon: CouponItem
  validityText: string
  isRedeemed: boolean
  justRedeemed?: boolean
  redeemedDateLabel?: string | null
}

/**
 * Deterministically turns a coupon barcode string (e.g. "HOLIDAY-SEPHORA-50")
 * into crisp, realistic varying-width vertical barcode bars.
 */
function generateBarcodeBars(code: string): Array<{ x: number; w: number }> {
  const bars: Array<{ x: number; w: number }> = []
  let cursor = 6

  // Quiet-zone guard bars (left)
  bars.push({ x: cursor, w: 2.5 })
  cursor += 5
  bars.push({ x: cursor, w: 1.5 })
  cursor += 4.5

  const seed = code.toUpperCase() || 'HOLIDAY-GIFT'
  let idx = 0
  while (cursor < 180) {
    const ch = seed.charCodeAt(idx % seed.length)
    const hash = (ch * 31 + idx * 17) % 11
    const barW = hash < 3 ? 4 : hash < 7 ? 2.4 : 1.4
    const gap = hash % 3 === 0 ? 3.8 : 2.6
    bars.push({ x: Number(cursor.toFixed(1)), w: barW })
    cursor += barW + gap
    idx += 1
  }

  // Right guard bars
  bars.push({ x: 185, w: 1.5 })
  bars.push({ x: 189.5, w: 2.5 })
  return bars
}

const STAMP_SPARKLES = [
  { id: 's1', x: -58, y: -34, color: '#C9A45C', char: '✦' },
  { id: 's2', x: 52, y: -38, color: '#B44B48', char: '✦' },
  { id: 's3', x: 64, y: 12, color: '#C9A45C', char: '•' },
  { id: 's4', x: -46, y: 32, color: '#B44B48', char: '•' },
  { id: 's5', x: 34, y: 36, color: '#C9A45C', char: '✦' },
]

export function VoucherTicket({
  coupon,
  validityText,
  isRedeemed,
  justRedeemed = false,
  redeemedDateLabel,
}: VoucherTicketProps) {
  const bars = useMemo(
    () => generateBarcodeBars(coupon.barcodeCode),
    [coupon.barcodeCode],
  )

  const isRare = coupon.rarity === 'rare'
  const isGrand = coupon.rarity === 'grand'
  const stripeFrameClass = isGrand
    ? 'voucher-stripe-grand'
    : isRare
      ? 'voucher-stripe-rare'
      : 'voucher-stripe-frame'

  return (
    <motion.div
      animate={
        justRedeemed
          ? {
              y: [0, 6, -2.5, 1.5, 0],
              rotate: [0, -1.2, 0.75, -0.35, 0],
              scale: [1, 0.982, 1.008, 1],
            }
          : { y: 0, rotate: 0, scale: 1 }
      }
      transition={
        justRedeemed
          ? { duration: 0.36, delay: 0.14, ease: 'easeOut' }
          : { duration: 0.2 }
      }
      className="relative w-full"
    >
      {/* Rarity-aware candy-stripe outer stationery frame */}
      <div
        className={`${stripeFrameClass} relative rounded-[24px] p-[11px] border-[1.8px] border-ink/80 shadow-[0_18px_36px_-18px_rgba(46,42,39,0.34)] overflow-hidden`}
      >
        {/* Top semicircular ticket notch cutout */}
        <span
          aria-hidden="true"
          className="paper-surface pointer-events-none absolute -top-[14px] left-1/2 -translate-x-1/2 w-7 h-7 rounded-full border-[1.8px] border-ink/80 z-20"
        />
        {/* Bottom semicircular ticket notch cutout */}
        <span
          aria-hidden="true"
          className="paper-surface pointer-events-none absolute -bottom-[14px] left-1/2 -translate-x-1/2 w-7 h-7 rounded-full border-[1.8px] border-ink/80 z-20"
        />

        {/* Inner ivory paper voucher body */}
        <div
          className={`relative rounded-[14px] border-[1.6px] px-5 pt-7 pb-6 text-center overflow-hidden ${
            isGrand
              ? 'bg-[#FFFDF7] border-[#B88F3E]'
              : isRare
                ? 'bg-[#FFFBF9] border-cranberry/80'
                : 'bg-paper border-ink/75'
          }`}
        >
          {/* 4 Hand-drawn holly corner sprigs */}
          <HollySprig className="w-7 h-7 absolute top-2 left-2" />
          <HollySprig className="w-7 h-7 absolute top-2 right-2" flip />
          <HollySprig className="w-6 h-6 absolute bottom-2 left-2 opacity-90" />
          <HollySprig className="w-6 h-6 absolute bottom-2 right-2 opacity-90" flip />

          {/* Rarity foil badge for Rare & Grand prizes */}
          {coupon.rarityLabel && (isRare || isGrand) && (
            <div className="mb-2 flex justify-center">
              <span
                className={`inline-flex items-center px-3 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase tracking-[0.2em] shadow-xs ${
                  isGrand
                    ? 'bg-ink text-[#F3DFA6] border border-[#C9A45C]'
                    : 'bg-cranberry text-[#FFF5E4] border border-[#EBD8AE]/65'
                }`}
              >
                {coupon.rarityLabel}
              </span>
            </div>
          )}

          {/* Eyebrow & Hero Title */}
          <p
            className={`text-[10.5px] uppercase tracking-[0.22em] font-bold mb-2 ${
              isGrand ? 'text-[#9A742C]' : 'text-cranberry'
            }`}
          >
            {coupon.eyebrow}
          </p>

          <h1 className="font-display text-[28px] leading-[1.1] font-bold text-ink tracking-tight mb-2.5">
            {coupon.title}
          </h1>

          <p className="text-xs text-ink-muted leading-relaxed max-w-[240px] mx-auto mb-2">
            {coupon.description}
          </p>

          {coupon.finePrint ? (
            <p
              id="voucher-fine-print"
              className="text-[11px] italic font-medium text-ink-muted/95 max-w-[235px] mx-auto mb-4"
            >
              {coupon.finePrint}
            </p>
          ) : (
            <div className="mb-3" />
          )}

          {/* Deterministic SVG Barcode */}
          <div className="mx-auto max-w-[210px] py-1.5">
            <svg
              viewBox="0 0 198 46"
              className="w-full h-11"
              role="img"
              aria-label={`Voucher barcode ${coupon.barcodeCode}`}
            >
              {bars.map((bar, idx) => (
                <rect
                  key={`${bar.x}-${idx}`}
                  x={bar.x}
                  y={2}
                  width={bar.w}
                  height={42}
                  rx="0.4"
                  fill="#2E2A27"
                />
              ))}
            </svg>
            <p className="text-[9.5px] tracking-[0.28em] text-ink-muted font-mono mt-1.5">
              {coupon.barcodeCode}
            </p>
          </div>

          {/* Perforated horizontal tear line */}
          <div className="relative my-4 flex items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute -left-7 w-4 h-4 rounded-full bg-paper-warm border-r border-ink/40"
            />
            <div className="w-full border-t-[1.5px] border-dashed border-ink/25" />
            <span
              aria-hidden="true"
              className="absolute -right-7 w-4 h-4 rounded-full bg-paper-warm border-l border-ink/40"
            />
          </div>

          {/* Validity Footer */}
          <div className="flex items-center justify-center gap-2">
            <SnowflakeDot className="w-3.5 h-3.5 opacity-80 shrink-0" />
            <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-ink-muted">
              {validityText}
            </p>
            <SnowflakeDot className="w-3.5 h-3.5 opacity-80 shrink-0" />
          </div>

          {/* Chunky Angled Letterpress Rubber Stamp + Impact Slam FX */}
          {isRedeemed && (
            <div className="pointer-events-none absolute right-2.5 bottom-7 z-30">
              {/* Celebratory gold/cranberry sparkle pop right on impact */}
              {justRedeemed &&
                STAMP_SPARKLES.map((sparkle) => (
                  <motion.span
                    key={sparkle.id}
                    aria-hidden="true"
                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 0 }}
                    animate={{
                      x: sparkle.x,
                      y: sparkle.y,
                      scale: [0.3, 1.25, 0.85],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 0.65,
                      delay: 0.14,
                      ease: 'easeOut',
                    }}
                    style={{ color: sparkle.color }}
                    className="absolute left-1/2 top-1/2 text-sm font-bold"
                  >
                    {sparkle.char}
                  </motion.span>
                ))}

              <motion.div
                id="redeemed-stamp-badge"
                initial={
                  justRedeemed
                    ? { scale: 2.35, opacity: 0, y: -28, rotate: -24 }
                    : { scale: 1, opacity: 0.94, y: 0, rotate: -11 }
                }
                animate={{
                  scale: justRedeemed ? [2.35, 0.93, 1] : 1,
                  opacity: justRedeemed ? [0, 1, 0.94] : 0.94,
                  y: 0,
                  rotate: -11,
                }}
                transition={
                  justRedeemed
                    ? {
                        duration: 0.34,
                        times: [0, 0.62, 1],
                        ease: [0.2, 0.95, 0.3, 1],
                      }
                    : { duration: 0.15 }
                }
                className="rubber-stamp-ink relative rounded-[10px] border-[3.2px] border-cranberry bg-paper/90 text-cranberry px-3.5 py-2 shadow-[0_6px_16px_-8px_rgba(180,75,72,0.5)]"
              >
                {/* Fine inner stamp double-line frame */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[3px] rounded-[5px] border border-cranberry/55"
                />

                <p className="relative font-display text-[20px] font-extrabold tracking-[0.14em] leading-none">
                  REDEEMED
                </p>

                <div className="relative flex items-center justify-center gap-1.5 mt-1">
                  <Heart className="w-3.5 h-3.5 fill-cranberry" />
                  {redeemedDateLabel && (
                    <span className="text-[9.5px] font-extrabold uppercase tracking-[0.18em]">
                      {redeemedDateLabel}
                    </span>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
