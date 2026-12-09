import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface TopBarProps {
  title: string
  /** Usually <IconButton icon={arrowLeft} label="Go back" /> */
  leftAction?: ReactNode
  /** Usually <IconButton icon={close} label="Close" /> */
  rightAction?: ReactNode
  className?: string
}

/**
 * Screen header (Figma 2341:12167 "Bars / Top Bar / Normal / Links").
 * Both sides always reserve a 40×40 slot so the title stays centered when an action is missing.
 */
export function TopBar({ title, leftAction, rightAction, className }: TopBarProps) {
  return (
    <header className={cn('flex h-14 w-full items-center gap-2 px-4 py-2', className)}>
      <div className="flex size-10 shrink-0 items-center justify-center">{leftAction}</div>
      <h1 className="min-w-0 flex-1 truncate text-center font-heading text-title-m uppercase text-text-action">
        {title}
      </h1>
      <div className="flex size-10 shrink-0 items-center justify-center">{rightAction}</div>
    </header>
  )
}
