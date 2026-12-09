import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface SegmentedOption<T extends string> {
  value: T
  label: string
  icon?: ReactNode
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[]
  /** Controlled value; an unknown or missing value selects the first option */
  value?: T
  /** Initial value when uncontrolled */
  defaultValue?: T
  onChange?: (value: T) => void
  /** Accessible group name, e.g. "Sign-up method" */
  label: string
  className?: string
}

const NEXT_KEYS = ['ArrowRight', 'ArrowDown']
const PREV_KEYS = ['ArrowLeft', 'ArrowUp']

/** Email / Phone switch (Figma 2341:12191). Behaves as a radio group. */
export function SegmentedControl<T extends string>({
  options,
  value,
  defaultValue,
  onChange,
  label,
  className,
}: SegmentedControlProps<T>) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])

  const requested = value ?? internalValue
  const selected = options.some((option) => option.value === requested) ? requested : options[0]?.value

  function select(index: number, moveFocus: boolean) {
    const option = options[index]
    if (!option) return
    if (value === undefined) setInternalValue(option.value)
    if (option.value !== selected) onChange?.(option.value)
    if (moveFocus) optionRefs.current[index]?.focus()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = options.length - 1
    let target: number | undefined
    if (NEXT_KEYS.includes(event.key)) target = index === last ? 0 : index + 1
    else if (PREV_KEYS.includes(event.key)) target = index === 0 ? last : index - 1
    else if (event.key === 'Home') target = 0
    else if (event.key === 'End') target = last
    if (target === undefined) return
    event.preventDefault()
    select(target, true)
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('flex w-full rounded-md bg-overlay-action p-1 backdrop-blur-glass', className)}
    >
      {options.map((option, index) => {
        const isSelected = option.value === selected
        return (
          <button
            key={option.value}
            ref={(element) => {
              optionRefs.current[index] = element
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => select(index, false)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              'flex h-14 min-w-0 flex-1 items-center justify-center gap-2 rounded-sm px-3 font-heading text-label-m text-text-action transition',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-action',
              isSelected ? 'bg-surface-primary shadow-segment' : 'hover:bg-track-inactive',
            )}
          >
            {option.icon && (
              <span aria-hidden="true" className="flex shrink-0 items-center">
                {option.icon}
              </span>
            )}
            <span className="truncate">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
