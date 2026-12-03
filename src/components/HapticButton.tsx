import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { triggerVibration, type HapticPattern } from '../services/haptics'

interface HapticButtonProps
  extends Omit<HTMLMotionProps<'label'>, 'onClick' | 'children' | 'htmlFor'> {
  id?: string
  disabled?: boolean
  haptic?: HapticPattern
  onClick?: () => void
  children: ReactNode
}

/**
 * Tactile interactive control that triggers:
 * - Native iPhone Taptic Engine tick on iOS 17.4+ / 18+ / 26+ Safari via a real
 *   user tap on a <label> linked to a visually-hidden <input type="checkbox" switch>.
 * - Tailored navigator.vibrate() pattern on Android devices.
 *
 * Keeps clean single-fire semantics, full keyboard accessibility, and disabled support.
 */
export function HapticButton({
  id,
  disabled = false,
  haptic = 'tap',
  onClick,
  className = '',
  children,
  ...motionProps
}: HapticButtonProps) {
  const reactId = useId()
  const switchId = `haptic-sw-${reactId.replace(/:/g, '')}`
  const inputRef = useRef<HTMLInputElement | null>(null)

  // Apply Safari's native `switch` attribute cleanly in the DOM
  useEffect(() => {
    const el = inputRef.current
    if (el) {
      el.setAttribute('switch', '')
    }
  }, [])

  const activate = () => {
    if (disabled) return
    triggerVibration(haptic)
    onClick?.()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLLabelElement>) => {
    if (disabled) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      activate()
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        id={switchId}
        type="checkbox"
        disabled={disabled}
        tabIndex={-1}
        aria-hidden="true"
        onChange={activate}
        // Must remain rendered (opacity: 0, NOT display: none) so iOS Safari fires Taptic haptics
        className="fixed -left-[9999px] top-0 w-px h-px opacity-0 pointer-events-none"
      />
      <motion.label
        id={id}
        htmlFor={disabled ? undefined : switchId}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        onKeyDown={handleKeyDown}
        className={`${disabled ? 'pointer-events-none' : 'cursor-pointer'} ${className}`}
        {...motionProps}
      >
        {children}
      </motion.label>
    </>
  )
}
