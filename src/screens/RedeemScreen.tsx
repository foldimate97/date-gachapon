import { motion } from 'framer-motion'
import { ArrowLeft, ChevronsRight } from 'lucide-react'
import { useGame } from '../store/GameContext'
import { VoucherTicket } from '../components/VoucherTicket'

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
        <p className="font-display text-lg text-ink">
          Coupon not found in wallet.
        </p>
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
  const redeemedDateLabel = record.redeemedAt
    ? formatRedeemDate(record.redeemedAt)
    : null
  const validityText = coupon.validity ?? content.settings.defaultValidity
  const couponOrderNumber =
    content.coupons.findIndex((c) => c.id === coupon.id) + 1

  return (
    <div className="flex-1 flex flex-col justify-between gap-5 py-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          id="btn-redeem-back"
          onClick={() => setActiveScreen('wallet')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 -ml-2 rounded-full text-sm font-semibold text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Wallet</span>
        </button>

        <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted font-semibold">
          Voucher #{couponOrderNumber} of {content.coupons.length}
        </span>
      </div>

      {/* Expanded notched candy-stripe vintage voucher */}
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="my-auto py-2"
      >
        <VoucherTicket
          coupon={coupon}
          validityText={validityText}
          isRedeemed={isRedeemed}
          redeemedDateLabel={redeemedDateLabel}
        />
      </motion.div>

      {/* Redemption action (upgraded to spring touch-drag slider + rubber-stamp slam FX in Phase 4) */}
      <div className="safe-bottom space-y-1.5">
        {isRedeemed && redeemedDateLabel ? (
          <div className="w-full py-3.5 px-5 rounded-full bg-evergreen-soft border border-evergreen/35 text-center text-sm font-semibold text-evergreen-deep">
            Redeemed {redeemedDateLabel}
          </div>
        ) : (
          <>
            <button
              type="button"
              id="btn-redeem-coupon"
              onClick={() => redeemCoupon(coupon.id)}
              className="stationery-pill w-full py-3 px-3.5 rounded-full bg-cranberry text-paper text-sm font-bold tracking-wide inline-flex items-center justify-between hover:bg-cranberry-deep"
            >
              <span className="w-8 h-8 rounded-full bg-paper/20 border-[1.5px] border-paper/45 inline-flex items-center justify-center">
                <ChevronsRight className="w-4 h-4 text-paper" />
              </span>
              <span className="inline-flex items-center gap-1.5 tracking-[0.1em]">
                <span>SLIDE TO REDEEM</span>
                <ChevronsRight className="w-4 h-4 opacity-80" />
              </span>
              <span className="w-8" aria-hidden="true" />
            </button>
            <p className="text-center text-[11px] text-ink-muted">
              Show this voucher when you&apos;re ready to use it together
            </p>
          </>
        )}
      </div>
    </div>
  )
}
