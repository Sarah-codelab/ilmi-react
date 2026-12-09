import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** 20–24px icon, e.g. <img src={arrowLeft} alt="" /> */
  icon: ReactNode
  /** Accessible name, e.g. "Go back". Required because the button has no visible text. */
  label: string
}

/**
 * Round 40×40 icon-only button (Figma 2341:12168 back, 2341:12176 close).
 * Hover, pressed and disabled styles are provisional (research R5).
 */
export function IconButton({ icon, label, type = 'button', className, ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-overlay-action p-2 text-icon-action backdrop-blur-glass transition',
        'enabled:hover:brightness-95 enabled:active:brightness-90',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-action',
        'disabled:cursor-not-allowed disabled:opacity-40',
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true" className="flex items-center justify-center">
        {icon}
      </span>
    </button>
  )
}
