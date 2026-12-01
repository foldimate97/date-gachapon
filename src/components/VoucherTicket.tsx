import { useMemo } from 'react'
import { Heart } from 'lucide-react'
import type { CouponItem } from '../types/game'
import { HollySprig, SnowflakeDot } from './HolidayAccents'

interface VoucherTicketProps {
  coupon: CouponItem
  validityText: string
  isRedeemed: boolean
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

export function VoucherTicket({
  coupon,
  validityText,
  isRedeemed,
  redeemedDateLabel,
}: VoucherTicketProps) {
  const bars = useMemo(
    () => generateBarcodeBars(coupon.barcodeCode),
    [coupon.barcodeCode],
  )

  return (
    <div className="relative w-full">
      {/* Candy-stripe outer stationery frame */}
      <div className="voucher-stripe-frame relative rounded-[24px] p-[11px] border-[1.8px] border-ink/80 shadow-[0_18px_36px_-18px_rgba(46,42,39,0.34)] overflow-hidden">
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
        <div className="relative rounded-[14px] bg-paper border-[1.6px] border-ink/75 px-5 pt-8 pb-6 text-center overflow-hidden">
          {/* 4 Hand-drawn holly corner sprigs */}
          <HollySprig className="w-7 h-7 absolute top-2 left-2" />
          <HollySprig className="w-7 h-7 absolute top-2 right-2" flip />
          <HollySprig className="w-6 h-6 absolute bottom-2 left-2 opacity-90" />
          <HollySprig className="w-6 h-6 absolute bottom-2 right-2 opacity-90" flip />

          {/* Eyebrow & Hero Title */}
          <p className="text-[10.5px] uppercase tracking-[0.22em] font-bold text-cranberry mb-2">
            {coupon.eyebrow}
          </p>

          <h1 className="font-display text-[30px] leading-[1.08] font-bold text-ink tracking-tight mb-2.5">
            {coupon.title}
          </h1>

          <p className="text-xs text-ink-muted leading-relaxed max-w-[235px] mx-auto mb-5">
            {coupon.description}
          </p>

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

          {/* Angled Chunky Rubber Stamp Overlay (animated slam FX lands in Phase 4) */}
          {isRedeemed && (
            <div
              id="redeemed-stamp-badge"
              className="pointer-events-none absolute right-2 bottom-9 -rotate-12 border-[3px] border-cranberry bg-paper/92 text-cranberry rounded-lg px-3.5 py-1.5 shadow-md"
            >
              <p className="font-display text-lg font-extrabold tracking-widest leading-none">
                REDEEMED
              </p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Heart className="w-3 h-3 fill-cranberry" />
                {redeemedDateLabel && (
                  <span className="text-[9px] font-bold uppercase tracking-widest">
                    {redeemedDateLabel}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
