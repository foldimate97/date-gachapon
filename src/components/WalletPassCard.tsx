import { motion } from 'framer-motion'
import { ArrowRight, Heart } from 'lucide-react'
import type { CouponItem, UnlockedCouponRecord } from '../types/game'
import { HollySprig } from './HolidayAccents'

interface WalletPassCardProps {
  coupon: CouponItem
  record: UnlockedCouponRecord
  index: number
  isFocused: boolean
  prevIsFocused: boolean
  isStackedMode: boolean
  totalCount: number
  onSelect: () => void
  onOpenVoucher: () => void
}

function GoldCornerRibbonBow() {
  return (
    <svg
      viewBox="0 0 46 34"
      className="w-10 h-7 pointer-events-none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M23 16C15 7 5 6 4 14C3 20 12 22 23 16Z"
        fill="#D7B46A"
        stroke="#2E2A27"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M23 16C31 7 41 6 42 14C43 20 34 22 23 16Z"
        fill="#D7B46A"
        stroke="#2E2A27"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 18L13 31L20 28L23 19Z"
        fill="#C49C4D"
        stroke="#2E2A27"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M26 18L33 31L26 28L23 19Z"
        fill="#C49C4D"
        stroke="#2E2A27"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="23" cy="16" r="3.8" fill="#EBD8AE" stroke="#2E2A27" strokeWidth="1.5" />
    </svg>
  )
}

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return 'Used'
  }
}

export function WalletPassCard({
  coupon,
  record,
  index,
  isFocused,
  prevIsFocused,
  isStackedMode,
  totalCount,
  onSelect,
  onOpenVoucher,
}: WalletPassCardProps) {
  const isRedeemed = Boolean(record.redeemedAt)
  const isLastInStack = index === totalCount - 1
  const isRare = coupon.rarity === 'rare'
  const isGrand = coupon.rarity === 'grand'
  const isSpecialRarity = isRare || isGrand

  // Theme-specific boutique stationery shells matching the concept sketch
  const renderThemeDecor = () => {
    switch (coupon.walletTheme) {
      case 'gold-stripe':
        return (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[22px] wallet-gold-stripes opacity-90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7px] rounded-[15px] bg-[#D8B66D] border border-ink/25"
            />
            {isSpecialRarity && (
              <div
                aria-hidden="true"
                className="rare-foil-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 z-[5]"
              />
            )}
          </>
        )
      case 'evergreen':
        return (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] rounded-[16px] border border-paper/55"
            />
            <HollySprig className="w-7 h-7 absolute top-2 left-2.5 pointer-events-none" />
          </>
        )
      case 'cranberry':
        return (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] rounded-[16px] border-[1.4px] border-gold-soft/65"
            />
            {isSpecialRarity && (
              <div
                aria-hidden="true"
                className="rare-foil-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 z-[5]"
              />
            )}
            <HollySprig className="w-6 h-6 absolute top-2.5 right-11 pointer-events-none opacity-85" flip />
          </>
        )
      case 'blush-ribbon':
        return (
          <>
            {/* Diagonal gold gift ribbon accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -left-6 w-28 h-3.5 bg-gold/75 border-y border-ink/25 -rotate-[32deg]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-6 w-28 h-3.5 bg-gold/75 border-y border-ink/25 -rotate-[32deg]"
            />
            <div className="absolute top-1 left-2 pointer-events-none -rotate-12">
              <GoldCornerRibbonBow />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-8 text-gold text-xs"
            >
              ✦
            </span>
          </>
        )
    }
  }

  const baseThemeSurface: Record<CouponItem['walletTheme'], string> = {
    'gold-stripe': 'bg-[#C9A45C] text-ink',
    evergreen: 'bg-[#B3C8B5] text-ink',
    cranberry: 'bg-[#A83E3A] text-paper',
    'blush-ribbon': 'bg-[#E9D7DF] text-ink',
  }

  const mutedTextClass =
    coupon.walletTheme === 'cranberry' ? 'text-paper/85' : 'text-ink/70'

  const ctaButtonClass =
    coupon.walletTheme === 'cranberry'
      ? 'bg-paper text-ink hover:bg-paper-warm'
      : 'bg-ink text-paper hover:bg-ink/90'

  const showFullDetails = isFocused || isLastInStack || !isStackedMode

  const stackMarginTop =
    index === 0
      ? 0
      : !isStackedMode
        ? 12
        : prevIsFocused
          ? 10
          : isFocused
            ? -18
            : -36

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{
        opacity: isRedeemed && !isFocused ? 0.84 : 1,
        y: isFocused ? -2 : 0,
        scale: isFocused ? 1.01 : 1,
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      style={{
        zIndex: isFocused ? 30 : index + 1,
        marginTop: stackMarginTop,
      }}
      className="relative"
    >
      <div
        role="button"
        tabIndex={0}
        id={`wallet-card-${coupon.id}`}
        onClick={() => {
          if (isFocused || totalCount === 1) {
            onOpenVoucher()
          } else {
            onSelect()
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            if (isFocused || totalCount === 1) {
              onOpenVoucher()
            } else {
              onSelect()
            }
          }
        }}
        className={`relative w-full rounded-[22px] overflow-hidden text-left cursor-pointer select-none transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-cranberry ${
          baseThemeSurface[coupon.walletTheme]
        } ${
          isGrand
            ? 'border-[2.2px] border-[#7E5D1D] shadow-[0_-6px_16px_-10px_rgba(46,42,39,0.22),0_16px_30px_-14px_rgba(166,125,40,0.55)]'
            : isRare
              ? 'border-[2.2px] border-[#F0D79E]/85 shadow-[0_-6px_16px_-10px_rgba(46,42,39,0.22),0_16px_28px_-14px_rgba(160,55,52,0.5)]'
              : 'border-[1.8px] border-ink/35 shadow-[0_-6px_16px_-10px_rgba(46,42,39,0.22),0_12px_24px_-14px_rgba(46,42,39,0.34)]'
        } ${isFocused ? 'ring-2 ring-ink/25 shadow-[0_18px_32px_-16px_rgba(46,42,39,0.42)]' : ''}`}
      >
        {renderThemeDecor()}

        <div
          className={`relative z-10 px-5 ${
            showFullDetails ? 'pt-4 pb-5' : 'pt-4 pb-14'
          }`}
        >
          {/* Card top strip (always visible even when stacked!) */}
          <div className="flex items-center justify-between gap-2">
            <div
              className={`flex items-center gap-1.5 flex-wrap ${
                coupon.walletTheme === 'evergreen' ||
                coupon.walletTheme === 'blush-ribbon'
                  ? 'pl-7'
                  : coupon.walletTheme === 'gold-stripe'
                    ? 'pl-1'
                    : ''
              }`}
            >
              {coupon.rarityLabel && isSpecialRarity ? (
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase tracking-[0.16em] shadow-xs ${
                    isGrand
                      ? 'bg-ink text-[#F3DFA6] border border-[#EBD8AE]/50'
                      : 'bg-[#F5E2B8] text-[#7D2421] border border-[#FFF5DF]/70'
                  }`}
                >
                  {coupon.rarityLabel}
                </span>
              ) : (
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] font-bold ${mutedTextClass}`}
                >
                  {coupon.eyebrow}
                </span>
              )}
            </div>

            {isRedeemed ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-paper/92 text-cranberry border-[1.5px] border-cranberry text-[10px] font-extrabold uppercase tracking-wider -rotate-3 shadow-xs shrink-0">
                <span>Redeemed</span>
                <Heart className="w-2.5 h-2.5 fill-cranberry" />
              </span>
            ) : (
              <span
                className="text-xl leading-none drop-shadow-xs shrink-0"
                aria-hidden="true"
              >
                {coupon.emoji}
              </span>
            )}
          </div>

          {/* Card headline */}
          <h2
            className={`font-display text-[21px] leading-tight font-bold mt-1.5 tracking-tight ${
              coupon.walletTheme === 'gold-stripe' ? 'px-1' : ''
            }`}
          >
            {coupon.title}
          </h2>

          {/* Expanded card body when focused or fanned */}
          {showFullDetails && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.18 }}
              className={`mt-2 space-y-2.5 ${
                coupon.walletTheme === 'gold-stripe' ? 'px-1' : ''
              }`}
            >
              <p className={`text-xs leading-relaxed ${mutedTextClass}`}>
                {coupon.description}
              </p>

              {coupon.finePrint && (
                <p className={`text-[10.5px] italic font-medium ${mutedTextClass}`}>
                  {coupon.finePrint}
                </p>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <span
                  className={`text-[10px] uppercase tracking-[0.14em] font-semibold ${mutedTextClass}`}
                >
                  {isRedeemed && record.redeemedAt
                    ? `Used ${formatShortDate(record.redeemedAt)}`
                    : coupon.validity ?? 'Ready to redeem'}
                </span>

                <button
                  type="button"
                  id={`wallet-open-${coupon.id}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    onOpenVoucher()
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wide shadow-xs transition-transform active:scale-95 whitespace-nowrap shrink-0 ${ctaButtonClass}`}
                >
                  <span>{isRedeemed ? 'View Stamp' : 'Open Voucher'}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
