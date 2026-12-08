// Figma: "Export menu" (2082:1666), opened from the Export button (screen 06).
import { useEffect, useId, useRef, useState } from 'react'
import download from '../assets/icons/download.svg'
import { Button } from './Button'

export type ExportKind = 'csv' | 'pdf'

const items: { kind: ExportKind; label: string; hint: string }[] = [
  { kind: 'csv', label: 'Download CSV', hint: 'Spreadsheet of the current view' },
  { kind: 'pdf', label: 'Download PDF', hint: 'Printable summary of the current view' },
]

export function ExportMenu({ onSelect }: { onSelect: (kind: ExportKind) => void }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const closeOnOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      root.current?.querySelector('button')?.focus()
    }
    addEventListener('pointerdown', closeOnOutside)
    addEventListener('keydown', closeOnEscape)
    return () => {
      removeEventListener('pointerdown', closeOnOutside)
      removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <div ref={root} className="relative shrink-0">
      <Button
        variant="secondary"
        icon={download}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen(!open)}
      >
        Export
      </Button>
      {open && (
        // Figma overlaps the button by 4px; this sits 4px below it instead.
        <div
          id={panelId}
          className="card absolute top-[calc(100%+var(--space-100))] right-0 z-10 flex w-[260px] flex-col gap-[var(--space-50)] p-[var(--space-200)]"
        >
          {items.map(({ kind, label, hint }) => (
            <button
              key={kind}
              type="button"
              onClick={() => {
                onSelect(kind)
                setOpen(false)
                root.current?.querySelector('button')?.focus()
              }}
              className="flex cursor-pointer flex-col gap-[var(--space-50)] rounded-[var(--radius-200)] px-[var(--space-300)] py-[var(--space-200)] text-left hover:bg-[var(--color-bg-subtle)] focus-visible:bg-[var(--color-bg-subtle)]"
            >
              <span className="type-body-medium">{label}</span>
              <span className="type-caption-regular text-[color:var(--color-fg-secondary)]">{hint}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
