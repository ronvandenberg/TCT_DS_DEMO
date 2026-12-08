// Figma: "07 · Invoice detail (overdue)" (2084:1138), "08 · Pay invoice dialog" (2084:1318),
// "09 · Payment declined" (2084:1542), "10 · Invoice detail (paid)" (2084:1782).
// Static data copied from the frames.
import { useEffect, useRef, useState } from 'react'
import chevronDown from '../assets/icons/chevron-down.svg'
import download from '../assets/icons/download.svg'
import { Banner } from '../components/Banner'
import { Button, ButtonGroup } from '../components/Button'
import { DataPair } from '../components/DataPair'
import { SelectField } from '../components/SelectField'
import { StatusBadge } from '../components/StatusBadge'
import { TextField } from '../components/TextField'
import { Toast } from '../components/Toast'

const number = 'INV-2026-1012'
const email = 'factures@logistique-lemanique.ch'
const total = 'CHF 18,114.00'
const card = 'Visa ending 4242 · expires 08/28'

const lines = [
  ['Fleet tracking subscription', '1,236 vehicles', 'CHF 12.00', 'CHF 14,832.00'],
  ['Maintenance planning module', '1,236 vehicles', 'CHF 2.50', 'CHF 3,090.00'],
  ['Extra telematics devices', '8 devices', 'CHF 24.00', 'CHF 192.00'],
]

const secondary = 'text-[color:var(--color-fg-secondary)]'
const row = 'flex items-center gap-[var(--space-400)] px-[var(--space-400)] py-[var(--space-300)]'
const rowBorder = 'border-b-[length:var(--border-width-100)] border-[var(--color-border-default)]'

type Dialog = null | 'pay' | 'declined'

// ponytail: nothing is charged. "Pay" marks this page as paid and shows the toast, and the
// card is a fixed sample (no card number is ever typed). The declined frame has its own
// route (#/invoices/INV-2026-1012/declined), because nothing here can decline a payment.
function InvoiceDetailScreen({ paid: initiallyPaid = false, dialog: initialDialog = null }: { paid?: boolean; dialog?: Dialog }) {
  const [paid, setPaid] = useState(initiallyPaid)
  const [dialog, setDialog] = useState<Dialog>(initialDialog)
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (dialog && !el.open) el.showModal()
    if (!dialog && el.open) el.close()
  }, [dialog])

  const pay = () => {
    setPaid(true)
    setDialog(null)
  }

  return (
    <>
      <header className="flex flex-col gap-[var(--space-200)]">
        <nav aria-label="Breadcrumb">
          <ol className={`flex gap-[var(--space-200)] ${secondary}`}>
            <li>
              <a href="#/invoices" className="type-label-small text-[color:var(--color-fg-accent)]">
                Invoices
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="type-label-small">
              {number}
            </li>
          </ol>
        </nav>
        <div className="flex items-center gap-[var(--space-300)]">
          <h1 className="type-heading-h1">{number}</h1>
          <StatusBadge status={paid ? 'paid' : 'overdue'} />
          <div className="flex-1" />
          <ButtonGroup>
            <Button variant="secondary" icon={download}>
              Download PDF
            </Button>
            {!paid && <Button onClick={() => setDialog('pay')}>Pay now</Button>}
          </ButtonGroup>
        </div>
        <p className={`type-body-regular ${secondary}`}>October 2026 · Issued Oct 1, 2026 · Due Oct 31, 2026</p>
      </header>

      <div className="flex items-start gap-[var(--space-600)]">
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-600)]">
          <section className="card flex flex-col gap-[var(--space-400)] p-[var(--space-600)]">
            <h2 className="type-heading-h3">Invoice summary</h2>
            <dl className="grid grid-cols-3 gap-x-[var(--space-600)] gap-y-[var(--space-400)]">
              <DataPair label="Invoice number" value={number} />
              <DataPair label="Billing period" value="October 2026" />
              <DataPair label="Vehicles billed" value="1,236" />
              <DataPair label="Issued" value="Oct 1, 2026" />
              <DataPair label="Due date" value="Oct 31, 2026" />
              <DataPair label="Billing email" value={email} />
            </dl>
          </section>

          <section className="card flex flex-col gap-[var(--space-400)] p-[var(--space-600)]">
            <h2 className="type-heading-h3">Line items</h2>
            <div className="overflow-hidden rounded-[var(--radius-200)] border-[length:var(--border-width-100)] border-[var(--color-border-default)]">
              <div className={`${row} type-caption-regular bg-[var(--color-bg-subtle)] font-[var(--font-weight-medium)] ${secondary}`}>
                <span className="flex-1">Description</span>
                <span className="w-[130px] text-right">Quantity</span>
                <span className="w-[130px] text-right">Unit price</span>
                <span className="w-[140px] text-right">Amount</span>
              </div>
              {lines.map(([description, quantity, unit, amount]) => (
                <div key={description} className={`${row} ${rowBorder} type-body-regular`}>
                  <span className="flex-1">{description}</span>
                  <span className="w-[130px] text-right">{quantity}</span>
                  <span className="w-[130px] text-right">{unit}</span>
                  <span className="w-[140px] text-right">{amount}</span>
                </div>
              ))}
              <div className={`${row} type-body-semibold`}>
                <span className="flex-1">Total, VAT included</span>
                <span className="w-[130px]" />
                <span className="w-[130px]" />
                <span className="w-[140px] text-right">{total}</span>
              </div>
            </div>
          </section>
        </div>

        <aside className="flex w-[360px] shrink-0 flex-col gap-[var(--space-400)]">
          <section className="card flex flex-col gap-[var(--space-200)] p-[var(--space-500)]">
            <p className={`type-body-regular ${secondary}`}>{paid ? 'Amount paid' : 'Amount due'}</p>
            <p className="type-heading-h1">{total}</p>
            {paid ? (
              <p className="type-body-medium text-[color:var(--color-fg-success)]">Paid on Nov 26, 2026</p>
            ) : (
              <p className="type-body-medium text-[color:var(--color-fg-danger)]">Overdue since Oct 31, 2026 (26 days)</p>
            )}
          </section>
          <section className="card flex flex-col gap-[var(--space-200)] p-[var(--space-500)]">
            <p className={`type-label-small ${secondary}`}>{paid ? 'Paid with' : 'Payment method'}</p>
            <p className="type-body-semibold">Visa ending 4242</p>
            <p className={`type-caption-regular ${secondary}`}>
              {paid ? `Receipt emailed to ${email}` : 'Expires 08/28'}
            </p>
            {!paid && (
              <div className="flex">
                <Button variant="ghost" href="#/settings/billing/from-invoice">
                  Change in Settings
                </Button>
              </div>
            )}
          </section>
        </aside>
      </div>

      <dialog
        ref={ref}
        aria-labelledby="pay-invoice-title"
        onClose={() => setDialog(null)}
        // The shadow has no Figma variable, and the backdrop is not designed (Figma: 50% scrim).
        className="m-auto w-[520px] rounded-[var(--radius-400)] border-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-default)] text-[color:var(--color-fg-primary)] shadow-[0_10px_32px_0_rgba(19,27,46,0.13)] backdrop:bg-[rgba(19,27,46,0.5)]"
      >
        <form
          method="dialog"
          onSubmit={(event) => {
            event.preventDefault()
            pay()
          }}
          className="flex flex-col gap-[var(--space-500)] p-[var(--space-600)]"
        >
          <header className="flex items-center gap-[var(--space-400)]">
            <h2 id="pay-invoice-title" className="type-heading-h2 flex-1">
              Pay invoice {number}
            </h2>
            <Button variant="ghost" onClick={() => setDialog(null)}>
              Close
            </Button>
          </header>

          {dialog === 'declined' && (
            <Banner
              type="danger"
              title="Payment declined"
              message="Your bank declined the payment. Try again or use another payment method."
            />
          )}

          <dl className="flex flex-col gap-[var(--space-200)] rounded-[var(--radius-300)] bg-[var(--color-bg-subtle)] p-[var(--space-400)]">
            <div className="type-body-regular flex justify-between">
              <dt className={secondary}>Amount due</dt>
              <dd className="type-body-semibold">{total}</dd>
            </div>
            <div className="type-body-regular flex justify-between">
              <dt className={secondary}>Due date</dt>
              <dd className="type-body-semibold">Oct 31, 2026</dd>
            </div>
          </dl>

          <SelectField
            label="Payment method"
            icon={chevronDown}
            options={[card]}
            value={card}
            onChange={() => {}}
            error={dialog === 'declined' ? 'Card declined by the issuer' : undefined}
          />
          <TextField label="Send receipt to" type="email" defaultValue={email} required />

          <div className="flex justify-end gap-[var(--space-300)]">
            {dialog === 'declined' ? (
              <Button variant="secondary" href="#/settings/billing/from-invoice">
                Update payment method
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => setDialog(null)}>
                Cancel
              </Button>
            )}
            <Button type="submit">{dialog === 'declined' ? 'Try again' : `Pay ${total}`}</Button>
          </div>
        </form>
      </dialog>

      {paid && <Toast title="Payment received" message={`Receipt emailed to ${email}`} />}
    </>
  )
}

export const InvoiceDetail = () => <InvoiceDetailScreen />
export const InvoicePay = () => <InvoiceDetailScreen dialog="pay" />
export const InvoiceDeclined = () => <InvoiceDetailScreen dialog="declined" />
export const InvoicePaid = () => <InvoiceDetailScreen paid />
