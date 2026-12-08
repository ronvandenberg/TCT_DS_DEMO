// Figma: "Empty state" (2082:977), on "04 · Invoices empty"
import type { ReactNode } from 'react'

export function EmptyState({
  icon,
  title,
  description,
  children,
}: {
  /** 20px icon asset, drawn inside the 64px accent circle. */
  icon: string
  title: string
  description: string
  /** The action under the text. */
  children?: ReactNode
}) {
  return (
    <section className="card flex flex-col items-center justify-center gap-[var(--space-400)] p-[var(--space-1600)] text-center">
      <span className="flex size-[64px] items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-bg-accent-subtle)]">
        <img src={icon} alt="" width={20} height={20} />
      </span>
      <h2 className="type-heading-h2">{title}</h2>
      <p className="type-body-regular w-[420px] max-w-full text-[color:var(--color-fg-secondary)]">{description}</p>
      {children}
    </section>
  )
}
