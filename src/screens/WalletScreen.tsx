import { useEffect, useState } from 'react'
import { ArrowRight, Layers, LayoutList } from 'lucide-react'
import { HapticButton } from '../components/HapticButton'
import { triggerVibration } from '../services/haptics'
import { useGame } from '../store/GameContext'
import { HollySprig, SnowflakeDot } from '../components/HolidayAccents'
import { WalletPassCard } from '../components/WalletPassCard'

export function WalletScreen() {
  const {
    allWalletCoupons,
    progress,
    getCouponById,
    openRedeemCoupon,
    setActiveScreen,
  } = useGame()

  const unlocked = progress.unlockedCoupons.filter((record) =>
    Boolean(getCouponById(record.couponId)),
  )
  const [focusedCouponId, setFocusedCouponId] = useState<string | null>(null)
  const [isStackedMode, setIsStackedMode] = useState(true)

  // Clear focused ID if unlocked list was reset via ?dev=true
  useEffect(() => {
    if (
      focusedCouponId &&
      !unlocked.some((record) => record.couponId === focusedCouponId)
    ) {
      setFocusedCouponId(null)
    }
  }, [unlocked, focusedCouponId])

  const readyCount = unlocked.filter((u) => !u.redeemedAt).length
  const redeemedCount = unlocked.length - readyCount

  return (
    <div
      className={`flex flex-col gap-3.5 ${
        unlocked.length === 0 ? 'flex-1' : 'pb-6 shrink-0'
      }`}
    >
      {/* Holly-flanked header */}
      <div className="space-y-1.5 pt-0.5">
        <div className="flex items-center justify-center gap-2">
          <HollySprig className="w-6 h-6" />
          <h1 className="font-display text-[20px] font-semibold tracking-wide text-ink uppercase">
            My Date Coupons
          </h1>
          <HollySprig className="w-6 h-6" flip />
        </div>

        {unlocked.length > 0 && (
          <div className="flex items-center justify-between px-1 text-[11px] text-ink-muted">
            <span>
              {readyCount} ready
              {redeemedCount > 0 ? ` · ${redeemedCount} redeemed` : ''}
            </span>

            {unlocked.length >= 2 && (
              <HapticButton
                id="btn-wallet-layout-toggle"
                haptic="soft"
                onClick={() => {
                  setIsStackedMode((prev) => !prev)
                  setFocusedCouponId(null)
                }}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-paper-warm border border-ink/15 text-[10.5px] font-semibold text-ink hover:bg-gold-soft/45 transition-colors"
              >
                {isStackedMode ? (
                  <>
                    <LayoutList className="w-3 h-3" />
                    <span>Fan Out</span>
                  </>
                ) : (
                  <>
                    <Layers className="w-3 h-3" />
                    <span>Stack Deck</span>
                  </>
                )}
              </HapticButton>
            )}
          </div>
        )}
      </div>

      {unlocked.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
          <div className="stationery-card rounded-[26px] px-6 py-8 space-y-4 w-full">
            {/* Boutique empty coupon sleeve motif */}
            <div
              aria-hidden="true"
              className="mx-auto w-36 h-22 rounded-2xl border-[1.5px] border-dashed border-ink/25 bg-paper-warm/70 flex flex-col items-center justify-center gap-1.5"
            >
              <div className="flex items-center gap-2 opacity-75">
                <SnowflakeDot className="w-3.5 h-3.5" />
                <HollySprig className="w-6 h-6" />
                <SnowflakeDot className="w-3.5 h-3.5" />
              </div>
              <span className="text-[9px] uppercase tracking-[0.2em] text-ink-muted font-semibold">
                Coupon Sleeve
              </span>
            </div>

            <div className="space-y-1.5">
              <p className="font-display text-xl font-semibold text-ink">
                Your Holiday Wallet Is Empty
              </p>
              <p className="text-sm text-ink-muted leading-relaxed">
                Answer dating-memory trivia to earn coins and crack open your
                first surprise capsule.
              </p>
            </div>

            <HapticButton
              id="btn-empty-wallet-to-quiz"
              haptic="tap"
              onClick={() => setActiveScreen('quiz')}
              className="stationery-pill w-full py-3 px-5 rounded-full bg-evergreen text-paper text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-evergreen-deep"
            >
              <span>Earn Your First Coin</span>
              <ArrowRight className="w-4 h-4" />
            </HapticButton>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {/* Scrollable Apple Wallet pass deck (supports native touch scroll in both stacked & fanned views) */}
          <div id="wallet-pass-deck" className="pt-1 pb-2">
            {unlocked.map((record, index) => {
              const coupon = getCouponById(record.couponId)
              if (!coupon) return null

              const isFocused = focusedCouponId === coupon.id
              const prevRecord = index > 0 ? unlocked[index - 1] : null
              const prevIsFocused = Boolean(
                prevRecord && focusedCouponId === prevRecord.couponId,
              )

              return (
                <WalletPassCard
                  key={record.couponId}
                  coupon={coupon}
                  record={record}
                  index={index}
                  isFocused={isFocused}
                  prevIsFocused={prevIsFocused}
                  isStackedMode={isStackedMode}
                  totalCount={unlocked.length}
                  onSelect={() => {
                    triggerVibration('soft')
                    setFocusedCouponId((prev) =>
                      prev === coupon.id ? null : coupon.id,
                    )
                  }}
                  onOpenVoucher={() => {
                    triggerVibration('tap')
                    openRedeemCoupon(coupon.id)
                  }}
                />
              )
            })}
          </div>

          <div className="text-center space-y-0.5 pb-2">
            {unlocked.length >= 2 && (
              <p className="text-[11px] text-ink-muted">
                {isStackedMode
                  ? 'Tap a card to peek, or scroll to browse'
                  : 'Scroll to browse · Tap any voucher to open'}
              </p>
            )}
            <p className="text-[11px] font-medium text-ink-muted/85">
              {unlocked.length} of {allWalletCoupons.length} holiday vouchers
              unlocked
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
