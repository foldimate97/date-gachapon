import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { triggerVibration } from '../services/haptics'
import { playCardSlide, playStampThud } from '../services/soundEffects'
import { useGame } from '../store/GameContext'
import { FestiveBurst } from '../components/FestiveBurst'
import { SlideToRedeemBar } from '../components/SlideToRedeemBar'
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

  // Tracks whether the user just slammed the stamp during this visit (vs revisiting an already-redeemed coupon)
  const [justRedeemed, setJustRedeemed] = useState(false)

  useEffect(() => {
    setJustRedeemed(false)
  }, [selectedCouponId])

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

  const handleRedeem = () => {
    setJustRedeemed(true)
    playStampThud()
    redeemCoupon(coupon.id)
  }

  return (
    <div className="flex-1 flex flex-col justify-between gap-5 py-2 relative">
      {justRedeemed && <FestiveBurst variant="stamp" />}

      <div className="flex items-center justify-between">
        <button
          type="button"
          id="btn-redeem-back"
          onClick={() => {
            playCardSlide()
            triggerVibration('soft')
            setActiveScreen('wallet')
          }}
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
          justRedeemed={justRedeemed}
          redeemedDateLabel={redeemedDateLabel}
        />
      </motion.div>

      {/* Touch-tuned Slide-to-Redeem bar -> Sage confirmation state */}
      <div className="safe-bottom min-h-[82px] flex flex-col justify-end">
        <AnimatePresence mode="wait">
          {isRedeemed && redeemedDateLabel ? (
            <motion.div
              key="redeemed-confirmation"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, delay: justRedeemed ? 0.18 : 0 }}
              className="space-y-2 text-center"
            >
              <div
                id="redeemed-confirmation-pill"
                className="w-full py-3.5 px-5 rounded-full bg-evergreen-soft border border-evergreen/40 text-sm font-semibold text-evergreen-deep inline-flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Redeemed {redeemedDateLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveScreen('wallet')}
                className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4"
              >
                Return to Holiday Wallet
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="redeem-slider"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              <SlideToRedeemBar onRedeem={handleRedeem} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
