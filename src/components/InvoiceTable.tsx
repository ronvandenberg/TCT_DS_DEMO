// Figma: "Invoice table" (2082:323), built from "Table Row" (3:214) with invoice labels.
// Same column widths as VehicleTable. "Row skeleton" (2082:664) is the loading version.
import type { ReactNode } from 'react'
import { Skeleton } from './Skeleton'
import { StatusBadge, type Status } from './StatusBadge'

export type Invoice = {
  number: string
  period: string
  issued: string
  due: string
  amount: string
  vehicles: string
  status: Extract<Status, 'paid' | 'due' | 'overdue'>
}

const detailNumbers = ['INV-2026-1012']

// Figma cell width + the 16px gap before it. The last column takes the rest.
const columns = [
  ['Invoice', 'w-[224px]'],
  ['Period', 'w-[146px]'],
  ['Issued', 'w-[176px]'],
  ['Due', 'w-[146px]'],
  ['Amount', 'w-[126px]'],
  ['Vehicles billed', 'w-[156px]'],
  ['Status', ''],
]

// The row border sits on the cells: border-collapse would shave half a pixel off the header.
const cell =
  'border-b-[length:var(--border-width-100)] border-[var(--color-border-default)] py-[var(--space-300)] pl-[var(--space-400)]'

function Shell({ busy = false, children }: { busy?: boolean; children: ReactNode }) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        {/* 1060px = fixed columns + the widest badge; below that the table scrolls. */}
        <table
          aria-busy={busy || undefined}
          className="w-full min-w-[1060px] table-fixed border-separate border-spacing-0 text-left"
        >
          <colgroup>
            {columns.map(([label, width]) => (
              <col key={label} className={width} />
            ))}
          </colgroup>
          <thead className="bg-[var(--color-bg-muted)]">
            <tr>
              {columns.map(([label]) => (
                <th
                  key={label}
                  scope="col"
                  className={`type-caption-regular text-[color:var(--color-fg-secondary)] ${cell}`}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          {children}
        </table>
      </div>
    </div>
  )
}

export function InvoiceTable({ invoices }: { invoices: Invoice[] }) {
  return (
    <Shell>
      <tbody className="type-body-regular text-[color:var(--color-fg-secondary)]">
        {invoices.length === 0 && (
          // Not designed in Figma: the table with no matching rows.
          <tr>
            <td colSpan={columns.length} className="px-[var(--space-400)] py-[var(--space-600)] text-center">
              No invoices match your filters.
            </td>
          </tr>
        )}
        {invoices.map((inv) => (
          <tr key={inv.number}>
            <td className={`type-body-medium text-[color:var(--color-fg-primary)] ${cell}`}>
              {/* Only INV-2026-1012 has a detail frame in Figma. */}
              {detailNumbers.includes(inv.number) ? (
                <a href={`#/invoices/${inv.number}`} className="text-[color:var(--color-fg-accent)]">
                  {inv.number}
                </a>
              ) : (
                inv.number
              )}
            </td>
            <td className={cell}>{inv.period}</td>
            <td className={cell}>{inv.issued}</td>
            <td className={cell}>{inv.due}</td>
            <td className={cell}>{inv.amount}</td>
            <td className={cell}>{inv.vehicles}</td>
            <td className={cell}>
              <div className="flex">
                <StatusBadge status={inv.status} />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </Shell>
  )
}

// Figma draws the skeleton rows with 14px vertical padding (48px rows, no divider).
const skeletonCell = 'py-[14px] pl-[var(--space-400)]'
const skeletonWidths = ['w-[166px]', 'w-[85px]', 'w-[104px]', 'w-[85px]', 'w-[72px]', 'w-[91px]']

export function InvoiceTableSkeleton({ rows }: { rows: number }) {
  return (
    <Shell busy>
      <tbody aria-hidden="true">
        {Array.from({ length: rows }, (_, row) => (
          <tr key={row}>
            {skeletonWidths.map((width, column) => (
              <td key={column} className={skeletonCell}>
                <Skeleton className={`h-[14px] ${width} rounded-[var(--radius-100)]`} />
              </td>
            ))}
            <td className={skeletonCell}>
              <Skeleton className="h-[20px] w-[70px] rounded-[var(--radius-full)]" />
            </td>
          </tr>
        ))}
      </tbody>
    </Shell>
  )
}
