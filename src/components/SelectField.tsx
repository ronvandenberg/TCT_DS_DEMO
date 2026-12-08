// Figma: "Field/Status" (2082:273) and "Field/Period" (2082:282): a Text Field drawn with a
// leading chevron. A native <select> on the .picker rules, so its open list matches Picker.
import { useId } from 'react'

type SelectFieldProps = {
  label: string
  /** Leading 20px icon asset. */
  icon: string
  options: string[]
  value: string
  onChange: (value: string) => void
  /** Shows the Invalid state, with this message under the field. */
  error?: string
}

export function SelectField({ label, icon, options, value, onChange, error }: SelectFieldProps) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-100)]">
      <label htmlFor={id} className="type-label-small">
        {label}
      </label>
      <div className="relative">
        {/* Padding: border + 12px, the 20px icon and its 8px gap, as in Text Field. */}
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-message` : undefined}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="picker type-body-regular pr-[var(--space-300)] pl-[calc(var(--space-300)+20px+var(--space-200))]"
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <span className="pointer-events-none absolute top-1/2 left-[calc(var(--space-300)+var(--border-width-100))] flex size-5 -translate-y-1/2 items-center justify-center">
          <img src={icon} alt="" width={20} height={20} />
        </span>
      </div>
      {error && (
        <p id={`${id}-message`} className="type-caption-regular text-[color:var(--color-fg-danger)]">
          {error}
        </p>
      )}
    </div>
  )
}
