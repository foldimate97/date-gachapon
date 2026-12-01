import { ArrowLeft, ChevronsRight, Heart } from 'lucide-react'
import { useGame } from '../store/GameContext'
import { HollySprig } from '../components/HolidayAccents'

function formatRedeemDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return 'Redeemed'
  }
}

export function RedeemScreen() {
  const {
    content,
    selectedCouponId,
    getCouponById,
    getUnlockedRecord,
    redeemCoupon,
    setActiveScreen,
  } = useGame()

  const coupon = selectedCouponId ? getCouponById(selectedCouponId) : undefined
  const record = selectedCouponId
    ? getUnlockedRecord(selectedCouponId)
    : undefined

  if (!coupon || !record) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
        <p className="font-display text-lg text-ink">Coupon not found in wallet.</p>
        <button
          type="button"
          onClick={() => setActiveScreen('wallet')}
          className="stationery-pill py-2.5 px-5 rounded-full bg-paper-warm text-sm font-semibold text-ink"
        >
          Back to Wallet
        </button>
      </div>
    )
  }

  const isRedeemed = Boolean(record.redeemedAt)
  const validityText = coupon.validity ?? content.settings.defaultValidity

  return (
    <div className="flex-1 flex flex-col justify-between gap-5 py-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          id="btn-redeem-back"
          onClick={() => setActiveScreen('wallet')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Wallet</span>
        </button>
        <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-semibold">
          In-Store Voucher
        </span>
      </div>

      {/* Expanded candy-stripe vintage voucher */}
      <div className="voucher-stripe-frame relative rounded-[24px] p-3 shadow-[0_14px_30px_-14px_rgba(46,42,39,0.3)]">
        <div className="relative rounded-[16px] bg-paper border border-ink/25 px-5 py-7 text-center overflow-hidden">
          <HollySprig className="w-7 h-7 absolute top-2 left-2" />
          <HollySprig className="w-7 h-7 absolute top-2 right-2" flip />
          <HollySprig className="w-6 h-6 absolute bottom-2 left-2 opacity-85" />
          <HollySprig className="w-6 h-6 absolute bottom-2 right-2 opacity-85" flip />

          <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-cranberry mb-2">
            {coupon.eyebrow}
          </p>

          <h1 className="font-display text-[28px] leading-tight font-bold text-ink mb-2">
            {coupon.title}
          </h1>

          <p className="text-xs text-ink-muted leading-relaxed max-w-[230px] mx-auto mb-5">
            {coupon.description}
          </p>

          {/* Clean decorative barcode */}
          <div className="mx-auto max-w-[200px] py-2" aria-hidden="true">
            <svg viewBox="0 0 200 40" className="w-full h-10">
              {[
                4, 10, 14, 22, 26, 30, 38, 44, 48, 56, 62, 68, 72, 80, 86, 92,
                96, 104, 110, 118, 122, 128, 136, 142, 146, 154, 160, 166, 174,
                180, 186, 192,
              ].map((x, idx) => (
                <rect
                  key={x}
                  x={x}
                  y={2}
                  width={idx % 3 === 0 ? 4 : idx % 2 === 0 ? 2.5 : 1.5}
                  height={36}
                  fill="#2E2A27"
                />
              ))}
            </svg>
            <p className="text-[9px] tracking-[0.26em] text-ink-muted font-mono mt-1">
              {coupon.barcodeCode}
            </p>
          </div>

          <div className="border-t border-dashed border-ink/25 mt-4 pt-3">
            <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-muted">
              {validityText}
            </p>
          </div>

          {/* Chunky rubber stamp overlay (animated slam FX lands in Phase 4) */}
          {isRedeemed && (
            <div
              id="redeemed-stamp-badge"
              className="pointer-events-none absolute right-2 bottom-9 -rotate-12 border-[3px] border-cranberry bg-paper/90 text-cranberry rounded-lg px-3.5 py-1.5 shadow-sm"
            >
              <p className="font-display text-lg font-extrabold tracking-widest leading-none">
                REDEEMED
              </p>
              <Heart className="w-3.5 h-3.5 mx-auto mt-1 fill-cranberry" />
            </div>
          )}
        </div>
      </div>

      {/* Redemption action (upgraded to touch-drag slider in Phase 4) */}
      <div className="safe-bottom">
        {isRedeemed && record.redeemedAt ? (
          <div className="w-full py-3.5 px-5 rounded-full bg-evergreen-soft border border-evergreen/35 text-center text-sm font-semibold text-evergreen-deep">
            Redeemed {formatRedeemDate(record.redeemedAt)}
          </div>
        ) : (
          <button
            type="button"
            id="btn-redeem-coupon"
            onClick={() => redeemCoupon(coupon.id)}
            className="stationery-pill w-full py-3.5 px-5 rounded-full bg-cranberry text-paper text-sm font-bold tracking-wide inline-flex items-center justify-between hover:bg-cranberry-deep"
          >
            <span className="w-7 h-7 rounded-full bg-paper/20 border border-paper/40 inline-block" />
            <span className="inline-flex items-center gap-1.5">
              <span>SLIDE TO REDEEM</span>
              <ChevronsRight className="w-4 h-4" />
            </span>
            <span className="w-7" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}
