import type { ReactNode } from 'react'

interface PreviewSectionProps {
  id: string
  title: string
  description?: string
  children: ReactNode
}

/** A titled block on the preview page, one per component or token group. */
export function PreviewSection({ id, title, description, children }: PreviewSectionProps) {
  const headingId = `${id}-heading`
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4 border-t border-border-secondary pt-6">
      <div className="flex flex-col gap-1">
        <h2 id={headingId} className="font-heading text-heading-l text-text-primary">
          {title}
        </h2>
        {description && <p className="text-body-m text-text-secondary">{description}</p>}
      </div>
      {children}
    </section>
  )
}

interface SampleProps {
  label: string
  provisional?: boolean
  children: ReactNode
}

/** One labeled variant or state, e.g. "Button / outline / disabled". */
export function Sample({ label, provisional = false, children }: SampleProps) {
  return (
    // gap-3 leaves room for InputField labels, which sit 8px above the field's top border.
    <figure className="flex flex-col gap-3">
      <figcaption className="flex flex-wrap items-center gap-2 text-body-s text-text-secondary">
        <span>{label}</span>
        {provisional && (
          <span className="rounded-full border border-lavender-400 px-2 text-text-action">provisional</span>
        )}
      </figcaption>
      {children}
    </figure>
  )
}
