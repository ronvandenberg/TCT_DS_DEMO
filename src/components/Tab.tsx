// Figma: "Tab" (3:186), State=Active / Default
export function Tab({ label, active = false, href }: { label: string; active?: boolean; href?: string }) {
  const className = `cursor-pointer pb-[var(--space-300)] whitespace-nowrap ${
    active
      ? 'type-body-semibold border-b-[length:var(--border-width-200)] border-[var(--color-border-selected)] text-[color:var(--color-fg-accent)]'
      : 'type-body-medium text-[color:var(--color-fg-secondary)]'
  }`
  // Only the tabs that have a screen link anywhere.
  if (href) {
    return (
      <a href={href} aria-current={active ? 'page' : undefined} className={className}>
        {label}
      </a>
    )
  }
  return (
    <button type="button" aria-current={active ? 'page' : undefined} className={className}>
      {label}
    </button>
  )
}
