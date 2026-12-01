import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useGame } from '../store/GameContext'
import { HollySprig } from '../components/HolidayAccents'
import type { WalletTheme } from '../types/game'

const WALLET_CARD_STYLES: Record<
  WalletTheme,
  { card: string; text: string; subtext: string }
> = {
  'gold-stripe': {
    card: 'bg-gold-soft wallet-gold-stripes border-ink/25',
    text: 'text-ink',
    subtext: 'text-ink/70',
  },
  evergreen: {
    card: 'bg-evergreen-soft border-ink/25',
    text: 'text-ink',
    subtext: 'text-ink/70',
  },
  cranberry: {
    card: 'bg-cranberry border-ink/30',
    text: 'text-paper',
    subtext: 'text-paper/80',
  },
  'blush-ribbon': {
    card: 'bg-blush border-ink/25',
    text: 'text-ink',
    subtext: 'text-ink/70',
  },
}

export function WalletScreen() {
  const {
    content,
    progress,
    getCouponById,
    openRedeemCoupon,
    setActiveScreen,
  } = useGame()

  const unlocked = progress.unlockedCoupons

  return (
    <div className="flex-1 flex flex-col gap-4">
      <div className="flex items-center justify-center gap-2 pt-1">
        <HollySprig className="w-6 h-6" />
        <h1 className="font-display text-[20px] font-semibold tracking-wide text-ink uppercase">
          My Date Coupons
        </h1>
        <HollySprig className="w-6 h-6" flip />
      </div>

      {unlocked.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
          <div className="stationery-card rounded-[26px] px-6 py-8 space-y-4 w-full">
            <p className="font-display text-xl font-semibold text-ink">
              Your Holiday Wallet Is Empty
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">
              Answer dating-memory trivia to earn coins and crack open your first
              surprise capsule.
            </p>
            <button
              type="button"
              id="btn-empty-wallet-to-quiz"
              onClick={() => setActiveScreen('quiz')}
              className="stationery-pill w-full py-3 px-5 rounded-full bg-evergreen text-paper text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-evergreen-deep"
            >
              <span>Earn Your First Coin</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between gap-4">
          {/* Phase 1 stacked boutique wallet deck (spring expand & slide-browse lands in Phase 3) */}
          <div className="space-y-3 pt-1">
            {unlocked.map((record) => {
              const coupon = getCouponById(record.couponId)
              if (!coupon) return null
              const theme = WALLET_CARD_STYLES[coupon.walletTheme]
              const isRedeemed = Boolean(record.redeemedAt)

              return (
                <button
                  key={record.couponId}
                  type="button"
                  id={`wallet-card-${coupon.id}`}
                  onClick={() => openRedeemCoupon(coupon.id)}
                  className={`w-full rounded-[22px] border-[1.5px] p-4 text-left shadow-[0_8px_18px_-12px_rgba(46,42,39,0.35)] transition-transform hover:-translate-y-0.5 active:translate-y-0 ${theme.card} ${
                    isRedeemed ? 'opacity-75' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[10px] uppercase tracking-[0.18em] font-bold ${theme.subtext}`}
                    >
                      {coupon.eyebrow}
                    </span>
                    {isRedeemed ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-paper/90 text-cranberry border border-cranberry/35 text-[10px] font-bold uppercase tracking-wider">
                        <CheckCircle2 className="w-3 h-3" />
                        Redeemed
                      </span>
                    ) : (
                      <span className="text-lg leading-none" aria-hidden="true">
                        {coupon.emoji}
                      </span>
                    )}
                  </div>

                  <p
                    className={`font-display text-xl font-bold mt-1 leading-snug ${theme.text}`}
                  >
                    {coupon.title}
                  </p>

                  <p className={`text-xs mt-1.5 line-clamp-1 ${theme.subtext}`}>
                    Tap to view voucher &amp; redeem
                  </p>
                </button>
              )
            })}
          </div>

          <p className="text-center text-xs text-ink-muted pb-1">
            {unlocked.length} of {content.coupons.length} holiday coupons unlocked
          </p>
        </div>
      )}
    </div>
  )
}
