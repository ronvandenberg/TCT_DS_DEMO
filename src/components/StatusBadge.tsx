// Figma: "Status Badge" (3:75)
import dotAmber from '../assets/icons/dot-amber.svg'
import dotGreen from '../assets/icons/dot-green.svg'
import dotRed from '../assets/icons/dot-red.svg'
import dotSlate from '../assets/icons/dot-slate.svg'

const success = 'bg-[var(--color-bg-success-subtle)] text-[color:var(--color-fg-success)]'
const warning = 'bg-[var(--color-bg-warning-subtle)] text-[color:var(--color-fg-warning)]'
const danger = 'bg-[var(--color-bg-danger-subtle)] text-[color:var(--color-fg-danger)]'

const statuses = {
  active: { label: 'Active', dot: dotGreen, colors: success },
  maintenance: { label: 'Maintenance', dot: dotAmber, colors: warning },
  alert: { label: 'Alert', dot: dotRed, colors: danger },
  outOfService: {
    label: 'Out of service',
    dot: dotSlate,
    colors: 'bg-[var(--color-bg-muted)] text-[color:var(--color-fg-neutral)]',
  },
  // Invoices: Figma reuses the Active, Maintenance and Alert variants and overwrites the label.
  paid: { label: 'Paid', dot: dotGreen, colors: success },
  due: { label: 'Due', dot: dotAmber, colors: warning },
  overdue: { label: 'Overdue', dot: dotRed, colors: danger },
}

export type Status = keyof typeof statuses

export function StatusBadge({ status }: { status: Status }) {
  const { label, dot, colors } = statuses[status]
  return (
    <span
      className={`type-label-small inline-flex shrink-0 items-center gap-[var(--space-100)] rounded-[var(--radius-full)] px-[var(--space-200)] py-[var(--space-50)] whitespace-nowrap ${colors}`}
    >
      <img src={dot} alt="" width={6} height={6} />
      {label}
    </span>
  )
}
