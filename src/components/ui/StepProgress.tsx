import { cn } from '../../lib/cn'
import { getSegments } from './getSegments'

export interface StepProgressProps {
  /** Number of steps (values below 1 become 1) */
  total: number
  /** 1-based current step, clamped to [1, total] */
  current: number
  /** Accessible name */
  label?: string
  className?: string
}

/** Segmented progress bar under the top bar (Figma 2341:12179). */
export function StepProgress({ total, current, label = 'Progress', className }: StepProgressProps) {
  const segments = getSegments(total, current)
  const safeTotal = segments.length
  const safeCurrent = segments.filter(Boolean).length

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={safeTotal}
      aria-valuenow={safeCurrent}
      aria-valuetext={`Step ${safeCurrent} of ${safeTotal}`}
      className={cn('flex w-full gap-1', className)}
    >
      {segments.map((active, index) => (
        <span
          key={index}
          className={cn('h-1.5 min-w-px flex-1 rounded-full', active ? 'bg-lavender-400' : 'bg-track-inactive')}
        />
      ))}
    </div>
  )
}
