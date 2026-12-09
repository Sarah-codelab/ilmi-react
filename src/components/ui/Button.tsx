import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'outline' | 'text-link'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant
  /** Label text */
  children: ReactNode
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  /** Stretch to the container width */
  fullWidth?: boolean
  /** Shows a spinner and blocks activation; the label stays for screen readers */
  loading?: boolean
}

const base =
  'relative inline-flex items-center justify-center text-center transition ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-action ' +
  'disabled:cursor-not-allowed disabled:opacity-40 aria-busy:cursor-progress'

/** Figma: primary 2341:12253, outline 2341:12261 / 2341:12265, text-link 2341:12268. */
const variants: Record<ButtonVariant, string> = {
  primary:
    'min-h-14 rounded-sm bg-seablue-300 px-6 py-4 font-heading text-title-m uppercase text-text-primary ' +
    'enabled:hover:brightness-95 enabled:active:brightness-90',
  outline:
    'h-14 rounded-sm border border-border-outline bg-surface-primary px-4 font-label text-label-social text-button-text-social ' +
    'enabled:hover:bg-track-inactive enabled:active:bg-overlay-action',
  'text-link':
    'min-h-10 rounded-full py-2 font-heading text-label-s uppercase text-text-action underline ' +
    'enabled:hover:decoration-2 enabled:active:opacity-70',
}

/** Space between icon and label, per variant (Figma: 8, 16, 8). */
const gaps: Record<ButtonVariant, string> = {
  primary: 'gap-2',
  outline: 'gap-4',
  'text-link': 'gap-2',
}

/** Hover, pressed, disabled and loading styles are provisional (research R5). */
export function Button({
  variant = 'primary',
  children,
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  loading = false,
  type = 'button',
  className,
  onClick,
  ...rest
}: ButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      type={type}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, variants[variant], fullWidth && 'w-full', className)}
      onClick={handleClick}
      {...rest}
    >
      {/* Content stays in the layout and accessibility tree while loading, so width and name are kept. */}
      <span className={cn('inline-flex items-center justify-center', gaps[variant], loading && 'opacity-0')}>
        {leadingIcon && (
          <span aria-hidden="true" className="flex shrink-0 items-center">
            {leadingIcon}
          </span>
        )}
        <span>{children}</span>
        {trailingIcon && (
          <span aria-hidden="true" className="flex shrink-0 items-center">
            {trailingIcon}
          </span>
        )}
      </span>
      {loading && (
        <span
          aria-hidden="true"
          className="absolute inset-0 m-auto size-5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
    </button>
  )
}
