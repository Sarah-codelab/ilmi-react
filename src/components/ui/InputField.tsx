import { useId, useState, type ChangeEvent, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Accepts every <input> prop, including ref (React 19 passes ref as a prop; it reaches the input via the spread). */
export interface InputFieldProps extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
  /** Shown on the top border and used as the accessible name. Without it, pass aria-label. */
  label?: string
  /** e.g. a flag icon */
  startSlot?: ReactNode
  /** e.g. a dropdown arrow or clear button */
  endSlot?: ReactNode
  helperText?: string
  /** Replaces helperText and marks the input invalid */
  error?: string
  /** Shows "n/max"; needs maxLength */
  showCounter?: boolean
}

/**
 * Text field with its label on the border (Figma 2341:12205 "Prefix", 2341:12223 "Phone number").
 * Error and disabled styles are provisional (research R5).
 */
export function InputField({
  label,
  startSlot,
  endSlot,
  helperText,
  error,
  showCounter = false,
  required = false,
  disabled = false,
  maxLength,
  id,
  value,
  defaultValue,
  onChange,
  className,
  ...rest
}: InputFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const [typedLength, setTypedLength] = useState(() => String(defaultValue ?? '').length)

  const length = value !== undefined ? String(value).length : typedLength
  const message = error ?? helperText
  const hasCounter = showCounter && maxLength !== undefined

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setTypedLength(event.target.value.length)
    onChange?.(event)
  }

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <div
        className={cn(
          'relative flex h-14 items-center gap-2 rounded-sm border bg-surface-primary px-4 transition-colors',
          error
            ? 'border-error focus-within:ring-1 focus-within:ring-error'
            : 'border-border-secondary focus-within:border-text-action focus-within:ring-1 focus-within:ring-text-action',
          disabled && 'cursor-not-allowed opacity-40',
        )}
      >
        {label && (
          <label
            htmlFor={inputId}
            className="absolute -top-2 left-3 flex gap-1 bg-surface-primary px-1 text-body-s text-text-secondary"
          >
            {label}
            {required && (
              <span aria-hidden="true" className="text-error">
                *
              </span>
            )}
          </label>
        )}
        {startSlot && <span className="flex shrink-0 items-center">{startSlot}</span>}
        <input
          id={inputId}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          maxLength={maxLength}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className="min-w-0 flex-1 truncate bg-transparent text-body-l text-text-primary outline-none placeholder:text-text-primary disabled:cursor-not-allowed"
          {...rest}
        />
        {endSlot && <span className="flex shrink-0 items-center">{endSlot}</span>}
      </div>

      {(message || hasCounter) && (
        <div className="flex justify-between gap-2 px-4 text-body-s">
          {message ? (
            <p id={messageId} className={error ? 'text-error' : 'text-text-secondary'}>
              {message}
            </p>
          ) : (
            <span />
          )}
          {hasCounter && (
            <span className="shrink-0 text-text-secondary">
              {length}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
