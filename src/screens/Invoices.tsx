// Figma: "01 · Invoice list" (2082:8) and its states: "02 · Invoices loading" (2082:484),
// "03 · Invoices load error" (2082:720), "04 · Invoices empty" (2082:894),
// "05 · Invoices filtered" (2082:995), "06 · Export menu" (2082:1282, the Export button).
// Static data copied from the frames.
import { useState } from 'react'
import chevronDown from '../assets/icons/chevron-down.svg'
import documentIcon from '../assets/icons/document.svg'
import notification from '../assets/icons/notification.svg'
import search from '../assets/icons/search.svg'
import { Banner } from '../components/Banner'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { ExportMenu, type ExportKind } from '../components/ExportMenu'
import { FilterChip } from '../components/FilterChip'
import { InvoiceTable, InvoiceTableSkeleton, type Invoice } from '../components/InvoiceTable'
import { KpiCard } from '../components/KpiCard'
import { PageHeader } from '../components/PageHeader'
import { KpiSkeleton } from '../components/Skeleton'
import { SelectField } from '../components/SelectField'
import { TextField } from '../components/TextField'
import { Toast } from '../components/Toast'

const invoices: Invoice[] = [
  { number: 'INV-2026-1108', period: 'Nov 2026', issued: 'Nov 1, 2026', due: 'Nov 30, 2026', amount: 'CHF 18,420.00', vehicles: '1,248', status: 'due' },
  { number: 'INV-2026-1012', period: 'Oct 2026', issued: 'Oct 1, 2026', due: 'Oct 31, 2026', amount: 'CHF 18,114.00', vehicles: '1,236', status: 'overdue' },
  { number: 'INV-2026-0911', period: 'Sep 2026', issued: 'Sep 1, 2026', due: 'Sep 30, 2026', amount: 'CHF 17,980.00', vehicles: '1,229', status: 'paid' },
  { number: 'INV-2026-0810', period: 'Aug 2026', issued: 'Aug 1, 2026', due: 'Aug 31, 2026', amount: 'CHF 17,640.00', vehicles: '1,214', status: 'paid' },
  { number: 'INV-2026-0709', period: 'Jul 2026', issued: 'Jul 1, 2026', due: 'Jul 31, 2026', amount: 'CHF 17,210.00', vehicles: '1,198', status: 'paid' },
  { number: 'INV-2026-0608', period: 'Jun 2026', issued: 'Jun 1, 2026', due: 'Jun 30, 2026', amount: 'CHF 16,850.00', vehicles: '1,187', status: 'paid' },
  { number: 'INV-2026-0507', period: 'May 2026', issued: 'May 1, 2026', due: 'May 31, 2026', amount: 'CHF 16,420.00', vehicles: '1,172', status: 'paid' },
]

const allStatuses = 'All statuses'
const statusOptions = [allStatuses, 'Paid', 'Due', 'Overdue']

// Counts are the Figma ones: the frame lists 7 of the 10 invoices.
const chips = [
  { label: 'All', count: '10', status: allStatuses },
  { label: 'Paid', count: '8', status: 'Paid' },
  { label: 'Due', count: '1', status: 'Due' },
  { label: 'Overdue', count: '1', status: 'Overdue' },
]

// Figma only draws this value.
const periodOptions = ['Last 12 months']

// Amounts are matched without spaces and thousands separators, so "18114" finds "CHF 18,114.00".
const squash = (text: string) => text.toLowerCase().replace(/[\s,']/g, '')

const exportName = 'invoices-2026-11'

type Result = { type: 'success' | 'error'; title: string; message: string }

// Downloads the rows of the current view as a CSV file. Every field is quoted because amounts contain commas.
function downloadCsv(rows: Invoice[]) {
  const header = ['Invoice', 'Period', 'Issued', 'Due', 'Amount', 'Vehicles billed', 'Status']
  const lines = [header, ...rows.map((r) => [r.number, r.period, r.issued, r.due, r.amount, r.vehicles, r.status])]
  const csv = lines.map((line) => line.map((field) => `"${field.replace(/"/g, '""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: `${exportName}.csv` })
  link.click()
  URL.revokeObjectURL(url)
}

type View = 'list' | 'loading' | 'error' | 'empty' | 'filtered'

// ponytail: every frame has its own hash route (#/invoices/loading, /error, /empty, /filtered)
// so it can be compared with Figma. Nothing is fetched, and the Period field and
// Previous / Next do nothing until there is a data source. Download CSV really saves the rows of the
// current view. Download PDF has no generator, so it shows the "Export failed" toast.
function InvoicesScreen({ view }: { view: View }) {
  const [query, setQuery] = useState(view === 'filtered' ? 'INV-2026-10' : '')
  const [status, setStatus] = useState(view === 'filtered' ? 'Overdue' : allStatuses)
  const [period, setPeriod] = useState(periodOptions[0])
  const [result, setResult] = useState<Result | null>(null)

  const filtering = query.trim() !== '' || status !== allStatuses
  const matches = invoices.filter(
    (invoice) =>
      (status === allStatuses || invoice.status === status.toLowerCase()) &&
      (squash(invoice.number).includes(squash(query)) || squash(invoice.amount).includes(squash(query))),
  )
  const summary = filtering
    ? `Showing ${matches.length} of ${matches.length} ${matches.length === 1 ? 'invoice' : 'invoices'} matching your filters`
    : 'Showing 1 to 7 of 10 invoices'

  const exportRows = (kind: ExportKind) => {
    if (kind === 'csv' && matches.length > 0) {
      downloadCsv(matches)
      setResult({ type: 'success', title: 'Export ready', message: `${exportName}.csv was downloaded.` })
    } else {
      setResult({ type: 'error', title: 'Export failed', message: 'We could not create the file. Try again.' })
    }
  }

  const header = (
    <PageHeader title="Invoices" subtitle="Review, pay and export your Trajexo invoices.">
      {view !== 'empty' && <ExportMenu onSelect={exportRows} />}
    </PageHeader>
  )

  if (view === 'empty') {
    return (
      <>
        {header}
        <EmptyState
          icon={documentIcon}
          title="No invoices yet"
          description="Your first invoice is issued at the end of your first billing cycle. You can review your billing details in Settings."
        >
          <Button variant="secondary" href="#/settings/billing">
            Go to billing settings
          </Button>
        </EmptyState>
      </>
    )
  }

  const loading = view === 'loading'
  const failed = view === 'error'

  const filters = (
    <>
      <div role="search" className="card flex items-end gap-[var(--space-400)] p-[var(--space-500)]">
        {/* The filtered frame draws Search in its Focus state, so it takes focus on load. */}
        <TextField
          label="Search"
          icon={search}
          placeholder="Invoice number or amount"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoFocus={view === 'filtered'}
        />
        <SelectField label="Status" icon={chevronDown} options={statusOptions} value={status} onChange={setStatus} />
        <SelectField label="Period" icon={chevronDown} options={periodOptions} value={period} onChange={setPeriod} />
        <Button
          variant="ghost"
          onClick={() => {
            setQuery('')
            setStatus(allStatuses)
          }}
        >
          Reset
        </Button>
      </div>

      <div className="flex gap-[var(--space-200)]">
        {chips.map((chip) => (
          <FilterChip
            key={chip.label}
            label={chip.label}
            count={chip.count}
            selected={status === chip.status}
            onClick={() => setStatus(chip.status)}
          />
        ))}
      </div>
    </>
  )

  return (
    <>
      {header}
      {result && <Toast {...result} onClose={() => setResult(null)} />}

      {failed && (
        <Banner
          type="danger"
          title="We could not load your invoices"
          message="Check your connection and try again. Your invoices are safe."
          action={{ label: 'Retry', href: '#/invoices' }}
        />
      )}

      {loading || failed ? (
        <>
          <p role="status" className="sr-only">
            {failed ? 'Invoices could not be loaded' : 'Loading invoices'}
          </p>
          <div className="flex gap-[var(--space-400)]">
            <KpiSkeleton />
            <KpiSkeleton />
            <KpiSkeleton />
          </div>
          {loading && filters}
          <InvoiceTableSkeleton rows={loading ? 7 : 5} />
        </>
      ) : (
        <>
          <div className="flex gap-[var(--space-400)]">
            <KpiCard label="Outstanding" value="CHF 36,534" icon={documentIcon} trend="up" delta="+1.7%" />
            <KpiCard label="Overdue" value="CHF 18,114" icon={notification} trend="down" delta="-12.4%" />
            <KpiCard label="Paid in 2026" value="CHF 134,000" icon={documentIcon} trend="up" delta="+6.3%" period="vs 2025" />
          </div>

          {filters}

          <InvoiceTable invoices={matches} />

          <div className="flex items-center gap-[var(--space-200)]">
            <p className="type-caption-regular flex-1 text-[color:var(--color-fg-secondary)]">{summary}</p>
            <Button variant="secondary">Previous</Button>
            <Button variant="secondary">Next</Button>
          </div>
        </>
      )}
    </>
  )
}

export const Invoices = () => <InvoicesScreen view="list" />
export const InvoicesLoading = () => <InvoicesScreen view="loading" />
export const InvoicesError = () => <InvoicesScreen view="error" />
export const InvoicesEmpty = () => <InvoicesScreen view="empty" />
export const InvoicesFiltered = () => <InvoicesScreen view="filtered" />
