// Figma: "Toast" (2078:51), Type=Success / Type=Error. Fixed to the bottom right, 32px from the edges.
const types = {
  success: {
    box: 'bg-[var(--color-bg-success-subtle)] border-[var(--color-fg-success)]',
    heading: 'text-[color:var(--color-fg-success)]',
  },
  error: {
    box: 'bg-[var(--color-bg-danger-subtle)] border-[var(--color-border-danger)]',
    heading: 'text-[color:var(--color-fg-danger)]',
  },
}

// ponytail: stays until the page changes. Add a timeout and a close button when a real flow needs them.
export function Toast({ type = 'success', title, message }: { type?: keyof typeof types; title: string; message: string }) {
  const { box, heading } = types[type]
  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={`fixed right-[var(--space-800)] bottom-[var(--space-800)] z-10 flex w-[420px] flex-col gap-[var(--space-100)] rounded-[var(--radius-300)] border-[length:var(--border-width-100)] p-[var(--space-400)] ${box}`}
    >
      <p className={`type-body-semibold ${heading}`}>{title}</p>
      <p className="type-body-regular text-[color:var(--color-fg-secondary)]">{message}</p>
    </div>
  )
}
