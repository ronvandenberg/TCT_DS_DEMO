// Figma: "Banner" (2078:44), Type=Info / Type=Danger
import { Button } from './Button'

const types = {
  info: {
    box: 'bg-[var(--color-bg-accent-subtle)] border-[var(--color-border-selected)]',
    heading: 'text-[color:var(--color-fg-accent)]',
  },
  danger: {
    box: 'bg-[var(--color-bg-danger-subtle)] border-[var(--color-border-danger)]',
    heading: 'text-[color:var(--color-fg-danger)]',
  },
}

type BannerProps = {
  type?: keyof typeof types
  title: string
  message: string
  /** The secondary button on the right. Figma: "Show action". */
  action?: { label: string; href?: string; onClick?: () => void }
}

export function Banner({ type = 'info', title, message, action }: BannerProps) {
  const { box, heading } = types[type]
  return (
    <div
      role={type === 'danger' ? 'alert' : 'status'}
      className={`flex items-center gap-[var(--space-400)] rounded-[var(--radius-300)] border-[length:var(--border-width-100)] p-[var(--space-400)] ${box}`}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-100)]">
        <p className={`type-body-semibold ${heading}`}>{title}</p>
        <p className="type-body-regular text-[color:var(--color-fg-secondary)]">{message}</p>
      </div>
      {action && (
        <Button variant="secondary" href={action.href} onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  )
}
